import mongoose, { Schema, type InferSchemaType } from 'mongoose'

export const NEWSLETTER_STATUSES = ['subscribed', 'unsubscribed'] as const

const newsletterSubscriberSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    status: {
      type: String,
      enum: NEWSLETTER_STATUSES,
      default: 'subscribed',
      required: true,
    },
    marketingConsent: {
      type: Boolean,
      default: true,
      required: true,
    },
    confirmationEmailSent: { type: Boolean, default: false },
    unsubscribeToken: {
      type: String,
      trim: true,
      select: false,
    },
    unsubscribeTokenHash: {
      type: String,
      trim: true,
      unique: true,
      sparse: true,
      select: false,
    },
    consentUpdatedAt: { type: Date, default: Date.now },
    unsubscribedAt: { type: Date },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
    versionKey: false,
  },
)

newsletterSubscriberSchema.index({ status: 1, marketingConsent: 1 })

export type NewsletterSubscriberDocument = InferSchemaType<
  typeof newsletterSubscriberSchema
>

export const NewsletterSubscriber =
  mongoose.models.NewsletterSubscriber ||
  mongoose.model('NewsletterSubscriber', newsletterSubscriberSchema)
