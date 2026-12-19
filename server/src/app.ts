import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { isDatabaseConnected } from './config/db.js'
import type { AppEnv } from './config/env.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import {
  createEnquiryRateLimiter,
  createNewsletterRateLimiter,
} from './middleware/rateLimiters.js'
import {
  createEnquiryRouter,
  createMongooseEnquiryStore,
  type EnquiryStore,
} from './routes/enquiryRoutes.js'
import { createHealthRouter } from './routes/healthRoutes.js'
import {
  createMongooseNewsletterStore,
  createNewsletterRouter,
  type NewsletterStore,
} from './routes/newsletterRoutes.js'
import {
  createEmailService,
  type EmailService,
} from './services/emailService.js'

export interface AppDependencies {
  enquiryStore?: EnquiryStore
  newsletterStore?: NewsletterStore
  emailService?: EmailService
  isDbReady?: () => boolean
  enableRateLimiting?: boolean
}

export function createApp(env: AppEnv, deps: AppDependencies = {}) {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', 1)

  app.use(helmet())

  app.use(
    cors({
      origin(origin, callback) {
        // Allow same-origin server-to-server or curl/Postman checks without Origin header,
        // and strictly allow only configured browser origins when Origin is present.
        if (!origin || env.allowedCorsOrigins.includes(origin)) {
          callback(null, true)
          return
        }
        callback(new Error('CORS_ORIGIN_BLOCKED'))
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept'],
    }),
  )

  app.use(express.json({ limit: '32kb' }))

  const isDbReady = deps.isDbReady ?? isDatabaseConnected
  const emailService = deps.emailService ?? createEmailService(env)
  const enquiryStore = deps.enquiryStore ?? createMongooseEnquiryStore()
  const newsletterStore =
    deps.newsletterStore ?? createMongooseNewsletterStore()

  app.get('/', (_req, res) => {
    res.status(200).json({
      service: 'RAADAIL API',
      status: 'running',
      health: '/api/health',
    })
  })

  app.use('/api/health', createHealthRouter(isDbReady, emailService))

  if (deps.enableRateLimiting !== false) {
    app.use('/api/enquiries', createEnquiryRateLimiter(env))
    app.use('/api/newsletter', createNewsletterRateLimiter(env))
  }

  app.use(
    '/api/enquiries',
    createEnquiryRouter({ env, store: enquiryStore, emailService, isDbReady }),
  )
  app.use(
    '/api/newsletter',
    createNewsletterRouter({
      store: newsletterStore,
      emailService,
      isDbReady,
      publicSiteUrl: env.publicSiteUrl,
    }),
  )

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
