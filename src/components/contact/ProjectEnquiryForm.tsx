import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import {
  BUDGET_OPTIONS,
  PREFERRED_CONTACT_METHODS,
  SERVICE_OPTIONS,
} from '../../data/contact'
import { COMPANY_INFO } from '../../data/site'
import {
  buildEnquiryMailtoHref,
  EnquirySubmissionError,
  isDemoFallbackEnabled,
  submitProjectEnquiry,
} from '../../services/enquiryService'
import type {
  BudgetOption,
  EnquirySubmissionResult,
  PreferredContactMethod,
  ProjectEnquiryPayload,
  ServiceOption,
} from '../../types/contact'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

type FormFieldErrors = Partial<
  Record<'fullName' | 'email' | 'phone' | 'service' | 'description', string>
>

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_DESCRIPTION_LENGTH = 20

const INITIAL_FORM_STATE: ProjectEnquiryPayload = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  description: '',
  companyName: '',
  budget: '',
  preferredContactMethod: 'Email',
  honeypot: '',
}

function validateEnquiry(values: ProjectEnquiryPayload): FormFieldErrors {
  const errors: FormFieldErrors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  }

  const trimmedEmail = values.email.trim()
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).'
  }

  const trimmedPhone = values.phone.trim()
  const digitCount = trimmedPhone.replace(/\D/g, '').length
  const hasInvalidChars = /[^0-9+\-()\s.]/.test(trimmedPhone)
  if (!trimmedPhone) {
    errors.phone = 'Please enter your phone number.'
  } else if (hasInvalidChars || digitCount < 7 || digitCount > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).'
  }

  if (!values.service) {
    errors.service = 'Please select the service you are interested in.'
  }

  const trimmedDescription = values.description.trim()
  if (!trimmedDescription) {
    errors.description = 'Please describe your project requirements.'
  } else if (trimmedDescription.length < MIN_DESCRIPTION_LENGTH) {
    errors.description = `Please provide at least ${MIN_DESCRIPTION_LENGTH} characters describing your project.`
  }

  return errors
}

/**
 * Accessible enterprise project enquiry form with client validation, loading state,
 * duplicate-submission prevention, and honest demo-mode email fallback.
 */
export function ProjectEnquiryForm() {
  const [formValues, setFormValues] =
    useState<ProjectEnquiryPayload>(INITIAL_FORM_STATE)
  const [errors, setErrors] = useState<FormFieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null)

  function updateField<K extends keyof ProjectEnquiryPayload>(
    key: K,
    value: ProjectEnquiryPayload[K],
  ) {
    setFormValues((prev) => ({ ...prev, [key]: value }))
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
    if (submitError) {
      setSubmitError(null)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) {
      return
    }

    const validationErrors = validateEnquiry(formValues)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setResult(null)
      return
    }

    setErrors({})
    setSubmitError(null)
    setIsSubmitting(true)

    try {
      const submissionResult = await submitProjectEnquiry(formValues)
      setResult(submissionResult)
    } catch (error) {
      if (error instanceof EnquirySubmissionError && error.fieldErrors) {
        const mapped: FormFieldErrors = {}
        const allowedKeys: Array<keyof FormFieldErrors> = [
          'fullName',
          'email',
          'phone',
          'service',
          'description',
        ]
        for (const key of allowedKeys) {
          if (error.fieldErrors[key]) {
            mapped[key] = error.fieldErrors[key]
          }
        }
        if (Object.keys(mapped).length > 0) {
          setErrors(mapped)
        }
      }
      setSubmitError(
        error instanceof Error
          ? error.message
          : `Unable to process enquiry right now. Please email ${COMPANY_INFO.email} directly.`,
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleResetForm() {
    setFormValues(INITIAL_FORM_STATE)
    setErrors({})
    setSubmitError(null)
    setResult(null)
  }

  const descriptionLength = formValues.description.trim().length
  const demoFallback = isDemoFallbackEnabled()

  return (
    <section
      id="project-enquiry-form"
      className="scroll-mt-24 border-b border-[#D5E6E1] bg-gradient-to-b from-[#F4FAF8] to-[#EBF9F6] py-16 sm:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Context Column */}
          <AnimatedReveal className="space-y-6 lg:col-span-5">
            <SectionHeader
              eyebrow="Project Enquiry Form"
              title="Tell us about what you are planning to build"
              description="Share a quick overview of your software idea, workflow challenge, or modernization goal. Clear context helps us prepare a focused first conversation."
            />

            <div className="rounded-2xl border border-[#9FE8DC] bg-gradient-to-br from-[#DDF8F2] via-[#EBF9F6] to-white p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep-teal"
                  aria-hidden="true"
                />
                <div className="space-y-2 text-sm leading-relaxed text-slate-600">
                  <div className="font-display font-bold text-brand-deep-teal">
                    {demoFallback
                      ? 'Demo Submission Notice'
                      : 'Direct Engineering Review'}
                  </div>
                  <p>
                    {demoFallback ? (
                      <>
                        This environment is explicitly configured in demo mode.
                        Validating and submitting the form prepares a pre-filled
                        email option to{' '}
                      </>
                    ) : (
                      <>
                        Enquiries submitted here are validated securely and
                        routed to our engineering team. You can also write
                        directly to{' '}
                      </>
                    )}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-semibold text-brand-deep-teal underline decoration-brand-turquoise underline-offset-2 hover:text-brand-emerald"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    {demoFallback
                      ? ' so you can send your enquiry directly.'
                      : ' anytime.'}
                  </p>
                </div>
              </div>
            </div>
          </AnimatedReveal>

          {/* Right Form Column */}
          <AnimatedReveal delay={0.08} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[0_14px_38px_-14px_rgba(2,53,60,0.12)]">
              <div
                aria-hidden="true"
                className="h-1.5 w-full bg-gradient-to-r from-[#02353C] via-[#2EAF7D] to-[#3FD0C9]"
              />
              <div className="p-5 sm:p-8 lg:p-9">
              {result ? (
                <div role="status" className="space-y-6">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-brand-turquoise/45 bg-[#EDF8F3] p-5">
                    {result.status === 'submitted' ? (
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-brand-emerald"
                        aria-hidden="true"
                      />
                    ) : (
                      <Info
                        className="mt-0.5 h-6 w-6 shrink-0 text-brand-deep-teal"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-2">
                      <Badge tone={result.status === 'submitted' ? 'emerald' : 'mint'}>
                        {result.status === 'submitted'
                          ? 'Enquiry Submitted'
                          : 'Demo Mode • Validation Passed'}
                      </Badge>
                      <h3 className="text-xl font-bold text-brand-deep-teal">
                        {result.status === 'submitted'
                          ? 'Thank you for contacting RAADAIL'
                          : 'Your enquiry is ready to email'}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-700">
                        {result.message}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border-subtle bg-surface-subtle p-5 text-sm">
                    <div className="font-display text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      Prepared Enquiry Summary
                    </div>
                    <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-slate-500">Full Name</dt>
                        <dd className="font-semibold text-brand-deep-teal">
                          {formValues.fullName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Email</dt>
                        <dd className="font-semibold text-brand-deep-teal">
                          {formValues.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Service</dt>
                        <dd className="font-semibold text-brand-deep-teal">
                          {formValues.service}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Budget</dt>
                        <dd className="font-semibold text-brand-deep-teal">
                          {formValues.budget || 'Not specified'}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={result.mailtoHref}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#08DF9C] px-6 py-3 text-sm font-semibold text-[#050B09] shadow-sm transition-colors hover:bg-[#35F0B5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08DF9C] focus-visible:ring-offset-2"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send via Email ({COMPANY_INFO.email})</span>
                    </a>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleResetForm}
                    >
                      Edit or Start New Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot field for spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="enquiry-website">Website</label>
                    <input
                      id="enquiry-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formValues.honeypot ?? ''}
                      onChange={(e) => updateField('honeypot', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="enquiry-full-name"
                        className="block text-xs font-semibold tracking-wide text-brand-deep-teal uppercase"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-full-name"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={formValues.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? 'enquiry-full-name-error' : undefined
                        }
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-deep-teal focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                      />
                      {errors.fullName ? (
                        <p
                          id="enquiry-full-name-error"
                          role="alert"
                          className="flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      ) : null}
                    </div>

                    {/* Email Address */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold tracking-wide text-brand-deep-teal uppercase"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={formValues.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'enquiry-email-error' : undefined
                        }
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-deep-teal focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                      />
                      {errors.email ? (
                        <p
                          id="enquiry-email-error"
                          role="alert"
                          className="flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      ) : null}
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold tracking-wide text-brand-deep-teal uppercase"
                      >
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        required
                        inputMode="tel"
                        autoComplete="tel"
                        value={formValues.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'enquiry-phone-error' : undefined
                        }
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-deep-teal focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                      />
                      {errors.phone ? (
                        <p
                          id="enquiry-phone-error"
                          role="alert"
                          className="flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      ) : null}
                    </div>

                    {/* Company Name (Optional) */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="enquiry-company"
                        className="block text-xs font-semibold tracking-wide text-brand-deep-teal uppercase"
                      >
                        Company Name{' '}
                        <span className="font-normal text-slate-400 normal-case">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="enquiry-company"
                        name="companyName"
                        type="text"
                        autoComplete="organization"
                        value={formValues.companyName ?? ''}
                        onChange={(e) => updateField('companyName', e.target.value)}
                        placeholder="Your organization"
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-deep-teal focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                      />
                    </div>

                    {/* Service Interested In */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="enquiry-service"
                        className="block text-xs font-semibold tracking-wide text-brand-deep-teal uppercase"
                      >
                        Service Interested In <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="enquiry-service"
                        name="service"
                        required
                        value={formValues.service}
                        onChange={(e) =>
                          updateField('service', e.target.value as ServiceOption | '')
                        }
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={
                          errors.service ? 'enquiry-service-error' : undefined
                        }
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-deep-teal focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                      {errors.service ? (
                        <p
                          id="enquiry-service-error"
                          role="alert"
                          className="flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      ) : null}
                    </div>

                    {/* Estimated Budget (Optional) */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="enquiry-budget"
                        className="block text-xs font-semibold tracking-wide text-brand-deep-teal uppercase"
                      >
                        Estimated Budget{' '}
                        <span className="font-normal text-slate-400 normal-case">
                          (Optional)
                        </span>
                      </label>
                      <select
                        id="enquiry-budget"
                        name="budget"
                        value={formValues.budget ?? ''}
                        onChange={(e) =>
                          updateField('budget', e.target.value as BudgetOption | '')
                        }
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-deep-teal focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                      >
                        <option value="">Select budget range</option>
                        {BUDGET_OPTIONS.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Preferred Contact Method (Optional) */}
                  <div className="space-y-2">
                    <label
                      htmlFor="enquiry-contact-method"
                      className="block text-xs font-semibold tracking-wide text-brand-deep-teal uppercase"
                    >
                      Preferred Contact Method{' '}
                      <span className="font-normal text-slate-400 normal-case">
                        (Optional)
                      </span>
                    </label>
                    <select
                      id="enquiry-contact-method"
                      name="preferredContactMethod"
                      value={formValues.preferredContactMethod ?? ''}
                      onChange={(e) =>
                        updateField(
                          'preferredContactMethod',
                          e.target.value as PreferredContactMethod | '',
                        )
                      }
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-deep-teal focus:outline-none focus:ring-2 focus:ring-brand-turquoise sm:max-w-xs"
                    >
                      {PREFERRED_CONTACT_METHODS.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project Description */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="enquiry-description"
                        className="block text-xs font-semibold tracking-wide text-brand-deep-teal uppercase"
                      >
                        Project Description <span className="text-red-600">*</span>
                      </label>
                      <span className="text-[11px] text-slate-500">
                        {descriptionLength}/{MIN_DESCRIPTION_LENGTH} min characters
                      </span>
                    </div>
                    <textarea
                      id="enquiry-description"
                      name="description"
                      required
                      rows={5}
                      value={formValues.description}
                      onChange={(e) => updateField('description', e.target.value)}
                      placeholder="Describe your goals, key workflows, target users, and expected timeline..."
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description ? 'enquiry-description-error' : undefined
                      }
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-deep-teal focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                    />
                    {errors.description ? (
                      <p
                        id="enquiry-description-error"
                        role="alert"
                        className="flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.description}</span>
                      </p>
                    ) : null}
                  </div>

                  {submitError ? (
                    <div
                      role="alert"
                      className="flex flex-col gap-2 rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-800"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{submitError}</span>
                      </div>
                      <a
                        href={buildEnquiryMailtoHref(formValues)}
                        className="ml-6 inline-flex w-fit items-center gap-1.5 font-semibold text-red-900 underline underline-offset-2 hover:text-red-700"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via Email ({COMPANY_INFO.email})</span>
                      </a>
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <Button
                      type="submit"
                      variant="green"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>
                            {demoFallback
                              ? 'Validating Enquiry...'
                              : 'Submitting Enquiry...'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {demoFallback
                              ? 'Prepare Enquiry'
                              : 'Submit Enquiry'}
                          </span>
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-slate-500">
                      Fields marked <span className="text-red-600">*</span> are required.
                    </p>
                  </div>
                </form>
              )}
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
