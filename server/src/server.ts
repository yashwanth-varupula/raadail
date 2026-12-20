import { createApp } from './app.js'
import { connectDatabase, disconnectDatabase } from './config/db.js'
import { loadEnv } from './config/env.js'
import { createEmailService } from './services/emailService.js'

async function startServer() {
  const env = loadEnv()

  if (env.MONGODB_URI) {
    try {
      await connectDatabase(env.MONGODB_URI)
      console.log('[db] Connected to MongoDB Atlas')
    } catch (error) {
      console.error(
        '[db] Failed to connect to MongoDB Atlas:',
        error instanceof Error ? error.message : error,
      )
      if (env.NODE_ENV === 'production') {
        process.exit(1)
      }
    }
  } else {
    console.warn(
      '[db] MONGODB_URI not set; enquiry and newsletter endpoints will return 503 until configured.',
    )
  }

  const emailService = createEmailService(env)
  const emailStatus = await emailService.verifyConnection()
  if (emailStatus.senderVerified) {
    console.log(`[email] ${emailStatus.message}`)
  } else {
    console.warn(`[email] ${emailStatus.message}`)
  }

  const app = createApp(env, { emailService })

  const server = app.listen(env.PORT, () => {
    console.log(
      `[server] RAADAIL API listening on http://localhost:${env.PORT} (${env.NODE_ENV})`,
    )
  })

  async function shutdown(signal: string) {
    console.log(`[server] Received ${signal}, closing gracefully...`)
    server.close(async () => {
      await disconnectDatabase()
      process.exit(0)
    })
  }

  process.on('SIGINT', () => void shutdown('SIGINT'))
  process.on('SIGTERM', () => void shutdown('SIGTERM'))
}

void startServer()
