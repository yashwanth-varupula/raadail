import rateLimit from 'express-rate-limit'
import type { AppEnv } from '../config/env.js'

export function createEnquiryRateLimiter(env: AppEnv) {
  const windowMs = env.RATE_LIMIT_WINDOW_MINUTES * 60 * 1000
  return rateLimit({
    windowMs,
    max: env.ENQUIRY_RATE_LIMIT_MAX,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
      success: false,
      error: 'RATE_LIMIT_EXCEEDED',
      message:
        'Too many enquiry requests from this address. Please wait a few minutes or email contact@raadail.com directly.',
    },
  })
}

export function createNewsletterRateLimiter(env: AppEnv) {
  const windowMs = env.RATE_LIMIT_WINDOW_MINUTES * 60 * 1000
  return rateLimit({
    windowMs,
    max: env.NEWSLETTER_RATE_LIMIT_MAX,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
      success: false,
      error: 'RATE_LIMIT_EXCEEDED',
      message:
        'Too many subscription attempts. Please wait a few minutes before trying again.',
    },
  })
}
