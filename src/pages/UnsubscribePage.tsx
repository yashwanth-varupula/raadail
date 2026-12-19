import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Mail,
  MailCheck,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageShell } from '../components/layout/PageShell'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Container } from '../components/ui/Container'
import { COMPANY_INFO } from '../data/site'
import { usePageMetadata } from '../hooks/usePageMetadata'
import {
  requestEmailUnsubscribe,
  unsubscribeByToken,
  type UnsubscribeResult,
} from '../services/newsletterService'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Public newsletter unsubscribe page supporting both one-click tokenized email links
 * and direct non-enumerating email opt-out requests from the website footer.
 */
export function UnsubscribePage() {
  const [searchParams] = useSearchParams()
  const rawToken = searchParams.get('token')?.trim() ?? ''
  const hasTokenParam = rawToken.length > 0

  usePageMetadata(
    'Unsubscribe | RAADAIL – IT Services & Business Solutions',
    'Manage your RAADAIL newsletter email preferences or opt out cleanly from future marketing communications.',
  )

  const [resolvedTokenState, setResolvedTokenState] = useState<
    | { token: string; status: 'success'; result: UnsubscribeResult }
    | { token: string; status: 'error'; message: string }
    | null
  >(null)

  const [email, setEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [emailSubmitting, setEmailSubmitting] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  const [emailResult, setEmailResult] = useState<UnsubscribeResult | null>(null)

  useEffect(() => {
    if (!rawToken) {
      return
    }

    let cancelled = false

    unsubscribeByToken(rawToken)
      .then((res) => {
        if (!cancelled) {
          setResolvedTokenState({
            token: rawToken,
            status: 'success',
            result: res,
          })
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setResolvedTokenState({
            token: rawToken,
            status: 'error',
            message:
              err instanceof Error
                ? err.message
                : 'This unsubscribe token is invalid or unrecognized.',
          })
        }
      })

    return () => {
      cancelled = true
    }
  }, [rawToken])

  const tokenState = !hasTokenParam
    ? { status: 'idle' as const }
    : resolvedTokenState && resolvedTokenState.token === rawToken
      ? resolvedTokenState
      : { status: 'loading' as const }

  async function handleEmailOptOut(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (emailSubmitting) {
      return
    }

    const trimmed = email.trim()
    if (!trimmed) {
      setEmailError('Please enter the email address you wish to unsubscribe.')
      setEmailResult(null)
      return
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setEmailError(
        'Please enter a valid email address (for example, name@company.com).',
      )
      setEmailResult(null)
      return
    }

    setEmailError(null)
    setEmailResult(null)
    setEmailSubmitting(true)

    try {
      const response = await requestEmailUnsubscribe(trimmed, honeypot)
      setEmailResult(response)
      setEmail('')
    } catch (err) {
      setEmailError(
        err instanceof Error
          ? err.message
          : 'Unable to process your opt-out request right now.',
      )
    } finally {
      setEmailSubmitting(false)
    }
  }

  return (
    <PageShell>
      <section className="relative overflow-hidden border-b border-[#0F525C] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] py-14 text-white sm:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_18%,rgba(63,208,201,0.28),transparent_48%)]"
        />
        <Container className="relative space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-4"
          >
            <Badge tone="dark">Email Preferences • Newsletter Opt-Out</Badge>
            <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-5xl">
              Unsubscribe from Newsletter Updates
            </h1>
            <p className="text-base leading-relaxed text-[#D8F3EE] sm:text-lg">
              Manage your RAADAIL newsletter communications cleanly. Your email
              record is marked as unsubscribed so it will not be added back to
              marketing campaigns without your renewed explicit consent.
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="bg-[#F5F8F6] py-14 sm:py-20">
        <Container className="max-w-2xl space-y-8">
          {hasTokenParam ? (
            <Card className="p-5 sm:p-8 lg:p-9">
              {tokenState.status === 'loading' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center gap-4 py-6 text-center"
                >
                  <Loader2
                    className="h-8 w-8 animate-spin text-brand-emerald"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold text-brand-deep-teal">
                      Verifying unsubscribe request...
                    </h2>
                    <p className="text-sm text-slate-600">
                      Updating your communication preference securely.
                    </p>
                  </div>
                </div>
              ) : null}

              {tokenState.status === 'success' ? (
                <div role="status" className="space-y-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-mint/85 text-brand-emerald">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-extrabold text-brand-deep-teal">
                      {tokenState.result.alreadyUnsubscribed
                        ? 'Already Unsubscribed'
                        : 'You Have Been Unsubscribed'}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                      {tokenState.result.message}
                    </p>
                  </div>
                  <div className="rounded-xl border border-brand-turquoise/35 bg-brand-mint/25 p-4 text-xs leading-relaxed text-brand-deep-teal">
                    For your privacy protection, subscriber details are never
                    displayed on this page or embedded in unsubscribe URLs. To
                    request full record deletion, contact{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-semibold underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button to="/" variant="primary">
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Return Home
                    </Button>
                    <Button to="/privacy-policy" variant="outline">
                      Privacy Policy
                    </Button>
                  </div>
                </div>
              ) : null}

              {tokenState.status === 'error' ? (
                <div role="alert" className="space-y-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-700">
                    <AlertCircle className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-extrabold text-brand-deep-teal">
                      Invalid or Unrecognized Unsubscribe Link
                    </h2>
                    <p className="text-sm leading-relaxed text-red-700 sm:text-base">
                      {tokenState.message}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    You can still opt out directly by submitting your email
                    address in the form below.
                  </p>
                </div>
              ) : null}
            </Card>
          ) : null}

          {!hasTokenParam || tokenState.status === 'error' ? (
            <Card className="space-y-6 p-5 sm:p-8 lg:p-9">
              <div className="flex flex-col items-start gap-4 sm:flex-row">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-mint/80 text-brand-deep-teal">
                  <MailCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-bold text-brand-deep-teal sm:text-2xl">
                    Opt Out Using Your Email Address
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Enter the email address receiving RAADAIL updates. Your
                    opt-out preference will be saved immediately without
                    requiring you to sign in.
                  </p>
                </div>
              </div>

              <form onSubmit={handleEmailOptOut} noValidate className="space-y-4">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="unsubscribe-website">Website</label>
                  <input
                    id="unsubscribe-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="unsubscribe-email"
                    className="block text-xs font-semibold tracking-wide text-brand-deep-teal uppercase"
                  >
                    Subscriber Email Address
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                      <Mail
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <input
                        id="unsubscribe-email"
                        name="email"
                        type="email"
                        disabled={emailSubmitting}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (emailError) {
                            setEmailError(null)
                          }
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(emailError)}
                        className="w-full rounded-md border border-slate-300 bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-deep-teal focus:outline-none focus:ring-2 focus:ring-brand-turquoise disabled:opacity-60"
                      />
                    </div>
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={emailSubmitting}
                      className="shrink-0"
                    >
                      {emailSubmitting ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <span>Unsubscribe Email</span>
                      )}
                    </Button>
                  </div>
                </div>

                {emailError ? (
                  <p
                    role="alert"
                    className="flex items-start gap-2 text-xs font-medium text-red-700"
                  >
                    <AlertCircle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{emailError}</span>
                  </p>
                ) : null}

                {emailResult ? (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-brand-emerald/35 bg-brand-mint/30 p-4 text-sm leading-relaxed text-brand-deep-teal"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                      aria-hidden="true"
                    />
                    <span>{emailResult.message}</span>
                  </div>
                ) : null}
              </form>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-brand-emerald"
                    aria-hidden="true"
                  />
                  Need assistance? Email{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-brand-emerald hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </span>
                <div className="flex gap-3 font-medium">
                  <Link
                    to="/privacy-policy"
                    className="text-brand-deep-teal hover:text-brand-emerald hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    to="/terms"
                    className="text-brand-deep-teal hover:text-brand-emerald hover:underline"
                  >
                    Terms &amp; Conditions
                  </Link>
                </div>
              </div>
            </Card>
          ) : null}
        </Container>
      </section>
    </PageShell>
  )
}
