import { COMPANY_INFO } from '../data/site'
import type {
  EnquirySubmissionResult,
  ProjectEnquiryPayload,
} from '../types/contact'

interface BackendEnquiryResponse {
  success?: boolean
  enquiryId?: string
  message?: string
  error?: string
  fieldErrors?: Record<string, string>
  emailDelivery?: {
    customerAckSent?: boolean
    teamAlertSent?: boolean
  }
}

export class EnquirySubmissionError extends Error {
  fieldErrors?: Record<string, string>
  statusCode?: number

  constructor(
    message: string,
    options?: { fieldErrors?: Record<string, string>; statusCode?: number },
  ) {
    super(message)
    this.name = 'EnquirySubmissionError'
    this.fieldErrors = options?.fieldErrors
    this.statusCode = options?.statusCode
  }
}

/**
 * Builds a functional mailto link pre-populated with the validated enquiry details.
 */
export function buildEnquiryMailtoHref(payload: ProjectEnquiryPayload): string {
  const subject = encodeURIComponent(
    `Project Enquiry: ${payload.service || 'IT Services & Business Solutions'} – ${payload.fullName}`,
  )

  const lines = [
    `Full Name: ${payload.fullName}`,
    `Email Address: ${payload.email}`,
    `Phone Number: ${payload.phone}`,
    `Service Interested In: ${payload.service || 'Not specified'}`,
    payload.companyName ? `Company Name: ${payload.companyName}` : null,
    payload.budget ? `Estimated Budget: ${payload.budget}` : null,
    payload.preferredContactMethod
      ? `Preferred Contact Method: ${payload.preferredContactMethod}`
      : null,
    '',
    'Project Description:',
    payload.description,
  ].filter((line): line is string => line !== null)

  const body = encodeURIComponent(lines.join('\n'))
  return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`
}

function getApiBaseUrl(): string {
  return import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '') || ''
}

export function isDemoFallbackEnabled(): boolean {
  return import.meta.env.VITE_ENABLE_DEMO_FALLBACK === 'true'
}

/**
 * Submits a project enquiry to the RAADAIL Express backend API.
 * Demo fallback runs ONLY when VITE_ENABLE_DEMO_FALLBACK=true is explicitly set.
 */
export async function submitProjectEnquiry(
  payload: ProjectEnquiryPayload,
): Promise<EnquirySubmissionResult> {
  const mailtoHref = buildEnquiryMailtoHref(payload)

  if (isDemoFallbackEnabled()) {
    await new Promise((resolve) => window.setTimeout(resolve, 350))
    return {
      status: 'demo',
      message:
        'Demo mode (explicitly enabled): Your details passed client validation, and no backend submission was sent. Use the email button below to send your enquiry directly.',
      mailtoHref,
    }
  }

  const endpoint = `${getApiBaseUrl()}/api/enquiries`

  let response: Response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        fullName: payload.fullName.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        service: payload.service,
        description: payload.description.trim(),
        companyName: payload.companyName?.trim() || undefined,
        budget: payload.budget || undefined,
        preferredContactMethod: payload.preferredContactMethod || undefined,
        honeypot: payload.honeypot || undefined,
      }),
    })
  } catch {
    throw new EnquirySubmissionError(
      `Unable to reach our enquiry service right now. Please try again in a moment or email ${COMPANY_INFO.email} directly.`,
    )
  }

  let data: BackendEnquiryResponse = {}
  try {
    data = (await response.json()) as BackendEnquiryResponse
  } catch {
    data = {}
  }

  if (!response.ok || !data.success) {
    throw new EnquirySubmissionError(
      data.message ||
        `Unable to submit enquiry right now (status ${response.status}). Please email ${COMPANY_INFO.email} directly.`,
      {
        fieldErrors: data.fieldErrors,
        statusCode: response.status,
      },
    )
  }

  return {
    status: 'submitted',
    enquiryId: data.enquiryId,
    message:
      data.message ||
      'Your enquiry has been saved securely by RAADAIL – IT Services & Business Solutions. Our team will follow up shortly.',
    emailDelivery: data.emailDelivery,
    mailtoHref,
  }
}
