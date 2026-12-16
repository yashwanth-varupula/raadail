import mongoose from 'mongoose'

/**
 * Establishes a Mongoose connection to MongoDB Atlas with bounded timeouts.
 */
export async function connectDatabase(mongoUri?: string): Promise<boolean> {
  if (!mongoUri) {
    return false
  }

  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 20000,
  })
  return true
}

/**
 * Returns true when Mongoose currently has an active ready connection (readyState === 1).
 */
export function isDatabaseConnected(): boolean {
  return mongoose.connection.readyState === 1
}

export async function disconnectDatabase(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect()
  }
}
