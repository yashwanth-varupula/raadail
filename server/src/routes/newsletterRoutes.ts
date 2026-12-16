import { Router } from 'express'
import { NewsletterSubscriber } from '../models/NewsletterSubscriber.js'
import type { EmailService } from '../services/emailService.js'
import {
  buildUnsubscribeUrl,
  generateUnsubscribeTokenPair,
  hashUnsubscribeToken,
  newsletterSubscribeSchema,
  newsletterUnsubscribeEmailSchema,
  newsletterUnsubscribeTokenSchema,
} from '../validators/newsletterValidator.js'

export interface SubscriberLookupRecord {
  id: string
  status: string
  marketingConsent?: boolean
}

export interface NewsletterCampaignRecipient {
  id: string
  email: string
  status: string
  marketingConsent: boolean
  unsubscribeToken: string
}

export interface NewsletterStore {
  findByEmail(email: string): Promise<SubscriberLookupRecord | null>
  createSubscriber(input: {
    email: string
    confirmationEmailSent: boolean
    unsubscribeToken: string
    unsubscribeTokenHash: string
  }): Promise<{ id: string }>
  resubscribeWithConsent?(input: {
    id: string
    confirmationEmailSent: boolean
    unsubscribeToken: string
    unsubscribeTokenHash: string
  }): Promise<{ id: string }>
  findByUnsubscribeTokenHash(
    tokenHash: string,
  ): Promise<{ id: string; status: string } | null>
  markUnsubscribedById(id: string): Promise<boolean>
  markUnsubscribedByEmail(email: string): Promise<boolean>
  listActiveMarketingSubscribers?(): Promise<NewsletterCampaignRecipient[]>
}

export function createMongooseNewsletterStore(): NewsletterStore {
  return {
    async findByEmail(email) {
      const existing = await NewsletterSubscriber.findOne({ email })
        .select('_id status marketingConsent')
        .lean<{
          _id: { toString(): string }
          status: string
          marketingConsent?: boolean
        }>()
      if (!existing) return null
      return {
        id: existing._id.toString(),
        status: existing.status,
        marketingConsent: existing.marketingConsent ?? true,
      }
    },

    async createSubscriber(input) {
      const doc = await NewsletterSubscriber.create({
        email: input.email,
        status: 'subscribed',
        marketingConsent: true,
        confirmationEmailSent: input.confirmationEmailSent,
        unsubscribeToken: input.unsubscribeToken,
        unsubscribeTokenHash: input.unsubscribeTokenHash,
        consentUpdatedAt: new Date(),
      })
      return { id: doc._id.toString() }
    },

    async resubscribeWithConsent(input) {
      await NewsletterSubscriber.updateOne(
        { _id: input.id },
        {
          $set: {
            status: 'subscribed',
            marketingConsent: true,
            confirmationEmailSent: input.confirmationEmailSent,
            unsubscribeToken: input.unsubscribeToken,
            unsubscribeTokenHash: input.unsubscribeTokenHash,
            consentUpdatedAt: new Date(),
          },
          $unset: { unsubscribedAt: '' },
        },
      )
      return { id: input.id }
    },

    async findByUnsubscribeTokenHash(tokenHash) {
      const found = await NewsletterSubscriber.findOne({
        unsubscribeTokenHash: tokenHash,
      })
        .select('_id status')
        .lean<{ _id: { toString(): string }; status: string }>()
      if (!found) return null
      return { id: found._id.toString(), status: found.status }
    },

    async markUnsubscribedById(id) {
      const result = await NewsletterSubscriber.updateOne(
        { _id: id },
        {
          $set: {
            status: 'unsubscribed',
            marketingConsent: false,
            unsubscribedAt: new Date(),
            consentUpdatedAt: new Date(),
          },
        },
      )
      return result.matchedCount > 0
    },

    async markUnsubscribedByEmail(email) {
      const result = await NewsletterSubscriber.updateOne(
        { email },
        {
          $set: {
            status: 'unsubscribed',
            marketingConsent: false,
            unsubscribedAt: new Date(),
            consentUpdatedAt: new Date(),
          },
        },
      )
      return result.matchedCount > 0
    },

    async listActiveMarketingSubscribers() {
      const docs = await NewsletterSubscriber.find({
        status: 'subscribed',
        marketingConsent: true,
      })
        .select('_id email status marketingConsent unsubscribeToken')
        .lean<
          Array<{
            _id: { toString(): string }
            email: string
            status: string
            marketingConsent?: boolean
            unsubscribeToken?: string
          }>
        >()

      const recipients: NewsletterCampaignRecipient[] = []
      for (const doc of docs) {
        let token = doc.unsubscribeToken
        if (!token) {
          const generated = generateUnsubscribeTokenPair()
          token = generated.token
          await NewsletterSubscriber.updateOne(
            { _id: doc._id },
            {
              $set: {
                unsubscribeToken: generated.token,
                unsubscribeTokenHash: generated.tokenHash,
              },
            },
          )
        }
        recipients.push({
          id: doc._id.toString(),
          email: doc.email,
          status: doc.status,
          marketingConsent: doc.marketingConsent ?? true,
          unsubscribeToken: token,
        })
      }
      return recipients
    },
  }
}

function isMongoDuplicateKeyError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as { code?: unknown }).code === 11000
  )
}

function hasHoneypotTriggered(body: Record<string, unknown>): boolean {
  const honeypotValue =
    typeof body.honeypot === 'string'
      ? body.honeypot.trim()
      : typeof body.website === 'string'
        ? body.website.trim()
        : ''
  return honeypotValue.length > 0
}

export function createNewsletterRouter(deps: {
  store: NewsletterStore
  emailService: EmailService
  isDbReady: () => boolean
  publicSiteUrl?: string
}) {
  const router = Router()
  const siteUrl = deps.publicSiteUrl || 'http://localhost:5173'

  router.post('/subscribe', async (req, res, next) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>

      if (hasHoneypotTriggered(body)) {
        res.status(400).json({
          success: false,
          error: 'SPAM_REJECTED',
          message: 'Automated spam submission rejected.',
        })
        return
      }

      const parsed = newsletterSubscribeSchema.safeParse(body)
      if (!parsed.success) {
        const message =
          parsed.error.issues[0]?.message ??
          'Please enter a valid email address.'
        res.status(400).json({
          success: false,
          error: 'VALIDATION_ERROR',
          message,
        })
        return
      }

      if (!deps.isDbReady()) {
        res.status(503).json({
          success: false,
          error: 'DATABASE_UNAVAILABLE',
          message:
            'Our subscription service is temporarily unavailable. Please try again shortly.',
        })
        return
      }

      const email = parsed.data.email
      const existing = await deps.store.findByEmail(email)
      if (existing) {
        if (existing.status === 'unsubscribed') {
          if (!parsed.data.reconfirmConsent) {
            res.status(409).json({
              success: false,
              error: 'CONSENT_REQUIRED',
              requiresConsentConfirmation: true,
              message:
                'This email address previously unsubscribed from RAADAIL updates. Please confirm your renewed consent to re-subscribe.',
            })
            return
          }

          if (!deps.store.resubscribeWithConsent) {
            res.status(500).json({
              success: false,
              error: 'SERVER_ERROR',
              message: 'Re-subscription handler is unavailable.',
            })
            return
          }

          const { token, tokenHash } = generateUnsubscribeTokenPair()
          const unsubscribeUrl = buildUnsubscribeUrl(siteUrl, token)
          const emailResult = await deps.emailService.sendNewsletterConfirmation(
            email,
            unsubscribeUrl,
          )

          await deps.store.resubscribeWithConsent({
            id: existing.id,
            confirmationEmailSent: emailResult.sent,
            unsubscribeToken: token,
            unsubscribeTokenHash: tokenHash,
          })

          res.status(200).json({
            success: true,
            subscriberId: existing.id,
            email,
            resubscribed: true,
            confirmationEmailSent: emailResult.sent,
            message: emailResult.sent
              ? 'Your renewed consent was recorded and your subscription has been reactivated. A confirmation email has been sent.'
              : 'Your renewed consent was recorded and your subscription has been reactivated (confirmation email delivery is currently unavailable).',
          })
          return
        }

        res.status(409).json({
          success: false,
          error: 'DUPLICATE_SUBSCRIPTION',
          message: 'This email address is already subscribed to RAADAIL updates.',
        })
        return
      }

      const { token, tokenHash } = generateUnsubscribeTokenPair()
      const unsubscribeUrl = buildUnsubscribeUrl(siteUrl, token)
      const emailResult = await deps.emailService.sendNewsletterConfirmation(
        email,
        unsubscribeUrl,
      )

      try {
        const created = await deps.store.createSubscriber({
          email,
          confirmationEmailSent: emailResult.sent,
          unsubscribeToken: token,
          unsubscribeTokenHash: tokenHash,
        })

        res.status(201).json({
          success: true,
          subscriberId: created.id,
          email,
          confirmationEmailSent: emailResult.sent,
          message: emailResult.sent
            ? 'You are subscribed to RAADAIL updates. A confirmation email has been sent.'
            : 'You are subscribed to RAADAIL updates (confirmation email delivery is not configured or unavailable right now).',
        })
      } catch (err) {
        if (isMongoDuplicateKeyError(err)) {
          res.status(409).json({
            success: false,
            error: 'DUPLICATE_SUBSCRIPTION',
            message:
              'This email address is already subscribed to RAADAIL updates.',
          })
          return
        }
        throw err
      }
    } catch (err) {
      next(err)
    }
  })

  router.post('/unsubscribe', async (req, res, next) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>
      const parsed = newsletterUnsubscribeTokenSchema.safeParse(body)
      if (!parsed.success) {
        res.status(400).json({
          success: false,
          error: 'INVALID_TOKEN',
          message:
            parsed.error.issues[0]?.message ??
            'Invalid unsubscribe token. Please use the link provided in your email.',
        })
        return
      }

      if (!deps.isDbReady()) {
        res.status(503).json({
          success: false,
          error: 'DATABASE_UNAVAILABLE',
          message:
            'Our unsubscribe service is temporarily unavailable. Please try again shortly.',
        })
        return
      }

      const tokenHash = hashUnsubscribeToken(parsed.data.token)
      const existing = await deps.store.findByUnsubscribeTokenHash(tokenHash)

      if (!existing) {
        res.status(404).json({
          success: false,
          error: 'INVALID_TOKEN',
          message:
            'This unsubscribe token is invalid or unrecognized. Use the link from your most recent RAADAIL email or submit your email address below.',
        })
        return
      }

      if (existing.status === 'unsubscribed') {
        res.status(200).json({
          success: true,
          alreadyUnsubscribed: true,
          message:
            'You are already unsubscribed from RAADAIL marketing emails. No further action is required.',
        })
        return
      }

      await deps.store.markUnsubscribedById(existing.id)

      res.status(200).json({
        success: true,
        alreadyUnsubscribed: false,
        message:
          'You have been unsubscribed from RAADAIL marketing emails. Your opt-out preference has been saved.',
      })
    } catch (err) {
      next(err)
    }
  })

  router.post('/unsubscribe-request', async (req, res, next) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>

      if (hasHoneypotTriggered(body)) {
        res.status(400).json({
          success: false,
          error: 'SPAM_REJECTED',
          message: 'Automated spam submission rejected.',
        })
        return
      }

      const parsed = newsletterUnsubscribeEmailSchema.safeParse(body)
      if (!parsed.success) {
        res.status(400).json({
          success: false,
          error: 'VALIDATION_ERROR',
          message:
            parsed.error.issues[0]?.message ??
            'Please provide a valid email address.',
        })
        return
      }

      if (!deps.isDbReady()) {
        res.status(503).json({
          success: false,
          error: 'DATABASE_UNAVAILABLE',
          message:
            'Our unsubscribe service is temporarily unavailable. Please try again shortly.',
        })
        return
      }

      await deps.store.markUnsubscribedByEmail(parsed.data.email)

      // Always respond uniformly to prevent subscriber email enumeration.
      res.status(200).json({
        success: true,
        message:
          'If that email address was on our mailing list, it has been marked as unsubscribed and will not receive future newsletter emails.',
      })
    } catch (err) {
      next(err)
    }
  })

  return router
}
