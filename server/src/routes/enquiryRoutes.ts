import { Router } from 'express'
import type { AppEnv } from '../config/env.js'
import { Enquiry } from '../models/Enquiry.js'
import type {
  EmailService,
  EnquiryEmailResult,
} from '../services/emailService.js'
import {
  buildSubmissionHash,
  enquiryPayloadSchema,
  type ValidatedEnquiryInput,
} from '../validators/enquiryValidator.js'

export interface StoredEnquiryRecord {
  id: string
  createdAt: Date
}

export interface EnquiryStore {
  findRecentDuplicate(
    submissionHash: string,
    sinceDate: Date,
  ): Promise<StoredEnquiryRecord | null>
  create(
    data: ValidatedEnquiryInput & {
      submissionHash: string
      status: 'new'
    },
  ): Promise<StoredEnquiryRecord>
  updateEmailDelivery(
    id: string,
    delivery: EnquiryEmailResult,
  ): Promise<void>
}

export function createMongooseEnquiryStore(): EnquiryStore {
  return {
    async findRecentDuplicate(submissionHash, sinceDate) {
      const existing = await Enquiry.findOne({
        submissionHash,
        createdAt: { $gte: sinceDate },
      })
        .select('_id createdAt')
        .lean<{ _id: { toString(): string }; createdAt: Date }>()

      if (!existing) return null
      return { id: existing._id.toString(), createdAt: existing.createdAt }
    },

    async create(data) {
      const doc = await Enquiry.create({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        companyName: data.companyName,
        service: data.service,
        budget: data.budget,
        preferredContactMethod: data.preferredContactMethod,
        description: data.description,
        status: data.status,
        submissionHash: data.submissionHash,
      })

      return {
        id: doc._id.toString(),
        createdAt: doc.createdAt ?? new Date(),
      }
    },

    async updateEmailDelivery(id, delivery) {
      await Enquiry.updateOne(
        { _id: id },
        {
          $set: {
            emailDelivery: {
              customerAckSent: delivery.customerAckSent,
              teamAlertSent: delivery.teamAlertSent,
              reason: delivery.reason,
            },
          },
        },
      )
    },
  }
}

export function createEnquiryRouter(deps: {
  env: AppEnv
  store: EnquiryStore
  emailService: EmailService
  isDbReady: () => boolean
}) {
  const router = Router()

  router.post('/', async (req, res, next) => {
    try {
      const body = req.body ?? {}

      // Bot / honeypot trap rejection before touching database or email provider
      const honeypotValue =
        typeof body.honeypot === 'string'
          ? body.honeypot.trim()
          : typeof body.website === 'string'
            ? body.website.trim()
            : ''
      if (honeypotValue.length > 0) {
        res.status(400).json({
          success: false,
          error: 'SPAM_REJECTED',
          message: 'Automated spam submission rejected.',
        })
        return
      }

      const parsed = enquiryPayloadSchema.safeParse(body)
      if (!parsed.success) {
        const fieldErrors: Record<string, string> = {}
        for (const issue of parsed.error.issues) {
          const field = String(issue.path[0] ?? 'form')
          if (!fieldErrors[field]) {
            fieldErrors[field] = issue.message
          }
        }
        res.status(400).json({
          success: false,
          error: 'VALIDATION_ERROR',
          message: 'Please check the highlighted form fields and try again.',
          fieldErrors,
        })
        return
      }

      if (!deps.isDbReady()) {
        res.status(503).json({
          success: false,
          error: 'DATABASE_UNAVAILABLE',
          message:
            'Our enquiry database is temporarily unavailable. Please email contact@raadail.com directly.',
        })
        return
      }

      const data = parsed.data
      const submissionHash = buildSubmissionHash({
        email: data.email,
        service: data.service,
        description: data.description,
      })

      const duplicateWindowStart = new Date(
        Date.now() - deps.env.DUPLICATE_WINDOW_MINUTES * 60 * 1000,
      )

      const duplicate = await deps.store.findRecentDuplicate(
        submissionHash,
        duplicateWindowStart,
      )
      if (duplicate) {
        res.status(409).json({
          success: false,
          error: 'DUPLICATE_ENQUIRY',
          message:
            'This project enquiry was already received recently. Our team will follow up with you shortly.',
        })
        return
      }

      const created = await deps.store.create({
        ...data,
        submissionHash,
        status: 'new',
      })

      const emailResult = await deps.emailService.sendEnquiryEmails({
        id: created.id,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        companyName: data.companyName,
        service: data.service,
        budget: data.budget,
        preferredContactMethod: data.preferredContactMethod,
        description: data.description,
        submittedAt: created.createdAt,
      })

      await deps.store
        .updateEmailDelivery(created.id, emailResult)
        .catch((err) => {
          console.error(
            '[enquiry emailDelivery update warning]',
            err instanceof Error ? err.message : err,
          )
        })

      const bothSent = emailResult.customerAckSent && emailResult.teamAlertSent
      const responseMessage = bothSent
        ? 'Your enquiry has been saved and a confirmation email has been sent.'
        : 'Your enquiry has been saved securely in our system. Automated confirmation emails could not be sent right now—our team will still follow up via contact@raadail.com.'

      res.status(201).json({
        success: true,
        enquiryId: created.id,
        message: responseMessage,
        emailDelivery: {
          customerAckSent: emailResult.customerAckSent,
          teamAlertSent: emailResult.teamAlertSent,
        },
      })
    } catch (err) {
      next(err)
    }
  })

  return router
}
