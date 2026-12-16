import { createHash } from 'node:crypto'
import { z } from 'zod'
import {
  ENQUIRY_BUDGET_OPTIONS,
  ENQUIRY_CONTACT_METHODS,
  ENQUIRY_SERVICE_OPTIONS,
} from '../models/Enquiry.js'

/**
 * Strips non-printable ASCII control characters and collapses excess whitespace.
 */
export function sanitizePlainText(value: string): string {
  let out = ''
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i)
    if (code === 9 || code === 10 || code === 13 || (code >= 32 && code !== 127)) {
      out += value[i]
    }
  }
  return out.trim()
}

export const enquiryPayloadSchema = z.object({
  fullName: z
    .string({ error: 'Full name is required.' })
    .transform(sanitizePlainText)
    .pipe(
      z
        .string()
        .min(2, 'Please enter your full name (at least 2 characters).')
        .max(120, 'Full name cannot exceed 120 characters.'),
    ),
  email: z
    .string({ error: 'Email address is required.' })
    .trim()
    .toLowerCase()
    .email('Please provide a valid email address.')
    .max(254, 'Email address is too long.'),
  phone: z
    .string({ error: 'Phone number is required.' })
    .transform(sanitizePlainText)
    .refine(
      (val) => !/[^0-9+\-()\s.]/.test(val),
      'Phone number contains invalid characters.',
    )
    .refine((val) => {
      const digits = val.replace(/\D/g, '').length
      return digits >= 7 && digits <= 15
    }, 'Please provide a valid phone number (7 to 15 digits).'),
  service: z.enum(ENQUIRY_SERVICE_OPTIONS, {
    error: 'Please select a valid service option.',
  }),
  description: z
    .string({ error: 'Project description is required.' })
    .transform(sanitizePlainText)
    .pipe(
      z
        .string()
        .min(
          20,
          'Please provide at least 20 characters describing your project.',
        )
        .max(4000, 'Project description cannot exceed 4000 characters.'),
    ),
  companyName: z
    .string()
    .optional()
    .transform((v) => {
      if (!v) return undefined
      const cleaned = sanitizePlainText(v)
      return cleaned.length > 0 ? cleaned : undefined
    })
    .refine(
      (v) => !v || v.length <= 150,
      'Company name cannot exceed 150 characters.',
    ),
  budget: z
    .union([z.literal(''), z.enum(ENQUIRY_BUDGET_OPTIONS)])
    .optional()
    .transform((v) => (v ? v : undefined)),
  preferredContactMethod: z
    .union([z.literal(''), z.enum(ENQUIRY_CONTACT_METHODS)])
    .optional()
    .transform((v) => (v ? v : 'Email')),
  honeypot: z.string().optional(),
  website: z.string().optional(),
})

export type ValidatedEnquiryInput = z.infer<typeof enquiryPayloadSchema>

export function buildSubmissionHash(input: {
  email: string
  service: string
  description: string
}): string {
  const normalized = [
    input.email.trim().toLowerCase(),
    input.service.trim(),
    input.description.trim().toLowerCase().replace(/\s+/g, ' '),
  ].join('|')
  return createHash('sha256').update(normalized).digest('hex')
}
