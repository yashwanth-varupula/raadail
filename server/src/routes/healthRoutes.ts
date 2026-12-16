import { Router } from 'express'
import type { EmailService } from '../services/emailService.js'

export function createHealthRouter(
  isDbReady: () => boolean,
  emailService?: EmailService,
) {
  const router = Router()

  router.get('/', async (req, res) => {
    const databaseConnected = isDbReady()
    const verifyLiveSmtp = req.query.verifySmtp === 'true'
    const emailStatus = emailService
      ? verifyLiveSmtp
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
            verified: emailStatus.verified,
            providerHost: emailStatus.providerHost,
            fromEmail: emailStatus.fromEmail,
            errorCode: emailStatus.errorCode,
            message: emailStatus.message,
          }
        : undefined,
      timestamp: new Date().toISOString(),
    })
  })

  return router
}
