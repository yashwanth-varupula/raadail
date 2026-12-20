import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'
import { z } from 'zod'

const currentDir = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.resolve(currentDir, '../../.env') })

function isLocalhostUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl)
    const host = parsed.hostname.toLowerCase()
    return (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '[::1]'
    )
  } catch {
    return true
  }
}

const EnvSchema = z
  .object({
    NODE_ENV: z
      .enum(['development', 'test', 'production'])
      .default('development'),
    PORT: z.coerce.number().int().min(1).max(65535).default(5000),
    MONGODB_URI: z.string().trim().optional(),
    SITE_URL: z.string().trim().url().optional(),
    CORS_ORIGINS: z
      .string()
      .default('http://localhost:5173,http://localhost:4173'),
    EMAIL_ENABLED: z
      .enum(['true', 'false'])
      .default('false')
      .transform((v) => v === 'true'),
    BREVO_API_KEY: z.string().trim().optional(),
    BREVO_API_BASE_URL: z
      .string()
      .trim()
      .url()
      .default('https://api.brevo.com/v3'),
    BREVO_REQUEST_TIMEOUT_MS: z.coerce
      .number()
      .int()
      .min(1000)
      .max(60000)
      .default(10000),
    SMTP_FROM_NAME: z
      .string()
      .trim()
      .default('RAADAIL – IT Services & Business Solutions'),
    SMTP_FROM_EMAIL: z.string().trim().email().optional(),
    ENQUIRY_NOTIFICATION_EMAIL: z
      .string()
      .trim()
      .email()
      .default('contact@raadail.com'),
    DUPLICATE_WINDOW_MINUTES: z.coerce.number().int().min(1).max(1440).default(15),
    RATE_LIMIT_WINDOW_MINUTES: z.coerce.number().int().min(1).max(120).default(15),
    ENQUIRY_RATE_LIMIT_MAX: z.coerce.number().int().min(1).max(500).default(10),
    NEWSLETTER_RATE_LIMIT_MAX: z.coerce.number().int().min(1).max(500).default(20),
  })
  .superRefine((data, ctx) => {
    if (data.NODE_ENV === 'production') {
      if (!data.MONGODB_URI) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['MONGODB_URI'],
          message: 'MONGODB_URI is required in production.',
        })
      }

      if (!data.SITE_URL) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['SITE_URL'],
          message:
            'SITE_URL is required in production so email unsubscribe links never fall back to localhost.',
        })
      } else if (isLocalhostUrl(data.SITE_URL)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['SITE_URL'],
          message: 'SITE_URL must use a public production domain, not localhost.',
        })
      }

      const corsEntries = data.CORS_ORIGINS.split(',')
        .map((origin) => origin.trim().replace(/\/$/, ''))
        .filter(Boolean)

      if (corsEntries.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['CORS_ORIGINS'],
          message: 'CORS_ORIGINS must specify allowed production origins.',
        })
      } else if (corsEntries.some((origin) => origin === '*' || isLocalhostUrl(origin))) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['CORS_ORIGINS'],
          message:
            'CORS_ORIGINS in production must list explicit HTTPS public origins (no wildcard * or localhost).',
        })
      }
    }

    if (data.EMAIL_ENABLED) {
      const requiredEmailFields: Array<[keyof typeof data, string]> = [
        ['BREVO_API_KEY', 'BREVO_API_KEY is required when EMAIL_ENABLED=true'],
        ['SMTP_FROM_EMAIL', 'SMTP_FROM_EMAIL is required when EMAIL_ENABLED=true'],
      ]
      for (const [key, msg] of requiredEmailFields) {
        if (!data[key]) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [key],
            message: msg,
          })
        }
      }

      if (data.NODE_ENV === 'production') {
        try {
          const brevoUrl = new URL(data.BREVO_API_BASE_URL)
          if (brevoUrl.protocol !== 'https:') {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['BREVO_API_BASE_URL'],
              message: 'BREVO_API_BASE_URL must use HTTPS in production.',
            })
          }
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['BREVO_API_BASE_URL'],
            message: 'BREVO_API_BASE_URL must be a valid HTTPS URL.',
          })
        }
      }
    }
  })

export type AppEnv = z.infer<typeof EnvSchema> & {
  allowedCorsOrigins: string[]
  publicSiteUrl: string
}

export function loadEnv(raw: NodeJS.ProcessEnv = process.env): AppEnv {
  const parsed = EnvSchema.safeParse(raw)
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('; ')
    throw new Error(`Invalid server environment configuration: ${details}`)
  }

  const allowedCorsOrigins = parsed.data.CORS_ORIGINS.split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean)

  const publicSiteUrl = (
    parsed.data.SITE_URL ||
    allowedCorsOrigins[0] ||
    'http://localhost:5173'
  ).replace(/\/$/, '')

  return {
    ...parsed.data,
    allowedCorsOrigins,
    publicSiteUrl,
  }
}
