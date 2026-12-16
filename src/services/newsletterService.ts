import { COMPANY_INFO } from '../data/site'

export interface NewsletterSubscribeResult {
  status: 'subscribed' | 'demo'
  email: string
  confirmationEmailSent: boolean
  resubscribed?: boolean
  message: string
}

export interface UnsubscribeResult {
  status: 'unsubscribed' | 'demo'
  alreadyUnsubscribed?: boolean
  message: string
}

export class NewsletterApiError extends Error {
  code?: string
  requiresConsentConfirmation?: boolean
  statusCode?: number

  constructor(
    message: string,
    options?: {
      code?: string
      requiresConsentConfirmation?: boolean
      statusCode?: number
    },
  ) {
    super(message)
    this.name = 'NewsletterApiError'
    this.code = options?.code
    this.requiresConsentConfirmation = options?.requiresConsentConfirmation
    this.statusCode = options?.statusCode
  }
}

interface BackendNewsletterResponse {
  success?: boolean
  email?: string
  confirmationEmailSent?: boolean
  resubscribed?: boolean
  requiresConsentConfirmation?: boolean
  alreadyUnsubscribed?: boolean
  message?: string
  error?: string
}

function getApiBaseUrl(): string {
  return import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '') || ''
}

export function isNewsletterDemoMode(): boolean {
  return import.meta.env.VITE_ENABLE_DEMO_FALLBACK === 'true'
}

/**
 * Subscribes or re-confirms consent for an email address via the RAADAIL newsletter API.
 * Demo fallback only runs when VITE_ENABLE_DEMO_FALLBACK=true is explicitly set.
 */
export async function subscribeToNewsletter(
  email: string,
  honeypot?: string,
  reconfirmConsent?: boolean,
): Promise<NewsletterSubscribeResult> {
  const trimmed = email.trim()

  if (isNewsletterDemoMode()) {
    await new Promise((resolve) => window.setTimeout(resolve, 300))
    return {
      status: 'demo',
      email: trimmed,
      confirmationEmailSent: false,
      message: `Demo mode enabled: validated ${trimmed} locally without sending to a live server.`,
    }
  }

  const endpoint = `${getApiBaseUrl()}/api/newsletter/subscribe`

  let response: Response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email: trimmed,
        reconfirmConsent: Boolean(reconfirmConsent),
        honeypot: honeypot || undefined,
      }),
    })
  } catch {
    throw new NewsletterApiError(
      `Subscription service is currently unreachable. Please try again shortly or write to ${COMPANY_INFO.email}.`,
    )
  }

  let data: BackendNewsletterResponse = {}
  try {
    data = (await response.json()) as BackendNewsletterResponse
  } catch {
    data = {}
  }

  if (!response.ok || !data.success) {
    throw new NewsletterApiError(
      data.message ||
        `Unable to complete subscription right now (status ${response.status}).`,
      {
        code: data.error,
        requiresConsentConfirmation: Boolean(data.requiresConsentConfirmation),
        statusCode: response.status,
      },
    )
  }

  return {
    status: 'subscribed',
    email: data.email || trimmed,
    confirmationEmailSent: Boolean(data.confirmationEmailSent),
    resubscribed: Boolean(data.resubscribed),
    message:
      data.message || `Subscribed ${trimmed} to RAADAIL newsletter updates.`,
  }
}

/**
 * Executes an idempotent token-based newsletter unsubscribe request.
 */
export async function unsubscribeByToken(
  token: string,
): Promise<UnsubscribeResult> {
  const trimmedToken = token.trim()

  if (isNewsletterDemoMode()) {
    await new Promise((resolve) => window.setTimeout(resolve, 250))
    return {
      status: 'demo',
      message:
        'Demo mode enabled: unsubscribe token check simulated locally without calling the live backend.',
    }
  }

  const endpoint = `${getApiBaseUrl()}/api/newsletter/unsubscribe`

  let response: Response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ token: trimmedToken }),
    })
  } catch {
    throw new NewsletterApiError(
      `Unsubscribe service is currently unreachable. Please try again shortly or email ${COMPANY_INFO.email}.`,
    )
  }

  let data: BackendNewsletterResponse = {}
  try {
    data = (await response.json()) as BackendNewsletterResponse
  } catch {
    data = {}
  }

  if (!response.ok || !data.success) {
    throw new NewsletterApiError(
      data.message ||
        'This unsubscribe link is invalid or cannot be processed right now.',
      {
        code: data.error,
        statusCode: response.status,
      },
    )
  }

  return {
    status: 'unsubscribed',
    alreadyUnsubscribed: Boolean(data.alreadyUnsubscribed),
    message:
      data.message ||
      'You have been unsubscribed from RAADAIL marketing emails.',
  }
}

/**
 * Submits a manual email opt-out request for visitors arriving without a tokenized email link.
 */
export async function requestEmailUnsubscribe(
  email: string,
  honeypot?: string,
): Promise<UnsubscribeResult> {
  const trimmed = email.trim()

  if (isNewsletterDemoMode()) {
    await new Promise((resolve) => window.setTimeout(resolve, 250))
    return {
      status: 'demo',
      message:
        'Demo mode enabled: manual opt-out request validated locally without calling the live backend.',
    }
  }

  const endpoint = `${getApiBaseUrl()}/api/newsletter/unsubscribe-request`

  let response: Response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email: trimmed,
        honeypot: honeypot || undefined,
      }),
    })
  } catch {
    throw new NewsletterApiError(
      `Unsubscribe service is currently unreachable. Please try again shortly or email ${COMPANY_INFO.email}.`,
    )
  }

  let data: BackendNewsletterResponse = {}
  try {
    data = (await response.json()) as BackendNewsletterResponse
  } catch {
    data = {}
  }

  if (!response.ok || !data.success) {
    throw new NewsletterApiError(
      data.message ||
        `Unable to process unsubscribe request right now (status ${response.status}).`,
      {
        code: data.error,
        statusCode: response.status,
      },
    )
  }

  return {
    status: 'unsubscribed',
    message:
      data.message ||
      'If that email address was on our mailing list, it has been marked as unsubscribed.',
  }
}
