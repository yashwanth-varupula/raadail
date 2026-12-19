import { ArrowRight, Briefcase, Mail, MessageCircle } from 'lucide-react'
import { COMPANY_INFO } from '../../data/site'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'

/**
 * Colour-coded verified contact information cards covering email and enquiry channels.
 */
export function ContactInfoCards() {
  return (
    <section className="border-b border-[#D5E6E1] bg-gradient-to-b from-[#E7F9F4] to-white py-14 sm:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Email Card */}
          <AnimatedReveal immediate className="h-full">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-[#02353C] to-[#065A63]" />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#02353C] to-[#065A63] text-white shadow-xs">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="text-lg font-bold text-[#02353C]">Email</h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Reach our team directly for technical discussions and documentation.
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E4F] transition-colors hover:text-[#02353C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                  >
                    <span>{COMPANY_INFO.email}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </AnimatedReveal>

          {/* Project Enquiries Card */}
          <AnimatedReveal immediate delay={0.1} className="h-full">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-[#065A63] to-[#3FD0C9]" />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#065A63] to-[#3FD0C9] text-white shadow-xs">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="text-lg font-bold text-[#02353C]">
                    Project Enquiries
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Planning a new web, mobile, AI automation, or custom software build?
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent('Project Enquiry – RAADAIL')}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E4F] transition-colors hover:text-[#02353C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                  >
                    <span>Email Project Scope</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </AnimatedReveal>

          {/* General Enquiries Card */}
          <AnimatedReveal immediate delay={0.15} className="h-full">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-[#449342] to-[#2EAF7D]" />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#449342] to-[#2EAF7D] text-white shadow-xs">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="text-lg font-bold text-[#02353C]">
                    General Enquiries
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Questions about RAADAIL’s capabilities, architecture approach, or collaboration?
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent('General Enquiry – RAADAIL')}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E4F] transition-colors hover:text-[#02353C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                  >
                    <span>Send General Email</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
