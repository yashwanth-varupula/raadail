import { ArrowRight, Briefcase, Mail, MapPin, MessageCircle } from 'lucide-react'
import { COMPANY_INFO } from '../../data/site'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'

/**
 * Verified contact information cards covering email, location, project enquiries, and general enquiries.
 */
export function ContactInfoCards() {
  return (
    <section className="border-b border-border-subtle bg-white py-14 sm:py-16">
      <Container>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Email Card */}
          <AnimatedReveal className="h-full">
            <Card interactive className="flex h-full flex-col justify-between p-6">
              <div className="space-y-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-mint/75 text-brand-deep-teal">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-lg font-bold text-brand-deep-teal">Email</h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Reach our team directly for technical discussions and documentation.
                </p>
              </div>
              <div className="mt-5 border-t border-border-subtle pt-4">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-emerald transition-colors hover:text-brand-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                >
                  <span>{COMPANY_INFO.email}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Card>
          </AnimatedReveal>

          {/* Location Card */}
          <AnimatedReveal delay={0.05} className="h-full">
            <Card interactive className="flex h-full flex-col justify-between p-6">
              <div className="space-y-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-mint/75 text-brand-deep-teal">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-lg font-bold text-brand-deep-teal">Location</h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Serving organizations locally and remotely from coastal Andhra Pradesh.
                </p>
              </div>
              <div className="mt-5 border-t border-border-subtle pt-4 text-sm font-semibold text-brand-deep-teal">
                {COMPANY_INFO.location}
              </div>
            </Card>
          </AnimatedReveal>

          {/* Project Enquiries Card */}
          <AnimatedReveal delay={0.1} className="h-full">
            <Card interactive className="flex h-full flex-col justify-between p-6">
              <div className="space-y-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-mint/75 text-brand-deep-teal">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-lg font-bold text-brand-deep-teal">
                  Project Enquiries
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Planning a new web, mobile, AI automation, or custom software build?
                </p>
              </div>
              <div className="mt-5 border-t border-border-subtle pt-4">
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent('Project Enquiry – RAADAIL')}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-emerald transition-colors hover:text-brand-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                >
                  <span>Email Project Scope</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Card>
          </AnimatedReveal>

          {/* General Enquiries Card */}
          <AnimatedReveal delay={0.15} className="h-full">
            <Card interactive className="flex h-full flex-col justify-between p-6">
              <div className="space-y-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-mint/75 text-brand-deep-teal">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-lg font-bold text-brand-deep-teal">
                  General Enquiries
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Questions about RAADAIL’s capabilities, architecture approach, or collaboration?
                </p>
              </div>
              <div className="mt-5 border-t border-border-subtle pt-4">
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent('General Enquiry – RAADAIL')}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-emerald transition-colors hover:text-brand-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                >
                  <span>Send General Email</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Card>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
