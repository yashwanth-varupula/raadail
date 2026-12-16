import { ArrowRight, Globe, Mail, MapPin } from 'lucide-react'
import { COMPANY_INFO } from '../../data/site'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * Location section anchored accurately to Visakhapatnam, Andhra Pradesh, India.
 */
export function LocationSection() {
  return (
    <section className="border-t border-border-subtle bg-[#F5F8F6] py-16 sm:py-20">
      <Container>
        <div className="grid items-center gap-10 rounded-3xl border border-border-subtle bg-white p-8 shadow-[var(--shadow-card)] sm:p-10 lg:grid-cols-12 lg:p-12">
          <AnimatedReveal className="space-y-5 lg:col-span-7">
            <Badge tone="mint">Our Location</Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-brand-deep-teal sm:text-4xl">
              Based in {COMPANY_INFO.location}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Operating from Visakhapatnam—one of India’s emerging coastal
              technology and industrial hubs—we partner with businesses across
              Andhra Pradesh, India, and globally through clear remote and
              direct collaboration.
            </p>

            <div className="space-y-3 pt-1 text-sm text-slate-700">
              <div className="flex items-center gap-2.5">
                <MapPin
                  className="h-4 w-4 shrink-0 text-brand-emerald"
                  aria-hidden="true"
                />
                <span className="font-semibold text-brand-deep-teal">
                  {COMPANY_INFO.location}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-brand-emerald"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-semibold text-brand-deep-teal transition-colors hover:text-brand-emerald"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Button to="/contact" variant="primary">
                Connect with Our Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl border border-border-teal bg-brand-deep-teal p-6 text-[#F5F8F6] shadow-lg sm:p-7">
              <div className="flex items-center justify-between border-b border-border-teal pb-3.5">
                <span className="font-display text-xs font-semibold tracking-wider text-brand-turquoise uppercase">
                  Technology Hub
                </span>
                <Globe className="h-4 w-4 text-brand-mint" aria-hidden="true" />
              </div>

              <svg
                aria-hidden="true"
                viewBox="0 0 320 150"
                fill="none"
                className="my-5 w-full rounded-xl bg-surface-teal-elevated/90"
              >
                <path
                  d="M24 122C84 114 134 86 196 68C236 56 272 48 298 34"
                  stroke="#08DF9C"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  strokeDasharray="4 5"
                />
                <circle cx="164" cy="78" r="24" fill="#08DF9C" fillOpacity="0.16" />
                <circle cx="164" cy="78" r="10" fill="#08DF9C" fillOpacity="0.35" />
                <circle cx="164" cy="78" r="5" fill="#C1F6ED" />
                <circle cx="84" cy="108" r="4" fill="#0B6E4F" />
                <circle cx="246" cy="54" r="4" fill="#08DF9C" />
              </svg>

              <div className="space-y-1">
                <div className="font-display text-sm font-bold text-[#F5F8F6]">
                  Visakhapatnam, Andhra Pradesh
                </div>
                <p className="text-xs leading-relaxed text-[#A7B5AE]">
                  Serving local enterprises, growing Indian businesses, and
                  international product teams (IST / UTC+5:30).
                </p>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
