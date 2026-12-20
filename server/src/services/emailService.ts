import type { AppEnv } from '../config/env.js'

export interface EnquiryEmailPayload {
  id: string
  fullName: string
  email: string
  phone: string
  companyName?: string
  service: string
  budget?: string
  preferredContactMethod?: string
  description: string
  submittedAt?: Date
}

export interface EnquiryEmailResult {
  customerAckSent: boolean
  teamAlertSent: boolean
  errorCode?: EmailErrorCode
  reason?: string
}

export type EmailErrorCode =
  | 'NOT_CONFIGURED'
  | 'AUTH_FAILED'
  | 'SENDER_NOT_VERIFIED'
  | 'CONNECTION_FAILED'
  | 'SEND_FAILED'

export interface EmailVerificationResult {
  enabled: boolean
  configured: boolean
  senderVerified: boolean
  deliveryTested: boolean
  verified: boolean
  providerHost?: string
  fromEmail?: string
  errorCode?: EmailErrorCode
  message: string
}

export interface NewsletterCampaignEmailPayload {
  email: string
  status: string
  marketingConsent?: boolean
  unsubscribeUrl: string
  subject: string
  headline: string
  summary: string
  ctaLabel?: string
  ctaUrl?: string
}

export interface EmailService {
  verifyConnection(): Promise<EmailVerificationResult>
  getVerificationStatus(): EmailVerificationResult
  sendEnquiryEmails(payload: EnquiryEmailPayload): Promise<EnquiryEmailResult>
  sendNewsletterConfirmation(
    email: string,
    unsubscribeUrl?: string,
  ): Promise<{ sent: boolean; errorCode?: EmailErrorCode; reason?: string }>
  sendNewsletterCampaignEmail(
    payload: NewsletterCampaignEmailPayload,
  ): Promise<{
    sent: boolean
    skipped?: boolean
    errorCode?: EmailErrorCode
    reason?: string
  }>
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

function redactSecrets(message: string, knownSecret?: string): string {
  let sanitized = message
    .replace(/xkeysib-[A-Za-z0-9._-]+/gi, '[REDACTED_BREVO_API_KEY]')
    .replace(/xsmtpsib-[A-Za-z0-9._-]+/gi, '[REDACTED_SMTP_KEY]')
    .replace(/mongodb\+srv:\/\/[^\s]+/gi, '[REDACTED_MONGO_URI]')
  if (knownSecret && knownSecret.length >= 6) {
    sanitized = sanitized.split(knownSecret).join('[REDACTED_BREVO_API_KEY]')
  }
  return sanitized
}

interface BrevoSendersResponse {
  senders?: Array<{
    id?: number
    name?: string
    email?: string
    active?: boolean
  }>
}

interface BrevoSendResponse {
  messageId?: string
  messageIds?: string[]
  code?: string
  message?: string
}

function classifyFetchException(
  err: unknown,
  knownSecret?: string,
): { code: EmailErrorCode; safeMessage: string } {
  const errName =
    err instanceof Error ? err.name : typeof err === 'object' && err !== null && 'name' in err ? String((err as { name?: unknown }).name) : ''
  const raw = err instanceof Error ? err.message : String(err ?? 'Unknown network error')
  const safeMessage = redactSecrets(raw, knownSecret)
  const lower = safeMessage.toLowerCase()

  const causeCode =
    typeof err === 'object' &&
    err !== null &&
    'cause' in err &&
    typeof (err as { cause?: unknown }).cause === 'object' &&
    (err as { cause?: unknown }).cause !== null &&
    'code' in ((err as { cause: Record<string, unknown> }).cause)
      ? String((err as { cause: { code?: unknown } }).cause.code ?? '')
      : typeof err === 'object' &&
          err !== null &&
          'code' in err
        ? String((err as { code?: unknown }).code ?? '')
        : ''

  if (
    errName === 'AbortError' ||
    errName === 'TimeoutError' ||
    lower.includes('aborted') ||
    lower.includes('timed out') ||
    lower.includes('timeout')
  ) {
    return {
      code: 'CONNECTION_FAILED',
      safeMessage: 'Brevo API request timed out (ETIMEDOUT).',
    }
  }

  if (
    causeCode === 'ETIMEDOUT' ||
    causeCode === 'ECONNREFUSED' ||
    causeCode === 'ECONNRESET' ||
    causeCode === 'ENOTFOUND' ||
    causeCode === 'EAI_AGAIN' ||
    lower.includes('fetch failed') ||
    lower.includes('network')
  ) {
    return {
      code: 'CONNECTION_FAILED',
      safeMessage: `Unable to reach Brevo API (${causeCode || 'network error'}).`,
    }
  }

  return {
    code: 'SEND_FAILED',
    safeMessage,
  }
}

function classifyBrevoHttpError(
  status: number,
  bodyText: string,
  senderEmail: string,
  knownSecret?: string,
): { code: EmailErrorCode; safeMessage: string } {
  let apiMessage = bodyText
  let apiCode = ''
  try {
    const parsed = JSON.parse(bodyText) as { code?: unknown; message?: unknown }
    if (typeof parsed.code === 'string') apiCode = parsed.code
    if (typeof parsed.message === 'string') apiMessage = parsed.message
  } catch {
    // Preserve raw text fallback when Brevo response is non-JSON.
  }

  const safeDetails = redactSecrets(apiMessage || `HTTP ${status}`, knownSecret).trim()
  const lower = `${apiCode} ${safeDetails}`.toLowerCase()

  if (status === 401 || status === 403) {
    return {
      code: 'AUTH_FAILED',
      safeMessage:
        'Brevo API authentication failed. Verify BREVO_API_KEY in server environment variables.',
    }
  }

  if (
    lower.includes('sender') ||
    lower.includes('not verified') ||
    lower.includes('not active') ||
    lower.includes('not authorized')
  ) {
    return {
      code: 'SENDER_NOT_VERIFIED',
      safeMessage: `Brevo rejected sender ${senderEmail} (${safeDetails || `HTTP ${status}`}). Confirm the sender/domain is verified in Brevo.`,
    }
  }

  return {
    code: 'SEND_FAILED',
    safeMessage: `Brevo API error (${status}${apiCode ? ` ${apiCode}` : ''}): ${safeDetails || 'Request failed'}`,
  }
}

function formatSubmissionTimestamp(date: Date): string {
  const ist = date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  })
  return `${ist} IST (${date.toISOString()})`
}

function renderCustomerAckTemplate(payload: EnquiryEmailPayload): {
  subject: string
  html: string
  text: string
} {
  const safeName = escapeHtml(payload.fullName)
  const safeService = escapeHtml(payload.service)
  const safeId = escapeHtml(payload.id)

  const subject = sanitizeHeaderValue(
    `We received your enquiry – RAADAIL IT Services & Business Solutions`,
  )

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F5F8F6;font-family:Inter,Arial,sans-serif;color:#050B09;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #D5E3DD;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background:#050B09;padding:24px 28px;border-bottom:2px solid #08DF9C;">
          <div style="font-size:18px;font-weight:800;letter-spacing:0.04em;color:#F5F8F6;">RAADAIL</div>
          <div style="font-size:11px;letter-spacing:0.12em;color:#C1F6ED;text-transform:uppercase;margin-top:4px;">IT Services &amp; Business Solutions • Transforming Ideas Into Impact.</div>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <h1 style="margin:0 0 12px;font-size:20px;color:#050B09;">Thank you for contacting RAADAIL, ${safeName}.</h1>
          <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#334155;">
            We have received your project enquiry for <strong>${safeService}</strong> (Enquiry ID: <code>${safeId}</code>).
          </p>
          <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#334155;">
            Our engineering team will review your requirements and follow up via your preferred contact method to schedule an initial discovery discussion.
          </p>
          <div style="background:#EDF4F0;border-left:4px solid #08DF9C;padding:14px 16px;border-radius:6px;font-size:13px;color:#050B09;">
            Need to share additional files or updates? Reply directly to <a href="mailto:contact@raadail.com" style="color:#0B6E4F;font-weight:600;">contact@raadail.com</a>.
          </div>
        </td>
      </tr>
      <tr>
        <td style="background:#0B2119;padding:16px 28px;font-size:12px;color:#A7B5AE;">
          RAADAIL – IT Services &amp; Business Solutions &bull; Transforming Ideas Into Impact.
        </td>
      </tr>
    </table>
  </body>
</html>`

  const text = [
    `RAADAIL – IT Services & Business Solutions | Transforming Ideas Into Impact.`,
    '',
    `Hello ${payload.fullName},`,
    `We have received your project enquiry for ${payload.service} (Enquiry ID: ${payload.id}).`,
    `Our engineering team will review your notes and follow up shortly.`,
    '',
    `You can reach us directly at contact@raadail.com.`,
  ].join('\n')

  return { subject, html, text }
}

function renderTeamAlertTemplate(payload: EnquiryEmailPayload): {
  subject: string
  html: string
  text: string
} {
  const submittedAtText = formatSubmissionTimestamp(
    payload.submittedAt ?? new Date(),
  )

  const rows: Array<[string, string]> = [
    ['Enquiry ID', payload.id],
    ['Submitted At', submittedAtText],
    ['Customer Name', payload.fullName],
    ['Customer Email', payload.email],
    ['Phone Number', payload.phone],
    ['Company Name', payload.companyName || 'Not provided'],
    ['Requested Service', payload.service],
    ['Budget', payload.budget || 'Not specified'],
    ['Preferred Contact Method', payload.preferredContactMethod || 'Email'],
  ]

  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #D5E3DD;font-weight:600;color:#050B09;width:190px;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #D5E3DD;color:#334155;">${escapeHtml(val)}</td></tr>`,
    )
    .join('')

  const subject = sanitizeHeaderValue(
    `New Project Enquiry: ${payload.service} – ${payload.fullName}`,
  )

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F5F8F6;font-family:Inter,Arial,sans-serif;color:#050B09;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #D5E3DD;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background:#050B09;padding:20px 24px;border-bottom:2px solid #08DF9C;">
          <div style="font-size:16px;font-weight:800;color:#F5F8F6;">New Website Project Enquiry</div>
          <div style="font-size:12px;color:#08DF9C;margin-top:4px;">RAADAIL – IT Services &amp; Business Solutions • Transforming Ideas Into Impact.</div>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:13px;">
            ${htmlRows}
          </table>
          <div style="margin-top:18px;padding:14px 16px;background:#F5F8F6;border:1px solid #D5E3DD;border-radius:8px;">
            <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#0B6E4F;margin-bottom:6px;">Project Description</div>
            <div style="font-size:13px;line-height:1.6;color:#050B09;white-space:pre-wrap;">${escapeHtml(payload.description)}</div>
          </div>
        </td>
      </tr>
      <tr>
        <td style="background:#0B2119;padding:14px 24px;font-size:12px;color:#A7B5AE;">
          RAADAIL – IT Services &amp; Business Solutions &bull; Transforming Ideas Into Impact.
        </td>
      </tr>
    </table>
  </body>
</html>`

  const text = [
    `New Project Enquiry – RAADAIL IT Services & Business Solutions`,
    `Tagline: Transforming Ideas Into Impact.`,
    '',
    ...rows.map(([label, val]) => `${label}: ${val}`),
    '',
    'Project Description:',
    payload.description,
  ].join('\n')

  return { subject, html, text }
}

function renderNewsletterTemplate(
  email: string,
  unsubscribeUrl: string,
): {
  subject: string
  html: string
  text: string
} {
  const safeEmail = escapeHtml(email)
  const safeUnsubscribeUrl = escapeHtml(unsubscribeUrl)
  const subject = 'Subscribed to RAADAIL Technology & Business Guides'

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F5F8F6;font-family:Inter,Arial,sans-serif;color:#050B09;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #D5E3DD;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background:#050B09;padding:22px 26px;border-bottom:2px solid #08DF9C;">
          <div style="font-size:18px;font-weight:800;color:#F5F8F6;">RAADAIL</div>
          <div style="font-size:11px;letter-spacing:0.12em;color:#C1F6ED;text-transform:uppercase;margin-top:4px;">IT Services &amp; Business Solutions • Transforming Ideas Into Impact.</div>
        </td>
      </tr>
      <tr>
        <td style="padding:26px;">
          <h1 style="margin:0 0 12px;font-size:19px;color:#050B09;">Subscription confirmed</h1>
          <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#334155;">
            Thank you for subscribing (${safeEmail}). You will receive occasional business technology guides, digital insights, and updates published by RAADAIL – IT Services &amp; Business Solutions.
          </p>
          <p style="margin:0 0 18px;font-size:13px;color:#64748B;">
            Questions or project ideas? Write to <a href="mailto:contact@raadail.com" style="color:#0B6E4F;font-weight:600;">contact@raadail.com</a>.
          </p>
          <div style="border-top:1px solid #D5E3DD;padding-top:14px;font-size:12px;line-height:1.5;color:#64748B;">
            No longer wish to receive these emails?
            <a href="${safeUnsubscribeUrl}" style="color:#0B6E4F;font-weight:600;text-decoration:underline;">Unsubscribe here</a>.
          </div>
        </td>
      </tr>
      <tr>
        <td style="background:#0B2119;padding:14px 26px;font-size:12px;color:#A7B5AE;">
          RAADAIL – IT Services &amp; Business Solutions &bull; Transforming Ideas Into Impact.
        </td>
      </tr>
    </table>
  </body>
</html>`

  const text = [
    `RAADAIL – IT Services & Business Solutions | Transforming Ideas Into Impact.`,
    '',
    `Your subscription (${email}) to RAADAIL Technology & Business Guides is confirmed.`,
    `Contact us anytime at contact@raadail.com.`,
    '',
    `To unsubscribe from future newsletter emails, visit: ${unsubscribeUrl}`,
  ].join('\n')

  return { subject, html, text }
}

function renderNewsletterCampaignTemplate(
  payload: NewsletterCampaignEmailPayload,
): {
  subject: string
  html: string
  text: string
} {
  const safeHeadline = escapeHtml(payload.headline)
  const safeSummary = escapeHtml(payload.summary)
  const safeUnsubscribeUrl = escapeHtml(payload.unsubscribeUrl)
  const safeCtaUrl = payload.ctaUrl ? escapeHtml(payload.ctaUrl) : ''
  const safeCtaLabel = payload.ctaLabel
    ? escapeHtml(payload.ctaLabel)
    : 'Read More'

  const ctaBlockHtml = safeCtaUrl
    ? `<p style="margin:0 0 20px;"><a href="${safeCtaUrl}" style="display:inline-block;background:#08DF9C;color:#050B09;font-weight:700;font-size:13px;padding:10px 18px;border-radius:6px;text-decoration:none;">${safeCtaLabel}</a></p>`
    : ''

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F5F8F6;font-family:Inter,Arial,sans-serif;color:#050B09;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #D5E3DD;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background:#050B09;padding:22px 26px;border-bottom:2px solid #08DF9C;">
          <div style="font-size:18px;font-weight:800;color:#F5F8F6;">RAADAIL</div>
          <div style="font-size:11px;letter-spacing:0.12em;color:#C1F6ED;text-transform:uppercase;margin-top:4px;">IT Services &amp; Business Solutions • Transforming Ideas Into Impact.</div>
        </td>
      </tr>
      <tr>
        <td style="padding:26px;">
          <h1 style="margin:0 0 12px;font-size:20px;color:#050B09;">${safeHeadline}</h1>
          <p style="margin:0 0 18px;font-size:14px;line-height:1.65;color:#334155;">
            ${safeSummary}
          </p>
          ${ctaBlockHtml}
          <div style="border-top:1px solid #D5E3DD;padding-top:14px;font-size:12px;line-height:1.5;color:#64748B;">
            You received this update because you subscribed to RAADAIL Technology &amp; Business Guides.
            <a href="${safeUnsubscribeUrl}" style="color:#0B6E4F;font-weight:600;text-decoration:underline;">Unsubscribe anytime</a>.
          </div>
        </td>
      </tr>
      <tr>
        <td style="background:#0B2119;padding:14px 26px;font-size:12px;color:#A7B5AE;">
          RAADAIL – IT Services &amp; Business Solutions &bull; Transforming Ideas Into Impact.
        </td>
      </tr>
    </table>
  </body>
</html>`

  const text = [
    `RAADAIL – IT Services & Business Solutions | Transforming Ideas Into Impact.`,
    '',
    payload.headline,
    payload.summary,
    payload.ctaUrl ? `${payload.ctaLabel || 'Learn more'}: ${payload.ctaUrl}` : '',
    '',
    `Unsubscribe from future RAADAIL marketing emails: ${payload.unsubscribeUrl}`,
  ]
    .filter((line) => line !== undefined)
    .join('\n')

  return {
    subject: sanitizeHeaderValue(payload.subject),
    html,
    text,
  }
}

export interface EmailServiceOptions {
  fetchFn?: typeof fetch
}

/**
 * Creates a backend transactional email dispatcher backed by Brevo's HTTPS REST API.
 */
export function createEmailService(
  env: AppEnv,
  options: EmailServiceOptions = {},
): EmailService {
  const fetchFn = options.fetchFn ?? globalThis.fetch
  const apiKey = env.BREVO_API_KEY?.trim() || ''
  const apiBaseUrl = (env.BREVO_API_BASE_URL || 'https://api.brevo.com/v3').replace(
    /\/+$/,
    '',
  )
  const requestTimeoutMs = env.BREVO_REQUEST_TIMEOUT_MS ?? 10000

  let providerHost = 'api.brevo.com'
  try {
    providerHost = new URL(apiBaseUrl).host || 'api.brevo.com'
  } catch {
    providerHost = 'api.brevo.com'
  }

  const senderEmail = (
    env.SMTP_FROM_EMAIL || env.ENQUIRY_NOTIFICATION_EMAIL
  ).trim()
  const senderName = sanitizeHeaderValue(env.SMTP_FROM_NAME)
  const isConfigured = Boolean(env.EMAIL_ENABLED && apiKey && env.SMTP_FROM_EMAIL)

  let lastVerificationStatus: EmailVerificationResult = isConfigured
    ? {
        enabled: env.EMAIL_ENABLED,
        configured: true,
        senderVerified: false,
        deliveryTested: false,
        verified: false,
        providerHost,
        fromEmail: senderEmail,
        message:
          'Brevo API key and sender configured; sender verification pending.',
      }
    : {
        enabled: env.EMAIL_ENABLED,
        configured: false,
        senderVerified: false,
        deliveryTested: false,
        verified: false,
        providerHost,
        fromEmail: senderEmail,
        errorCode: 'NOT_CONFIGURED',
        message: env.EMAIL_ENABLED
          ? 'BREVO_API_KEY or SMTP_FROM_EMAIL is missing in server environment.'
          : 'Email delivery is disabled (EMAIL_ENABLED=false).',
      }

  async function callBrevoApi<T>(
    endpointPath: string,
    method: 'GET' | 'POST',
    body?: Record<string, unknown>,
  ): Promise<
    | { ok: true; data: T }
    | { ok: false; errorCode: EmailErrorCode; safeMessage: string }
  > {
    if (!fetchFn) {
      return {
        ok: false,
        errorCode: 'CONNECTION_FAILED',
        safeMessage: 'Fetch implementation is unavailable in this runtime.',
      }
    }

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), requestTimeoutMs)

    try {
      const headers: Record<string, string> = {
        accept: 'application/json',
        'api-key': apiKey,
      }
      if (method === 'POST') {
        headers['content-type'] = 'application/json'
      }

      const response = await fetchFn(`${apiBaseUrl}${endpointPath}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      })

      const rawText = await response.text()
      if (!response.ok) {
        const classified = classifyBrevoHttpError(
          response.status,
          rawText,
          senderEmail,
          apiKey,
        )
        return {
          ok: false,
          errorCode: classified.code,
          safeMessage: classified.safeMessage,
        }
      }

      if (!rawText.trim()) {
        return { ok: true, data: {} as T }
      }

      try {
        return { ok: true, data: JSON.parse(rawText) as T }
      } catch {
        return { ok: true, data: {} as T }
      }
    } catch (err) {
      const classified = classifyFetchException(err, apiKey)
      return {
        ok: false,
        errorCode: classified.code,
        safeMessage: classified.safeMessage,
      }
    } finally {
      clearTimeout(timer)
    }
  }

  async function verifyConnection(): Promise<EmailVerificationResult> {
    if (!isConfigured) {
      lastVerificationStatus = {
        enabled: env.EMAIL_ENABLED,
        configured: false,
        senderVerified: false,
        deliveryTested: false,
        verified: false,
        providerHost,
        fromEmail: senderEmail,
        errorCode: 'NOT_CONFIGURED',
        message: env.EMAIL_ENABLED
          ? 'BREVO_API_KEY or SMTP_FROM_EMAIL is missing.'
          : 'Email delivery disabled (EMAIL_ENABLED=false).',
      }
      return lastVerificationStatus
    }

    const result = await callBrevoApi<BrevoSendersResponse>('/senders', 'GET')
    if (!result.ok) {
      console.error(
        `[email] Brevo API verification failed (${result.errorCode}): ${result.safeMessage}`,
      )
      lastVerificationStatus = {
        enabled: true,
        configured: true,
        senderVerified: false,
        deliveryTested: lastVerificationStatus.deliveryTested,
        verified: false,
        providerHost,
        fromEmail: senderEmail,
        errorCode: result.errorCode,
        message: result.safeMessage,
      }
      return lastVerificationStatus
    }

    const senders = Array.isArray(result.data.senders) ? result.data.senders : []
    const matchedSender = senders.find(
      (s) =>
        typeof s.email === 'string' &&
        s.email.trim().toLowerCase() === senderEmail.toLowerCase(),
    )

    if (!matchedSender || matchedSender.active !== true) {
      const reason = matchedSender
        ? `Brevo sender "${senderEmail}" exists in account but is not verified/active.`
        : `Brevo sender "${senderEmail}" was not found among verified senders in Brevo.`
      console.warn(`[email] ${reason}`)
      lastVerificationStatus = {
        enabled: true,
        configured: true,
        senderVerified: false,
        deliveryTested: false,
        verified: false,
        providerHost,
        fromEmail: senderEmail,
        errorCode: 'SENDER_NOT_VERIFIED',
        message: reason,
      }
      return lastVerificationStatus
    }

    lastVerificationStatus = {
      enabled: true,
      configured: true,
      senderVerified: true,
      deliveryTested: lastVerificationStatus.deliveryTested,
      verified: lastVerificationStatus.deliveryTested,
      providerHost,
      fromEmail: senderEmail,
      message: lastVerificationStatus.deliveryTested
        ? `Brevo API sender "${senderEmail}" is verified and delivery has been tested.`
        : `Brevo API sender "${senderEmail}" is verified; live delivery not yet tested.`,
    }
    return lastVerificationStatus
  }

  async function sendTransactionalEmail(params: {
    toEmail: string
    toName?: string
    replyToEmail: string
    replyToName?: string
    subject: string
    html: string
    text: string
    headers?: Record<string, string>
  }): Promise<{
    sent: boolean
    messageId?: string
    errorCode?: EmailErrorCode
    reason?: string
  }> {
    if (!isConfigured) {
      return {
        sent: false,
        errorCode: 'NOT_CONFIGURED',
        reason: lastVerificationStatus.message,
      }
    }

    // Never assume the sender address is verified; check Brevo sender verification first.
    if (!lastVerificationStatus.senderVerified) {
      const check = await verifyConnection()
      if (!check.senderVerified) {
        return {
          sent: false,
          errorCode: check.errorCode ?? 'SENDER_NOT_VERIFIED',
          reason: check.message,
        }
      }
    }

    const payload: Record<string, unknown> = {
      sender: {
        name: senderName,
        email: sanitizeHeaderValue(senderEmail),
      },
      to: [
        {
          email: sanitizeHeaderValue(params.toEmail),
          ...(params.toName ? { name: sanitizeHeaderValue(params.toName) } : {}),
        },
      ],
      replyTo: {
        email: sanitizeHeaderValue(params.replyToEmail),
        ...(params.replyToName
          ? { name: sanitizeHeaderValue(params.replyToName) }
          : {}),
      },
      subject: sanitizeHeaderValue(params.subject),
      htmlContent: params.html,
      textContent: params.text,
    }

    if (params.headers && Object.keys(params.headers).length > 0) {
      payload.headers = params.headers
    }

    const response = await callBrevoApi<BrevoSendResponse>(
      '/smtp/email',
      'POST',
      payload,
    )

    if (!response.ok) {
      if (
        response.errorCode === 'AUTH_FAILED' ||
        response.errorCode === 'SENDER_NOT_VERIFIED'
      ) {
        lastVerificationStatus = {
          ...lastVerificationStatus,
          senderVerified: false,
          verified: false,
          errorCode: response.errorCode,
          message: response.safeMessage,
        }
      }
      return {
        sent: false,
        errorCode: response.errorCode,
        reason: response.safeMessage,
      }
    }

    const messageId =
      typeof response.data.messageId === 'string'
        ? response.data.messageId
        : Array.isArray(response.data.messageIds) &&
            typeof response.data.messageIds[0] === 'string'
          ? response.data.messageIds[0]
          : undefined

    lastVerificationStatus = {
      enabled: true,
      configured: true,
      senderVerified: true,
      deliveryTested: true,
      verified: true,
      providerHost,
      fromEmail: senderEmail,
      message: `Brevo API sender "${senderEmail}" is verified and delivery succeeded.`,
    }

    return {
      sent: true,
      messageId,
    }
  }

  return {
    getVerificationStatus(): EmailVerificationResult {
      return lastVerificationStatus
    },

    verifyConnection,

    async sendEnquiryEmails(
      payload: EnquiryEmailPayload,
    ): Promise<EnquiryEmailResult> {
      if (!isConfigured) {
        return {
          customerAckSent: false,
          teamAlertSent: false,
          errorCode: 'NOT_CONFIGURED',
          reason: lastVerificationStatus.message,
        }
      }

      if (!lastVerificationStatus.senderVerified) {
        const check = await verifyConnection()
        if (!check.senderVerified) {
          return {
            customerAckSent: false,
            teamAlertSent: false,
            errorCode: check.errorCode ?? 'SENDER_NOT_VERIFIED',
            reason: check.message,
          }
        }
      }

      const customerTemplate = renderCustomerAckTemplate(payload)
      const teamTemplate = renderTeamAlertTemplate(payload)

      let customerAckSent = false
      let teamAlertSent = false
      let firstErrorCode: EmailErrorCode | undefined
      const errors: string[] = []

      const customerResult = await sendTransactionalEmail({
        toEmail: payload.email,
        toName: payload.fullName,
        replyToEmail: env.ENQUIRY_NOTIFICATION_EMAIL,
        replyToName: senderName,
        subject: customerTemplate.subject,
        html: customerTemplate.html,
        text: customerTemplate.text,
      })
      if (customerResult.sent) {
        customerAckSent = true
        console.log(
          `[email] Enquiry customer ack accepted by Brevo API: messageId=${customerResult.messageId ?? 'accepted'}`,
        )
      } else {
        firstErrorCode = firstErrorCode ?? customerResult.errorCode
        console.error(
          `[email] Enquiry customer acknowledgement error (${customerResult.errorCode ?? 'SEND_FAILED'}): ${customerResult.reason}`,
        )
        errors.push(`Customer acknowledgement failed: ${customerResult.reason}`)
      }

      const teamResult = await sendTransactionalEmail({
        toEmail: env.ENQUIRY_NOTIFICATION_EMAIL,
        toName: senderName,
        replyToEmail: payload.email,
        replyToName: payload.fullName,
        subject: teamTemplate.subject,
        html: teamTemplate.html,
        text: teamTemplate.text,
      })
      if (teamResult.sent) {
        teamAlertSent = true
        console.log(
          `[email] Enquiry team alert accepted by Brevo API: messageId=${teamResult.messageId ?? 'accepted'}`,
        )
      } else {
        firstErrorCode = firstErrorCode ?? teamResult.errorCode
        console.error(
          `[email] Enquiry team notification error (${teamResult.errorCode ?? 'SEND_FAILED'}): ${teamResult.reason}`,
        )
        errors.push(`Team notification failed: ${teamResult.reason}`)
      }

      return {
        customerAckSent,
        teamAlertSent,
        errorCode: firstErrorCode,
        reason: errors.length > 0 ? errors.join(' | ') : undefined,
      }
    },

    async sendNewsletterConfirmation(
      email: string,
      unsubscribeUrl?: string,
    ): Promise<{ sent: boolean; errorCode?: EmailErrorCode; reason?: string }> {
      const targetUnsubscribeUrl =
        unsubscribeUrl || `${env.publicSiteUrl}/unsubscribe`
      const template = renderNewsletterTemplate(email, targetUnsubscribeUrl)
      const result = await sendTransactionalEmail({
        toEmail: email,
        replyToEmail: env.ENQUIRY_NOTIFICATION_EMAIL,
        replyToName: senderName,
        headers: {
          'List-Unsubscribe': `<${sanitizeHeaderValue(targetUnsubscribeUrl)}>`,
        },
        subject: template.subject,
        html: template.html,
        text: template.text,
      })
      if (!result.sent) {
        console.error(
          `[email] Newsletter confirmation error (${result.errorCode ?? 'SEND_FAILED'}): ${result.reason}`,
        )
        return {
          sent: false,
          errorCode: result.errorCode,
          reason: result.reason,
        }
      }
      console.log(
        `[email] Newsletter confirmation accepted by Brevo API: messageId=${result.messageId ?? 'accepted'}`,
      )
      return { sent: true }
    },

    async sendNewsletterCampaignEmail(
      payload: NewsletterCampaignEmailPayload,
    ) {
      if (payload.status !== 'subscribed' || payload.marketingConsent === false) {
        return {
          sent: false,
          skipped: true,
          reason: 'Recipient is unsubscribed or lacks active marketing consent.',
        }
      }

      const template = renderNewsletterCampaignTemplate(payload)
      const result = await sendTransactionalEmail({
        toEmail: payload.email,
        replyToEmail: env.ENQUIRY_NOTIFICATION_EMAIL,
        replyToName: senderName,
        headers: {
          'List-Unsubscribe': `<${sanitizeHeaderValue(payload.unsubscribeUrl)}>`,
        },
        subject: template.subject,
        html: template.html,
        text: template.text,
      })
      if (!result.sent) {
        console.error(
          `[email] Newsletter campaign send error (${result.errorCode ?? 'SEND_FAILED'}): ${result.reason}`,
        )
        return {
          sent: false,
          errorCode: result.errorCode,
          reason: result.reason,
        }
      }
      return { sent: true }
    },
  }
}
