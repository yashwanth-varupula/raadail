import nodemailer, { type Transporter } from 'nodemailer'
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

function redactSecrets(message: string): string {
  return message
    .replace(/xsmtpsib-[A-Za-z0-9-]+/gi, '[REDACTED_SMTP_KEY]')
    .replace(/mongodb\+srv:\/\/[^\s]+/gi, '[REDACTED_MONGO_URI]')
}

function classifySmtpError(err: unknown): {
  code: EmailErrorCode
  safeMessage: string
} {
  const raw = err instanceof Error ? err.message : String(err ?? 'Unknown SMTP error')
  const safeMessage = redactSecrets(raw)
  const lower = safeMessage.toLowerCase()

  const smtpCode =
    typeof err === 'object' &&
    err !== null &&
    'responseCode' in err &&
    typeof (err as { responseCode?: unknown }).responseCode === 'number'
      ? (err as { responseCode: number }).responseCode
      : undefined

  const nodeCode =
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    typeof (err as { code?: unknown }).code === 'string'
      ? (err as { code: string }).code
      : ''

  if (
    smtpCode === 535 ||
    nodeCode === 'EAUTH' ||
    lower.includes('authentication failed') ||
    lower.includes('invalid login') ||
    lower.includes('535')
  ) {
    return {
      code: 'AUTH_FAILED',
      safeMessage:
        'SMTP authentication failed. Verify SMTP_USER and SMTP_PASS in server/.env.',
    }
  }

  if (
    smtpCode === 550 ||
    smtpCode === 553 ||
    lower.includes('sender') ||
    lower.includes('not verified') ||
    lower.includes('not authorized')
  ) {
    return {
      code: 'SENDER_NOT_VERIFIED',
      safeMessage: `Sender validation failed (${safeMessage}). Confirm SMTP_FROM_EMAIL is verified in Brevo.`,
    }
  }

  if (
    nodeCode === 'ECONNECTION' ||
    nodeCode === 'ETIMEDOUT' ||
    nodeCode === 'ENOTFOUND'
  ) {
    return {
      code: 'CONNECTION_FAILED',
      safeMessage: `Unable to reach SMTP host (${nodeCode || 'connection error'}).`,
    }
  }

  return {
    code: 'SEND_FAILED',
    safeMessage,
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
            Our engineering team in Visakhapatnam will review your requirements and follow up via your preferred contact method to schedule an initial discovery discussion.
          </p>
          <div style="background:#EDF4F0;border-left:4px solid #08DF9C;padding:14px 16px;border-radius:6px;font-size:13px;color:#050B09;">
            Need to share additional files or updates? Reply directly to <a href="mailto:contact@raadail.com" style="color:#0B6E4F;font-weight:600;">contact@raadail.com</a>.
          </div>
        </td>
      </tr>
      <tr>
        <td style="background:#0B2119;padding:16px 28px;font-size:12px;color:#A7B5AE;">
          RAADAIL – IT Services &amp; Business Solutions • Visakhapatnam, Andhra Pradesh, India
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
    `Our engineering team in Visakhapatnam will review your notes and follow up shortly.`,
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
          RAADAIL – IT Services &amp; Business Solutions • Visakhapatnam, Andhra Pradesh, India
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
          RAADAIL – IT Services &amp; Business Solutions • Visakhapatnam, Andhra Pradesh, India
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
          RAADAIL – IT Services &amp; Business Solutions • Visakhapatnam, Andhra Pradesh, India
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

/**
 * Creates a backend transactional email dispatcher backed by Nodemailer SMTP (e.g., Brevo).
 */
export function createEmailService(
  env: AppEnv,
  customTransporter?: Transporter,
): EmailService {
  const hasAllSmtpSettings = Boolean(
    env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS && env.SMTP_FROM_EMAIL,
  )

  const transporter =
    customTransporter ??
    (env.EMAIL_ENABLED && hasAllSmtpSettings
      ? nodemailer.createTransport({
          host: env.SMTP_HOST,
          port: env.SMTP_PORT,
          secure: env.SMTP_SECURE,
          auth: {
            user: env.SMTP_USER,
            pass: env.SMTP_PASS,
          },
          connectionTimeout: 10000,
          greetingTimeout: 10000,
          socketTimeout: 15000,
        })
      : null)

  const senderEmail = env.SMTP_FROM_EMAIL || env.ENQUIRY_NOTIFICATION_EMAIL
  const fromAddress = `"${sanitizeHeaderValue(env.SMTP_FROM_NAME)}" <${sanitizeHeaderValue(senderEmail)}>`

  let lastVerificationStatus: EmailVerificationResult = transporter
    ? {
        enabled: env.EMAIL_ENABLED || Boolean(customTransporter),
        configured: true,
        verified: false,
        providerHost: env.SMTP_HOST,
        fromEmail: senderEmail,
        message: 'SMTP transporter configured; verification pending.',
      }
    : {
        enabled: env.EMAIL_ENABLED,
        configured: hasAllSmtpSettings,
        verified: false,
        providerHost: env.SMTP_HOST,
        fromEmail: senderEmail,
        errorCode: 'NOT_CONFIGURED',
        message: env.EMAIL_ENABLED
          ? 'SMTP settings are incomplete in server/.env.'
          : 'Email delivery is disabled (EMAIL_ENABLED=false).',
      }

  return {
    getVerificationStatus(): EmailVerificationResult {
      return lastVerificationStatus
    },

    async verifyConnection(): Promise<EmailVerificationResult> {
      if (!transporter) {
        lastVerificationStatus = {
          enabled: env.EMAIL_ENABLED,
          configured: hasAllSmtpSettings,
          verified: false,
          providerHost: env.SMTP_HOST,
          fromEmail: senderEmail,
          errorCode: 'NOT_CONFIGURED',
          message: env.EMAIL_ENABLED
            ? 'SMTP_USER, SMTP_PASS, SMTP_HOST, or SMTP_FROM_EMAIL is missing.'
            : 'Email transport disabled (EMAIL_ENABLED=false).',
        }
        return lastVerificationStatus
      }

      try {
        await transporter.verify()
        lastVerificationStatus = {
          enabled: true,
          configured: true,
          verified: true,
          providerHost: env.SMTP_HOST,
          fromEmail: senderEmail,
          message: `SMTP connection verified for ${env.SMTP_HOST ?? 'configured transport'}.`,
        }
        return lastVerificationStatus
      } catch (err) {
        const classified = classifySmtpError(err)
        console.error(`[email] SMTP verification failed (${classified.code}): ${classified.safeMessage}`)
        lastVerificationStatus = {
          enabled: true,
          configured: true,
          verified: false,
          providerHost: env.SMTP_HOST,
          fromEmail: senderEmail,
          errorCode: classified.code,
          message: classified.safeMessage,
        }
        return lastVerificationStatus
      }
    },

    async sendEnquiryEmails(
      payload: EnquiryEmailPayload,
    ): Promise<EnquiryEmailResult> {
      if (!transporter) {
        return {
          customerAckSent: false,
          teamAlertSent: false,
          errorCode: 'NOT_CONFIGURED',
          reason: lastVerificationStatus.message,
        }
      }

      const customerTemplate = renderCustomerAckTemplate(payload)
      const teamTemplate = renderTeamAlertTemplate(payload)

      let customerAckSent = false
      let teamAlertSent = false
      let firstErrorCode: EmailErrorCode | undefined
      const errors: string[] = []

      try {
        const info = await transporter.sendMail({
          from: fromAddress,
          to: payload.email,
          replyTo: env.ENQUIRY_NOTIFICATION_EMAIL,
          subject: customerTemplate.subject,
          html: customerTemplate.html,
          text: customerTemplate.text,
        })
        customerAckSent = true
        console.log(
          `[email] Enquiry customer ack accepted by SMTP: messageId=${info.messageId}`,
        )
      } catch (err) {
        const classified = classifySmtpError(err)
        firstErrorCode = firstErrorCode ?? classified.code
        console.error(
          `[email] Enquiry customer acknowledgement error (${classified.code}): ${classified.safeMessage}`,
        )
        errors.push(`Customer acknowledgement failed: ${classified.safeMessage}`)
      }

      try {
        const info = await transporter.sendMail({
          from: fromAddress,
          to: env.ENQUIRY_NOTIFICATION_EMAIL,
          replyTo: payload.email,
          subject: teamTemplate.subject,
          html: teamTemplate.html,
          text: teamTemplate.text,
        })
        teamAlertSent = true
        console.log(
          `[email] Enquiry team alert accepted by SMTP: messageId=${info.messageId}`,
        )
      } catch (err) {
        const classified = classifySmtpError(err)
        firstErrorCode = firstErrorCode ?? classified.code
        console.error(
          `[email] Enquiry team notification error (${classified.code}): ${classified.safeMessage}`,
        )
        errors.push(`Team notification failed: ${classified.safeMessage}`)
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
      if (!transporter) {
        return {
          sent: false,
          errorCode: 'NOT_CONFIGURED',
          reason: lastVerificationStatus.message,
        }
      }

      const targetUnsubscribeUrl =
        unsubscribeUrl || `${env.publicSiteUrl}/unsubscribe`
      const template = renderNewsletterTemplate(email, targetUnsubscribeUrl)
      try {
        await transporter.sendMail({
          from: fromAddress,
          to: email,
          replyTo: env.ENQUIRY_NOTIFICATION_EMAIL,
          headers: {
            'List-Unsubscribe': `<${sanitizeHeaderValue(targetUnsubscribeUrl)}>`,
          },
          subject: template.subject,
          html: template.html,
          text: template.text,
        })
        return { sent: true }
      } catch (err) {
        const classified = classifySmtpError(err)
        console.error(
          `[email] Newsletter confirmation error (${classified.code}): ${classified.safeMessage}`,
        )
        return {
          sent: false,
          errorCode: classified.code,
          reason: classified.safeMessage,
        }
      }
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

      if (!transporter) {
        return {
          sent: false,
          errorCode: 'NOT_CONFIGURED',
          reason: lastVerificationStatus.message,
        }
      }

      const template = renderNewsletterCampaignTemplate(payload)
      try {
        await transporter.sendMail({
          from: fromAddress,
          to: payload.email,
          replyTo: env.ENQUIRY_NOTIFICATION_EMAIL,
          headers: {
            'List-Unsubscribe': `<${sanitizeHeaderValue(payload.unsubscribeUrl)}>`,
          },
          subject: template.subject,
          html: template.html,
          text: template.text,
        })
        return { sent: true }
      } catch (err) {
        const classified = classifySmtpError(err)
        console.error(
          `[email] Newsletter campaign send error (${classified.code}): ${classified.safeMessage}`,
        )
        return {
          sent: false,
          errorCode: classified.code,
          reason: classified.safeMessage,
        }
      }
    },
  }
}
