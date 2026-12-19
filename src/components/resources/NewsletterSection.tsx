import { AlertCircle, CheckCircle2, Loader2, Mail } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  isNewsletterDemoMode,
  NewsletterApiError,
  subscribeToNewsletter,
  type NewsletterSubscribeResult,
} from '../../services/newsletterService'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

interface NewsletterSectionProps {
  onSubscribe?: (email: string) => Promise<void> | void
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Newsletter signup UI with client-side validation, loading state, duplicate & re-consent prevention,
 * and confirmed backend subscription handling.
 */
export function NewsletterSection({ onSubscribe }: NewsletterSectionProps) {
  const [email, setEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [needsConsentReconfirm, setNeedsConsentReconfirm] = useState(false)
  const [reconfirmConsent, setReconfirmConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [result, setResult] = useState<NewsletterSubscribeResult | null>(null)

  const demoMode = isNewsletterDemoMode()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) {
      return
    }

    const trimmed = email.trim()

    if (!trimmed) {
      setErrorMessage('Please enter an email address.')
      setResult(null)
      return
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setErrorMessage(
        'Please enter a valid email address (for example, name@company.com).',
      )
      setResult(null)
      return
    }

    if (needsConsentReconfirm && !reconfirmConsent) {
      setErrorMessage(
        'Please confirm your renewed consent above before re-subscribing an unsubscribed email address.',
      )
      setResult(null)
      return
    }

    setErrorMessage(null)
    setResult(null)
    setIsSubmitting(true)

    try {
      if (onSubscribe) {
        await onSubscribe(trimmed)
        setResult({
          status: demoMode ? 'demo' : 'subscribed',
          email: trimmed,
          confirmationEmailSent: false,
          message: `Subscribed ${trimmed} to RAADAIL technology & business guides.`,
        })
      } else {
        const response = await subscribeToNewsletter(
          trimmed,
          honeypot,
          needsConsentReconfirm ? reconfirmConsent : false,
        )
        setResult(response)
      }
      setEmail('')
      setNeedsConsentReconfirm(false)
      setReconfirmConsent(false)
    } catch (error) {
      if (
        error instanceof NewsletterApiError &&
        error.requiresConsentConfirmation
      ) {
        setNeedsConsentReconfirm(true)
        setReconfirmConsent(false)
      }
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to subscribe right now. Please try again shortly.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="bg-gradient-to-b from-[#F4FAF8] to-[#E7F9F4] py-16 sm:py-20">
      <Container>
        <AnimatedReveal className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#9FE8DC] bg-gradient-to-br from-[#DDF8F2] via-[#EFFBF8] to-white shadow-[0_14px_38px_-14px_rgba(2,53,60,0.14)]">
          <div
            aria-hidden="true"
            className="h-1.5 w-full bg-gradient-to-r from-[#02353C] via-[#2EAF7D] to-[#3FD0C9]"
          />
          <div className="p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-3 lg:col-span-6">
              <Badge tone="emerald">Business &amp; Tech Updates</Badge>
              <h2 className="text-2xl font-extrabold tracking-tight text-brand-deep-teal sm:text-3xl">
                Stay Informed on New Guides &amp; Insights
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Receive occasional business technology guides, architecture
                checklists, and practical digital perspectives as our library
                grows.
              </p>
            </div>

            <div className="lg:col-span-6">
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="newsletter-website">Website</label>
                  <input
                    id="newsletter-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <label
                  htmlFor="newsletter-email"
                  className="block text-xs font-semibold tracking-wide text-brand-deep-teal uppercase"
                >
                  Work or Personal Email
                </label>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      disabled={isSubmitting}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (needsConsentReconfirm) {
                          setNeedsConsentReconfirm(false)
                          setReconfirmConsent(false)
                        }
                        if (errorMessage) {
                          setErrorMessage(null)
                        }
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errorMessage)}
                      aria-describedby={
                        errorMessage
                          ? 'newsletter-error'
                          : result
                            ? 'newsletter-status'
                            : undefined
                      }
                      className="w-full rounded-md border border-slate-300 bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-deep-teal focus:outline-none focus:ring-2 focus:ring-brand-turquoise disabled:opacity-60"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="green"
                    disabled={isSubmitting}
                    className="shrink-0"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Subscribing...</span>
                      </>
                    ) : (
                      <span>Subscribe</span>
                    )}
                  </Button>
                </div>

                {needsConsentReconfirm ? (
                  <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-brand-emerald/40 bg-white p-3 text-xs leading-relaxed text-brand-deep-teal">
                    <input
                      type="checkbox"
                      checked={reconfirmConsent}
                      onChange={(e) => {
                        setReconfirmConsent(e.target.checked)
                        if (errorMessage) {
                          setErrorMessage(null)
                        }
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-emerald focus:ring-brand-turquoise"
                    />
                    <span>
                      I previously unsubscribed and explicitly confirm my new
                      consent to receive RAADAIL newsletter emails again.
                    </span>
                  </label>
                ) : null}

                {errorMessage ? (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="flex items-start gap-2 text-xs font-medium text-red-700"
                  >
                    <AlertCircle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errorMessage}</span>
                  </p>
                ) : null}

                {result ? (
                  <div
                    id="newsletter-status"
                    role="status"
                    className="flex items-start gap-2 rounded-lg border border-brand-emerald/35 bg-white/90 p-3 text-xs leading-relaxed text-brand-deep-teal"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                      aria-hidden="true"
                    />
                    <span>{result.message}</span>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-500">
                    {demoMode ? (
                      'Demo mode active: validates email format locally without sending to a live server.'
                    ) : (
                      <>
                        Subscribe for occasional updates. See our{' '}
                        <Link
                          to="/privacy-policy"
                          className="font-medium text-brand-emerald underline-offset-2 hover:underline"
                        >
                          Privacy Policy
                        </Link>{' '}
                        or{' '}
                        <Link
                          to="/unsubscribe"
                          className="font-medium text-brand-emerald underline-offset-2 hover:underline"
                        >
                          unsubscribe anytime
                        </Link>
                        .
                      </>
                    )}
                  </p>
                )}
              </form>
            </div>
          </div>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  )
}
