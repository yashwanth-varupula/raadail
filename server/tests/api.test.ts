import assert from 'node:assert/strict'
import type { AddressInfo } from 'node:net'
import { afterEach, describe, it } from 'node:test'
import { createApp } from '../src/app.js'
import { loadEnv } from '../src/config/env.js'
import type { EnquiryStore, StoredEnquiryRecord } from '../src/routes/enquiryRoutes.js'
import type { NewsletterStore } from '../src/routes/newsletterRoutes.js'
import { buildUnsubscribeUrl } from '../src/validators/newsletterValidator.js'
import {
  createEmailService,
  type EmailService,
  type EnquiryEmailPayload,
  type EnquiryEmailResult,
  type NewsletterCampaignEmailPayload,
} from '../src/services/emailService.js'

const VALID_ENQUIRY = {
  fullName: 'Aarav Sharma',
  email: 'aarav@example.com',
  phone: '+91 98765 43210',
  companyName: 'Coastal Systems',
  service: 'Web Development',
  budget: '₹1,00,000–₹5,00,000',
  preferredContactMethod: 'Email',
  description:
    'We need a scalable customer portal with role-based permissions and API integration.',
}

function createInMemoryStores() {
  const enquiries: Array<{
    id: string
    submissionHash: string
    createdAt: Date
    emailDelivery?: EnquiryEmailResult
  }> = []

  const subscribers: Array<{
    id: string
    email: string
    status: 'subscribed' | 'unsubscribed'
    marketingConsent: boolean
    confirmationEmailSent: boolean
    unsubscribeToken: string
    unsubscribeTokenHash: string
  }> = []

  const enquiryStore: EnquiryStore = {
    async findRecentDuplicate(submissionHash, sinceDate) {
      const found = enquiries.find(
        (item) =>
          item.submissionHash === submissionHash && item.createdAt >= sinceDate,
      )
      return found ? { id: found.id, createdAt: found.createdAt } : null
    },
    async create(data): Promise<StoredEnquiryRecord> {
      const record = {
        id: `enq_${enquiries.length + 1}`,
        submissionHash: data.submissionHash,
        createdAt: new Date(),
      }
      enquiries.push(record)
      return { id: record.id, createdAt: record.createdAt }
    },
    async updateEmailDelivery(id, delivery) {
      const target = enquiries.find((item) => item.id === id)
      if (target) target.emailDelivery = delivery
    },
  }

  const newsletterStore: NewsletterStore = {
    async findByEmail(email) {
      const found = subscribers.find((item) => item.email === email)
      return found
        ? {
            id: found.id,
            status: found.status,
            marketingConsent: found.marketingConsent,
          }
        : null
    },
    async createSubscriber(input) {
      const record = {
        id: `sub_${subscribers.length + 1}`,
        email: input.email,
        status: 'subscribed' as const,
        marketingConsent: true,
        confirmationEmailSent: input.confirmationEmailSent,
        unsubscribeToken: input.unsubscribeToken,
        unsubscribeTokenHash: input.unsubscribeTokenHash,
      }
      subscribers.push(record)
      return { id: record.id }
    },
    async resubscribeWithConsent(input) {
      const target = subscribers.find((item) => item.id === input.id)
      if (target) {
        target.status = 'subscribed'
        target.marketingConsent = true
        target.confirmationEmailSent = input.confirmationEmailSent
        target.unsubscribeToken = input.unsubscribeToken
        target.unsubscribeTokenHash = input.unsubscribeTokenHash
      }
      return { id: input.id }
    },
    async findByUnsubscribeTokenHash(tokenHash) {
      const found = subscribers.find(
        (item) => item.unsubscribeTokenHash === tokenHash,
      )
      return found ? { id: found.id, status: found.status } : null
    },
    async markUnsubscribedById(id) {
      const target = subscribers.find((item) => item.id === id)
      if (!target) return false
      target.status = 'unsubscribed'
      target.marketingConsent = false
      return true
    },
    async markUnsubscribedByEmail(email) {
      const target = subscribers.find((item) => item.email === email)
      if (!target) return false
      target.status = 'unsubscribed'
      target.marketingConsent = false
      return true
    },
    async listActiveMarketingSubscribers() {
      return subscribers
        .filter((item) => item.status === 'subscribed' && item.marketingConsent)
        .map((item) => ({
          id: item.id,
          email: item.email,
          status: item.status,
          marketingConsent: item.marketingConsent,
          unsubscribeToken: item.unsubscribeToken,
        }))
    },
  }

  return { enquiries, subscribers, enquiryStore, newsletterStore }
}

function createMockEmailService(
  mode: 'succeed' | 'fail' = 'succeed',
): EmailService & {
  sentEnquiries: EnquiryEmailPayload[]
  sentNewsletter: Array<{ email: string; unsubscribeUrl?: string }>
  sentCampaigns: NewsletterCampaignEmailPayload[]
} {
  const sentEnquiries: EnquiryEmailPayload[] = []
  const sentNewsletter: Array<{ email: string; unsubscribeUrl?: string }> = []
  const sentCampaigns: NewsletterCampaignEmailPayload[] = []

  return {
    sentEnquiries,
    sentNewsletter,
    sentCampaigns,
    getVerificationStatus() {
      return {
        enabled: true,
        configured: true,
        senderVerified: mode === 'succeed',
        deliveryTested: mode === 'succeed',
        verified: mode === 'succeed',
        providerHost: 'api.brevo.com',
        fromEmail: 'contact@raadail.com',
        errorCode: mode === 'fail' ? 'AUTH_FAILED' : undefined,
        message:
          mode === 'fail'
            ? 'Simulated Brevo API failure'
            : 'Brevo API sender verified and delivery tested',
      }
    },
    async verifyConnection() {
      return this.getVerificationStatus()
    },
    async sendEnquiryEmails(payload) {
      sentEnquiries.push(payload)
      if (mode === 'fail') {
        return {
          customerAckSent: false,
          teamAlertSent: false,
          reason: 'Simulated SMTP failure',
        }
      }
      return { customerAckSent: true, teamAlertSent: true }
    },
    async sendNewsletterConfirmation(email, unsubscribeUrl) {
      sentNewsletter.push({ email, unsubscribeUrl })
      if (mode === 'fail') {
        return { sent: false, reason: 'Simulated SMTP failure' }
      }
      return { sent: true }
    },
    async sendNewsletterCampaignEmail(payload) {
      if (payload.status !== 'subscribed' || payload.marketingConsent === false) {
        return { sent: false, skipped: true, reason: 'Unsubscribed' }
      }
      sentCampaigns.push(payload)
      if (mode === 'fail') {
        return { sent: false, reason: 'Simulated SMTP failure' }
      }
      return { sent: true }
    },
  }
}

async function startTestServer(options: {
  emailMode?: 'succeed' | 'fail'
  dbReady?: boolean
  enableRateLimiting?: boolean
  enquiryRateLimitMax?: number
} = {}) {
  const env = loadEnv({
    NODE_ENV: 'test',
    PORT: '5001',
    CORS_ORIGINS: 'http://localhost:5173',
    ENQUIRY_RATE_LIMIT_MAX: String(options.enquiryRateLimitMax ?? 10),
    NEWSLETTER_RATE_LIMIT_MAX: '20',
  })

  const stores = createInMemoryStores()
  const emailService = createMockEmailService(options.emailMode ?? 'succeed')
  const app = createApp(env, {
    enquiryStore: stores.enquiryStore,
    newsletterStore: stores.newsletterStore,
    emailService,
    isDbReady: () => options.dbReady ?? true,
    enableRateLimiting: options.enableRateLimiting ?? false,
  })

  const server = await new Promise<ReturnType<typeof app.listen>>((resolve) => {
    const s = app.listen(0, () => resolve(s))
  })
  const port = (server.address() as AddressInfo).port
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    stores,
    emailService,
    close: () =>
      new Promise<void>((resolve, reject) =>
        server.close((err) => (err ? reject(err) : resolve())),
      ),
  }
}

describe('RAADAIL Backend API Integration Tests', () => {
  let closeServer: (() => Promise<void>) | null = null

  afterEach(async () => {
    if (closeServer) {
      await closeServer()
      closeServer = null
    }
  })

  it('accepts a valid enquiry, persists it, and dispatches both emails', async () => {
    const t = await startTestServer()
    closeServer = t.close

    const res = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(VALID_ENQUIRY),
    })

    const data = (await res.json()) as Record<string, unknown>
    assert.equal(res.status, 201)
    assert.equal(data.success, true)
    assert.equal(t.stores.enquiries.length, 1)
    assert.equal(t.emailService.sentEnquiries.length, 1)
    assert.deepEqual(data.emailDelivery, {
      customerAckSent: true,
      teamAlertSent: true,
    })
  })

  it('rejects invalid email format with 400 and fieldErrors', async () => {
    const t = await startTestServer()
    closeServer = t.close

    const res = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...VALID_ENQUIRY, email: 'invalid-email' }),
    })

    const data = (await res.json()) as {
      success: boolean
      fieldErrors?: Record<string, string>
    }
    assert.equal(res.status, 400)
    assert.equal(data.success, false)
    assert.ok(data.fieldErrors?.email)
  })

  it('rejects invalid phone numbers with 400', async () => {
    const t = await startTestServer()
    closeServer = t.close

    const res = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...VALID_ENQUIRY, phone: '123-abc' }),
    })

    const data = (await res.json()) as {
      success: boolean
      fieldErrors?: Record<string, string>
    }
    assert.equal(res.status, 400)
    assert.equal(data.success, false)
    assert.ok(data.fieldErrors?.phone)
  })

  it('rejects empty required fields with 400', async () => {
    const t = await startTestServer()
    closeServer = t.close

    const res = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: '', email: '', phone: '', service: '', description: '' }),
    })

    const data = (await res.json()) as { success: boolean; error: string }
    assert.equal(res.status, 400)
    assert.equal(data.success, false)
    assert.equal(data.error, 'VALIDATION_ERROR')
  })

  it('prevents duplicate enquiry submissions within window (409)', async () => {
    const t = await startTestServer()
    closeServer = t.close

    const first = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(VALID_ENQUIRY),
    })
    assert.equal(first.status, 201)

    const second = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(VALID_ENQUIRY),
    })
    const secondData = (await second.json()) as { error: string }
    assert.equal(second.status, 409)
    assert.equal(secondData.error, 'DUPLICATE_ENQUIRY')
    assert.equal(t.stores.enquiries.length, 1)
  })

  it('rejects spam honeypot submissions and enforces rate limits', async () => {
    const t = await startTestServer({
      enableRateLimiting: true,
      enquiryRateLimitMax: 2,
    })
    closeServer = t.close

    const spam = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...VALID_ENQUIRY, honeypot: 'http://spam.example' }),
    })
    assert.equal(spam.status, 400)
    assert.equal(t.stores.enquiries.length, 0)

    const r1 = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...VALID_ENQUIRY,
        service: 'Cloud Computing',
        email: 'user1@example.com',
      }),
    })
    assert.equal(r1.status, 201)

    const r3 = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...VALID_ENQUIRY, email: 'user3@example.com' }),
    })
    assert.equal(r3.status, 429)
  })

  it('accepts approved service options and rejects unconfirmed/invalid service values', async () => {
    const t = await startTestServer()
    closeServer = t.close

    const pendingService = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...VALID_ENQUIRY, service: 'BPO Services' }),
    })
    assert.equal(pendingService.status, 400)

    const approved = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...VALID_ENQUIRY,
        service: 'AI & Business Automation',
        email: 'automation@example.com',
      }),
    })
    assert.equal(approved.status, 201)
  })

  it('subscribes a valid newsletter email and rejects duplicates (409)', async () => {
    const t = await startTestServer()
    closeServer = t.close

    const first = await fetch(`${t.baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'Reader@Example.com' }),
    })
    const firstData = (await first.json()) as {
      success: boolean
      email: string
      confirmationEmailSent: boolean
    }
    assert.equal(first.status, 201)
    assert.equal(firstData.success, true)
    assert.equal(firstData.email, 'reader@example.com')
    assert.equal(firstData.confirmationEmailSent, true)

    const dup = await fetch(`${t.baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'reader@example.com' }),
    })
    const dupData = (await dup.json()) as { error: string }
    assert.equal(dup.status, 409)
    assert.equal(dupData.error, 'DUPLICATE_SUBSCRIPTION')
  })

  it('persists enquiry cleanly and reports emailSent=false on email failure', async () => {
    const t = await startTestServer({ emailMode: 'fail' })
    closeServer = t.close

    const res = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(VALID_ENQUIRY),
    })

    const data = (await res.json()) as {
      success: boolean
      message: string
      emailDelivery: { customerAckSent: boolean; teamAlertSent: boolean }
    }
    assert.equal(res.status, 201)
    assert.equal(data.success, true)
    assert.deepEqual(data.emailDelivery, {
      customerAckSent: false,
      teamAlertSent: false,
    })
    assert.match(data.message, /could not be sent/i)

    const sub = await fetch(`${t.baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'sub@example.com' }),
    })
    const subData = (await sub.json()) as { confirmationEmailSent: boolean }
    assert.equal(sub.status, 201)
    assert.equal(subData.confirmationEmailSent, false)
  })

  it('returns 503 when database is unavailable without crashing', async () => {
    const t = await startTestServer({ dbReady: false })
    closeServer = t.close

    const health = await fetch(`${t.baseUrl}/api/health`)
    const healthData = (await health.json()) as { status: string; database: string }
    assert.equal(health.status, 200)
    assert.equal(healthData.status, 'degraded')
    assert.equal(healthData.database, 'disconnected')

    const res = await fetch(`${t.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(VALID_ENQUIRY),
    })
    assert.equal(res.status, 503)

    const sub = await fetch(`${t.baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'down@example.com' }),
    })
    assert.equal(sub.status, 503)
  })

  it('verifies Brevo HTTPS API states, distinguishes health flags, redacts API keys, and renders team email fields', async () => {
    const baseEnv = loadEnv({
      NODE_ENV: 'test',
      PORT: '5001',
      EMAIL_ENABLED: 'true',
      BREVO_API_KEY: 'xkeysib-secret-test-key-1234',
      BREVO_REQUEST_TIMEOUT_MS: '1500',
      SMTP_FROM_NAME: 'RAADAIL – IT Services & Business Solutions',
      SMTP_FROM_EMAIL: 'contact@raadail.com',
      ENQUIRY_NOTIFICATION_EMAIL: 'contact@raadail.com',
    })

    const apiRequests: Array<{
      url: string
      method: string
      headers: Record<string, string>
      body?: Record<string, unknown>
    }> = []

    const mockFetch: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString()
      const method = init?.method ?? 'GET'
      const headers = (init?.headers ?? {}) as Record<string, string>
      const body =
        typeof init?.body === 'string'
          ? (JSON.parse(init.body) as Record<string, unknown>)
          : undefined
      apiRequests.push({ url, method, headers, body })

      if (url.endsWith('/senders') && method === 'GET') {
        return new Response(
          JSON.stringify({
            senders: [
              { id: 1, name: 'RAADAIL', email: 'contact@raadail.com', active: true },
            ],
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        )
      }

      if (url.endsWith('/smtp/email') && method === 'POST') {
        return new Response(
          JSON.stringify({ messageId: '<msg-brevo-1@brevo.com>' }),
          { status: 201, headers: { 'content-type': 'application/json' } },
        )
      }

      return new Response('Not Found', { status: 404 })
    }

    const emailService = createEmailService(baseEnv, { fetchFn: mockFetch })

    // 1. Merely having BREVO_API_KEY sets configured=true, NOT senderVerified or deliveryTested
    const initial = emailService.getVerificationStatus()
    assert.equal(initial.configured, true)
    assert.equal(initial.senderVerified, false)
    assert.equal(initial.deliveryTested, false)
    assert.equal(initial.verified, false)

    // 2. Startup sender verification sets senderVerified=true, while deliveryTested stays false
    const verifyOk = await emailService.verifyConnection()
    assert.equal(verifyOk.configured, true)
    assert.equal(verifyOk.senderVerified, true)
    assert.equal(verifyOk.deliveryTested, false)
    assert.equal(verifyOk.verified, false)
    assert.equal(verifyOk.fromEmail, 'contact@raadail.com')
    assert.equal(apiRequests[0].url, 'https://api.brevo.com/v3/senders')
    assert.equal(apiRequests[0].headers['api-key'], 'xkeysib-secret-test-key-1234')

    // Health endpoint exposes distinct configured / senderVerified / deliveryTested / verified flags
    const stores = createInMemoryStores()
    const healthApp = createApp(baseEnv, {
      enquiryStore: stores.enquiryStore,
      newsletterStore: stores.newsletterStore,
      emailService,
      isDbReady: () => true,
      enableRateLimiting: false,
    })
    const server = await new Promise<ReturnType<typeof healthApp.listen>>((resolve) => {
      const s = healthApp.listen(0, () => resolve(s))
    })
    try {
      const port = (server.address() as AddressInfo).port
      const h1 = await fetch(`http://127.0.0.1:${port}/api/health`)
      const h1Json = (await h1.json()) as {
        email: {
          configured: boolean
          senderVerified: boolean
          deliveryTested: boolean
          verified: boolean
        }
      }
      assert.equal(h1Json.email.configured, true)
      assert.equal(h1Json.email.senderVerified, true)
      assert.equal(h1Json.email.deliveryTested, false)
      assert.equal(h1Json.email.verified, false)

      // 3. Real send via POST /v3/smtp/email transitions deliveryTested=true and verified=true
      const submittedAt = new Date('2026-12-15T12:00:00.000Z')
      const sent = await emailService.sendEnquiryEmails({
        id: 'enq_test_99',
        ...VALID_ENQUIRY,
        submittedAt,
      })
      assert.equal(sent.customerAckSent, true)
      assert.equal(sent.teamAlertSent, true)

      const postCalls = apiRequests.filter((r) => r.method === 'POST')
      assert.equal(postCalls.length, 2)
      assert.equal(postCalls[0].url, 'https://api.brevo.com/v3/smtp/email')
      assert.equal(postCalls[0].headers['api-key'], 'xkeysib-secret-test-key-1234')
      assert.deepEqual(postCalls[0].body?.to, [
        { email: 'aarav@example.com', name: 'Aarav Sharma' },
      ])
      assert.deepEqual(postCalls[1].body?.to, [
        {
          email: 'contact@raadail.com',
          name: 'RAADAIL – IT Services & Business Solutions',
        },
      ])

      const teamHtml = String(postCalls[1].body?.htmlContent)
      const teamText = String(postCalls[1].body?.textContent)
      for (const needle of [
        'enq_test_99',
        'Aarav Sharma',
        'aarav@example.com',
        '+91 98765 43210',
        'Coastal Systems',
        'Web Development',
        '₹1,00,000–₹5,00,000',
        'Email',
        '2026-12-15T12:00:00.000Z',
      ]) {
        assert.ok(teamHtml.includes(needle), `Missing ${needle} in HTML team email`)
        assert.ok(teamText.includes(needle), `Missing ${needle} in text team email`)
      }

      const h2 = await fetch(`http://127.0.0.1:${port}/api/health`)
      const h2Json = (await h2.json()) as {
        email: {
          configured: boolean
          senderVerified: boolean
          deliveryTested: boolean
          verified: boolean
        }
      }
      assert.equal(h2Json.email.configured, true)
      assert.equal(h2Json.email.senderVerified, true)
      assert.equal(h2Json.email.deliveryTested, true)
      assert.equal(h2Json.email.verified, true)
    } finally {
      await new Promise<void>((resolve, reject) =>
        server.close((err) => (err ? reject(err) : resolve())),
      )
    }

    // 4. Auth failure (401 Unauthorized) sets AUTH_FAILED and never leaks BREVO_API_KEY
    const authFailService = createEmailService(baseEnv, {
      fetchFn: async () =>
        new Response(
          JSON.stringify({
            code: 'unauthorized',
            message: 'Key not found: xkeysib-secret-test-key-1234',
          }),
          { status: 401, headers: { 'content-type': 'application/json' } },
        ),
    })
    const authFailStatus = await authFailService.verifyConnection()
    assert.equal(authFailStatus.senderVerified, false)
    assert.equal(authFailStatus.verified, false)
    assert.equal(authFailStatus.errorCode, 'AUTH_FAILED')
    assert.ok(!authFailStatus.message.includes('xkeysib-'))

    // 5. Unverified sender blocks POST /v3/smtp/email calls before attempting delivery
    let attemptedSendWhenUnverified = false
    const unverifiedSenderService = createEmailService(baseEnv, {
      fetchFn: async (input) => {
        const url = typeof input === 'string' ? input : input.toString()
        if (url.endsWith('/senders')) {
          return new Response(
            JSON.stringify({
              senders: [
                { id: 1, name: 'RAADAIL', email: 'contact@raadail.com', active: false },
              ],
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          )
        }
        attemptedSendWhenUnverified = true
        return new Response(JSON.stringify({ messageId: 'should-not-happen' }), {
          status: 201,
        })
      },
    })
    const unverifiedRes = await unverifiedSenderService.sendNewsletterConfirmation(
      'sub@example.com',
    )
    assert.equal(unverifiedRes.sent, false)
    assert.equal(unverifiedRes.errorCode, 'SENDER_NOT_VERIFIED')
    assert.equal(attemptedSendWhenUnverified, false)

    // 6. API error (e.g., 400 / 500) returns SEND_FAILED safely
    const apiErrorService = createEmailService(baseEnv, {
      fetchFn: async (input) => {
        const url = typeof input === 'string' ? input : input.toString()
        if (url.endsWith('/senders')) {
          return new Response(
            JSON.stringify({
              senders: [{ email: 'contact@raadail.com', active: true }],
            }),
            { status: 200 },
          )
        }
        return new Response(
          JSON.stringify({
            code: 'invalid_parameter',
            message: 'Daily sending limit reached for xkeysib-secret-test-key-1234',
          }),
          { status: 429 },
        )
      },
    })
    const apiErrRes = await apiErrorService.sendNewsletterConfirmation('sub@example.com')
    assert.equal(apiErrRes.sent, false)
    assert.equal(apiErrRes.errorCode, 'SEND_FAILED')
    assert.ok(!String(apiErrRes.reason).includes('xkeysib-'))

    // 7. Network timeout / connection error returns CONNECTION_FAILED cleanly
    const timeoutService = createEmailService(baseEnv, {
      fetchFn: async (_input, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            const abortErr = new Error('The operation was aborted due to timeout')
            abortErr.name = 'AbortError'
            reject(abortErr)
          })
        }),
    })
    const timeoutEnv = loadEnv({
      NODE_ENV: 'test',
      PORT: '5001',
      EMAIL_ENABLED: 'true',
      BREVO_API_KEY: 'xkeysib-secret-test-key-1234',
      BREVO_REQUEST_TIMEOUT_MS: '1000',
      SMTP_FROM_NAME: 'RAADAIL – IT Services & Business Solutions',
      SMTP_FROM_EMAIL: 'contact@raadail.com',
      ENQUIRY_NOTIFICATION_EMAIL: 'contact@raadail.com',
    })
    void timeoutEnv
    const timeoutVerify = await timeoutService.verifyConnection()
    assert.equal(timeoutVerify.senderVerified, false)
    assert.equal(timeoutVerify.errorCode, 'CONNECTION_FAILED')

    const networkErrService = createEmailService(baseEnv, {
      fetchFn: async () => {
        const err = new Error('fetch failed') as Error & { cause?: { code: string } }
        err.cause = { code: 'ETIMEDOUT' }
        throw err
      },
    })
    const networkRes = await networkErrService.sendNewsletterConfirmation('sub@example.com')
    assert.equal(networkRes.sent, false)
    assert.equal(networkRes.errorCode, 'CONNECTION_FAILED')
  })

  it('supports secure token unsubscribe, idempotency, consent-guarded re-subscribe, and campaign unsubscribe links', async () => {
    const t = await startTestServer()
    closeServer = t.close

    // 1. Subscribe emits an opaque non-PII unsubscribe link
    const subRes = await fetch(`${t.baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'Subscriber.One@Example.com' }),
    })
    assert.equal(subRes.status, 201)
    assert.equal(t.stores.subscribers.length, 1)
    const subRecord = t.stores.subscribers[0]
    assert.match(subRecord.unsubscribeToken, /^[a-f0-9]{64}$/)
    assert.ok(t.emailService.sentNewsletter[0].unsubscribeUrl)
    const emittedUrl = t.emailService.sentNewsletter[0].unsubscribeUrl!
    assert.ok(emittedUrl.includes(`/unsubscribe?token=${subRecord.unsubscribeToken}`))
    assert.ok(!emittedUrl.includes('subscriber.one'))
    assert.ok(!emittedUrl.includes('Example.com'))

    // 2. Malformed & unknown tokens are rejected cleanly
    const badFormat = await fetch(`${t.baseUrl}/api/newsletter/unsubscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: 'not-a-valid-hex-token' }),
    })
    assert.equal(badFormat.status, 400)

    const unknownToken = await fetch(`${t.baseUrl}/api/newsletter/unsubscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: 'a'.repeat(64) }),
    })
    assert.equal(unknownToken.status, 404)

    // 3. Valid unsubscribe marks unsubscribed instead of deleting & leaks no email
    const unsub1 = await fetch(`${t.baseUrl}/api/newsletter/unsubscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: subRecord.unsubscribeToken }),
    })
    const unsub1Data = (await unsub1.json()) as {
      success: boolean
      alreadyUnsubscribed: boolean
      message: string
    }
    assert.equal(unsub1.status, 200)
    assert.equal(unsub1Data.success, true)
    assert.equal(unsub1Data.alreadyUnsubscribed, false)
    assert.ok(!JSON.stringify(unsub1Data).includes('subscriber.one@example.com'))
    assert.equal(t.stores.subscribers.length, 1)
    assert.equal(t.stores.subscribers[0].status, 'unsubscribed')
    assert.equal(t.stores.subscribers[0].marketingConsent, false)

    // 4. Repeated unsubscribe requests are safe and idempotent
    const unsub2 = await fetch(`${t.baseUrl}/api/newsletter/unsubscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: subRecord.unsubscribeToken }),
    })
    const unsub2Data = (await unsub2.json()) as {
      success: boolean
      alreadyUnsubscribed: boolean
    }
    assert.equal(unsub2.status, 200)
    assert.equal(unsub2Data.success, true)
    assert.equal(unsub2Data.alreadyUnsubscribed, true)

    // 5. Unsubscribed email cannot be re-subscribed without explicit renewed consent
    const blockedResub = await fetch(`${t.baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'subscriber.one@example.com' }),
    })
    const blockedData = (await blockedResub.json()) as {
      error: string
      requiresConsentConfirmation: boolean
    }
    assert.equal(blockedResub.status, 409)
    assert.equal(blockedData.error, 'CONSENT_REQUIRED')
    assert.equal(blockedData.requiresConsentConfirmation, true)
    assert.equal(t.emailService.sentNewsletter.length, 1)

    // 6. Unsubscribed users do not receive campaign emails or appear in active campaign list
    const activeBeforeResub =
      await t.stores.newsletterStore.listActiveMarketingSubscribers!()
    assert.equal(activeBeforeResub.length, 0)

    const skippedCampaign = await t.emailService.sendNewsletterCampaignEmail({
      email: subRecord.email,
      status: subRecord.status,
      marketingConsent: subRecord.marketingConsent,
      unsubscribeUrl: emittedUrl,
      subject: 'Test Update',
      headline: 'Latest Insights',
      summary: 'Summary copy.',
    })
    assert.equal(skippedCampaign.sent, false)
    assert.equal(skippedCampaign.skipped, true)

    // 7. Re-subscribe succeeds ONLY with explicit renewed consent and rotates token
    const resubOk = await fetch(`${t.baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'subscriber.one@example.com',
        reconfirmConsent: true,
      }),
    })
    const resubData = (await resubOk.json()) as {
      success: boolean
      resubscribed: boolean
    }
    assert.equal(resubOk.status, 200)
    assert.equal(resubData.success, true)
    assert.equal(resubData.resubscribed, true)
    assert.equal(t.stores.subscribers[0].status, 'subscribed')
    assert.notEqual(
      buildUnsubscribeUrl('http://localhost:5173', t.stores.subscribers[0].unsubscribeToken),
      emittedUrl,
    )

    // 8. Real email templates (confirmation & future campaign) embed tokenized unsubscribe links & List-Unsubscribe header
    const testEnv = loadEnv({
      NODE_ENV: 'test',
      PORT: '5001',
      EMAIL_ENABLED: 'true',
      BREVO_API_KEY: 'xkeysib-secret-test-key-1234',
      SMTP_FROM_NAME: 'RAADAIL – IT Services & Business Solutions',
      SMTP_FROM_EMAIL: 'contact@raadail.com',
      ENQUIRY_NOTIFICATION_EMAIL: 'contact@raadail.com',
    })
    const sentMailCalls: Array<Record<string, unknown>> = []
    const realEmailService = createEmailService(testEnv, {
      fetchFn: async (input, init) => {
        const url = typeof input === 'string' ? input : input.toString()
        if (url.endsWith('/senders')) {
          return new Response(
            JSON.stringify({
              senders: [{ email: 'contact@raadail.com', active: true }],
            }),
            { status: 200 },
          )
        }
        const parsedBody = JSON.parse(String(init?.body ?? '{}')) as Record<
          string,
          unknown
        >
        sentMailCalls.push(parsedBody)
        return new Response(JSON.stringify({ messageId: 'msg-unsub' }), {
          status: 201,
        })
      },
    })

    const tokenUrl = buildUnsubscribeUrl(
      'https://raadail.example',
      t.stores.subscribers[0].unsubscribeToken,
    )
    await realEmailService.sendNewsletterConfirmation('subscriber.one@example.com', tokenUrl)
    await realEmailService.sendNewsletterCampaignEmail({
      email: 'subscriber.one@example.com',
      status: 'subscribed',
      marketingConsent: true,
      unsubscribeUrl: tokenUrl,
      subject: 'Monthly Guide',
      headline: 'Cloud Readiness',
      summary: 'Practical guide summary.',
      ctaLabel: 'Read Guide',
      ctaUrl: 'https://raadail.example/resources',
    })
    const blockedRealCampaign = await realEmailService.sendNewsletterCampaignEmail({
      email: 'optedout@example.com',
      status: 'unsubscribed',
      marketingConsent: false,
      unsubscribeUrl: tokenUrl,
      subject: 'Monthly Guide',
      headline: 'Cloud Readiness',
      summary: 'Should never send.',
    })
    assert.equal(blockedRealCampaign.sent, false)
    assert.equal(blockedRealCampaign.skipped, true)
    assert.equal(sentMailCalls.length, 2)
    for (const mail of sentMailCalls) {
      assert.ok(String(mail.htmlContent).includes(tokenUrl))
      assert.ok(String(mail.textContent).includes(tokenUrl))
      assert.deepEqual(mail.headers, { 'List-Unsubscribe': `<${tokenUrl}>` })
    }

    // 9. Production environment guard rejects missing or localhost SITE_URL for unsubscribe links
    assert.throws(
      () =>
        loadEnv({
          NODE_ENV: 'production',
          MONGODB_URI: 'mongodb+srv://user:pass@cluster.mongodb.net/raadail',
        }),
      /SITE_URL/,
    )
    assert.throws(
      () =>
        loadEnv({
          NODE_ENV: 'production',
          MONGODB_URI: 'mongodb+srv://user:pass@cluster.mongodb.net/raadail',
          SITE_URL: 'http://localhost:5173',
        }),
      /must use a public production domain/i,
    )
    assert.throws(
      () =>
        loadEnv({
          NODE_ENV: 'production',
          MONGODB_URI: 'mongodb+srv://user:pass@cluster.mongodb.net/raadail',
          SITE_URL: 'https://raadail.com',
          CORS_ORIGINS: '*',
        }),
      /CORS_ORIGINS/,
    )
    assert.throws(
      () =>
        loadEnv({
          NODE_ENV: 'production',
          MONGODB_URI: 'mongodb+srv://user:pass@cluster.mongodb.net/raadail',
          SITE_URL: 'https://raadail.com',
          CORS_ORIGINS: 'https://raadail.com',
          EMAIL_ENABLED: 'true',
          SMTP_FROM_EMAIL: 'contact@raadail.com',
        }),
      /BREVO_API_KEY/,
    )
    assert.throws(
      () =>
        loadEnv({
          NODE_ENV: 'production',
          MONGODB_URI: 'mongodb+srv://user:pass@cluster.mongodb.net/raadail',
          SITE_URL: 'https://raadail.com',
          CORS_ORIGINS: 'https://raadail.com',
          EMAIL_ENABLED: 'true',
          BREVO_API_KEY: 'xkeysib-valid-key',
          BREVO_API_BASE_URL: 'http://api.brevo.com/v3',
          SMTP_FROM_EMAIL: 'contact@raadail.com',
        }),
      /HTTPS/,
    )
    const prodEnv = loadEnv({
      NODE_ENV: 'production',
      MONGODB_URI: 'mongodb+srv://user:pass@cluster.mongodb.net/raadail',
      SITE_URL: 'https://raadail.com/',
      CORS_ORIGINS: 'https://raadail.com/,https://www.raadail.com,https://raadail.vercel.app',
    })
    assert.equal(prodEnv.publicSiteUrl, 'https://raadail.com')
    assert.deepEqual(prodEnv.allowedCorsOrigins, [
      'https://raadail.com',
      'https://www.raadail.com',
      'https://raadail.vercel.app',
    ])
  })
})
