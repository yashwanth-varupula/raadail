import mongoose, { Schema, type InferSchemaType } from 'mongoose'

export const ENQUIRY_STATUSES = [
  'new',
  'reviewed',
  'contacted',
  'archived',
] as const

export const ENQUIRY_SERVICE_OPTIONS = [
  'Software Development',
  'Web Development',
  'Mobile App Development',
  'E-commerce Solutions',
  'Cloud Computing',
  'DevOps & Automation',
  'AI & Business Automation',
  'IT Consulting',
  'UI/UX Design',
  'Other',
] as const

export const ENQUIRY_BUDGET_OPTIONS = [
  'Under ₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  '₹1,00,000–₹5,00,000',
  'Above ₹5,00,000',
  'Not decided',
] as const

export const ENQUIRY_CONTACT_METHODS = ['Email', 'Phone Call', 'Either'] as const

const enquirySchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    companyName: { type: String, trim: true, maxlength: 150 },
    service: {
      type: String,
      required: true,
      enum: ENQUIRY_SERVICE_OPTIONS,
    },
    budget: {
      type: String,
      enum: ENQUIRY_BUDGET_OPTIONS,
    },
    preferredContactMethod: {
      type: String,
      enum: ENQUIRY_CONTACT_METHODS,
      default: 'Email',
    },
    description: { type: String, required: true, trim: true, maxlength: 4000 },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: 'new',
      required: true,
    },
    submissionHash: { type: String, required: true, index: true },
    emailDelivery: {
      customerAckSent: { type: Boolean, default: false },
      teamAlertSent: { type: Boolean, default: false },
      reason: { type: String },
    },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
    versionKey: false,
  },
)

enquirySchema.index({ email: 1, createdAt: -1 })
enquirySchema.index({ submissionHash: 1, createdAt: -1 })

export type EnquiryDocument = InferSchemaType<typeof enquirySchema>

export const Enquiry =
  mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema)
