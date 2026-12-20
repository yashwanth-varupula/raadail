import { Router } from 'express'
import type { EmailService } from '../services/emailService.js'

export function createHealthRouter(
  isDbReady: () => boolean,
  emailService?: EmailService,
) {
  const router = Router()

  router.get('/', async (req, res) => {
    const databaseConnected = isDbReady()
    const verifyLiveEmail =
      req.query.verifyEmail === 'true' || req.query.verifySmtp === 'true'
    const emailStatus = emailService
      ? verifyLiveEmail
        ? await emailService.verifyConnection()
        : emailService.getVerificationStatus()
      : undefined

    res.status(200).json({
      status: databaseConnected ? 'ok' : 'degraded',
      service: 'RAADAIL API',
      database: databaseConnected ? 'connected' : 'disconnected',
      email: emailStatus
        ? {
            enabled: emailStatus.enabled,
            configured: emailStatus.configured,
            senderVerified: emailStatus.senderVerified,
            deliveryTested: emailStatus.deliveryTested,
            verified: emailStatus.verified,
            provider: emailStatus.providerHost,
            errorCode: emailStatus.errorCode,
          }
        : undefined,
      timestamp: new Date().toISOString(),
    })
  })

  return router
}
