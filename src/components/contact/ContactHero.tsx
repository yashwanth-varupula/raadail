import { ArrowDown, Briefcase, Mail } from 'lucide-react'
import { CONTACT_HERO_CONTENT } from '../../data/contact'
import { COMPANY_INFO } from '../../data/site'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * Rich Deep-Teal to Lagoon gradient hero section for RAADAIL's Contact Us page.
 */
export function ContactHero() {
  function scrollToForm() {
    const target = document.getElementById(CONTACT_HERO_CONTENT.ctaTargetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-[#0F525C] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] py-14 text-white sm:py-18 lg:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_20%,rgba(63,208,201,0.3),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(68,147,66,0.24),transparent_46%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <AnimatedReveal immediate className="space-y-5 lg:col-span-7">
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-[#3FD0C9]/50 bg-white/10 px-3 py-1.5 font-display text-xs leading-snug font-bold tracking-[0.12em] text-[#C1F6ED] uppercase backdrop-blur-xs sm:rounded-full sm:px-3.5 sm:py-1">
              {CONTACT_HERO_CONTENT.eyebrow}
            </span>

            <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Let&apos;s Build Something{' '}
              <span className="bg-gradient-to-r from-[#C1F6ED] via-[#3FD0C9] to-[#6EE7B7] bg-clip-text text-transparent">
                Great Together.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#D8F3EE] sm:text-lg">
              {CONTACT_HERO_CONTENT.description}
            </p>

            <div className="pt-2">
              <Button
                type="button"
                onClick={scrollToForm}
                variant="onDark"
                size="lg"
              >
                {CONTACT_HERO_CONTENT.ctaLabel}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal immediate delay={0.1} className="lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-[#3FD0C9]/45 bg-[#034049]/90 p-5 shadow-[0_20px_50px_-14px_rgba(1,22,26,0.65)] backdrop-blur-xs sm:p-7">
              <div className="border-b border-[#186A75] pb-3.5 font-display text-xs font-bold tracking-wider text-[#3FD0C9] uppercase">
                Direct Contact Details
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#3FD0C9] to-[#2EAF7D] text-[#02353C]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-[#C1F6ED]/80">
                      Email
                    </div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-semibold text-white transition-colors hover:text-[#3FD0C9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#3FD0C9] to-[#2EAF7D] text-[#02353C]">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-[#C1F6ED]/80">
                      Capabilities
                    </div>
                    <div className="font-semibold text-white">
                      Software, Web, Mobile, Cloud, AI &amp; IT Consulting
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
