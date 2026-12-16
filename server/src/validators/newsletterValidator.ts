import { createHash, randomBytes } from 'node:crypto'
import { z } from 'zod'

export const newsletterSubscribeSchema = z.object({
  email: z
    .string({ error: 'Email address is required.' })
    .trim()
    .toLowerCase()
    .email('Please provide a valid email address.')
    .max(254, 'Email address is too long.'),
  reconfirmConsent: z.boolean().optional().default(false),
  honeypot: z.string().optional(),
  website: z.string().optional(),
})

export const newsletterUnsubscribeTokenSchema = z.object({
  token: z
    .string({ error: 'Unsubscribe token is required.' })
    .trim()
    .toLowerCase()
    .regex(
      /^[a-f0-9]{64}$/,
      'Invalid unsubscribe token. Please use the link provided in your RAADAIL email.',
    ),
})

export const newsletterUnsubscribeEmailSchema = z.object({
  email: z
    .string({ error: 'Email address is required.' })
    .trim()
    .toLowerCase()
    .email('Please provide a valid email address.')
    .max(254, 'Email address is too long.'),
  honeypot: z.string().optional(),
  website: z.string().optional(),
})

export type ValidatedNewsletterInput = z.infer<typeof newsletterSubscribeSchema>

export function hashUnsubscribeToken(token: string): string {
  return createHash('sha256').update(token.trim().toLowerCase()).digest('hex')
}

export function generateUnsubscribeTokenPair(): {
  token: string
  tokenHash: string
} {
  const token = randomBytes(32).toString('hex')
  return {
    token,
    tokenHash: hashUnsubscribeToken(token),
  }
}

/**
 * Constructs an unsubscribe URL using only the opaque random token (never subscriber PII).
 */
export function buildUnsubscribeUrl(siteBaseUrl: string, token: string): string {
  const base = siteBaseUrl.replace(/\/$/, '')
  return `${base}/unsubscribe?token=${encodeURIComponent(token)}`
}
