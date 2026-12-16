import { ArrowDown, Mail, MapPin } from 'lucide-react'
import { CONTACT_HERO_CONTENT } from '../../data/contact'
import { COMPANY_INFO } from '../../data/site'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * Deep Teal enterprise hero section for RAADAIL's Contact Us page.
 */
export function ContactHero() {
  function scrollToForm() {
    const target = document.getElementById(CONTACT_HERO_CONTENT.ctaTargetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-border-teal bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(8,223,156,0.16),transparent_48%),radial-gradient(circle_at_12%_86%,rgba(11,33,25,0.9),transparent_45%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <AnimatedReveal className="space-y-6 lg:col-span-7">
            <Badge tone="dark">{CONTACT_HERO_CONTENT.eyebrow}</Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#F5F8F6] sm:text-5xl lg:leading-[1.12]">
              {CONTACT_HERO_CONTENT.headline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#A7B5AE] sm:text-lg">
              {CONTACT_HERO_CONTENT.description}
            </p>

            <div className="pt-2">
              <Button type="button" onClick={scrollToForm} variant="onDark" size="lg">
                {CONTACT_HERO_CONTENT.ctaLabel}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.12} className="lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-border-teal bg-surface-teal-elevated/90 p-6 shadow-2xl backdrop-blur-sm sm:p-7">
              <div className="border-b border-border-teal pb-3.5 font-display text-xs font-semibold tracking-wider text-brand-turquoise uppercase">
                Direct Contact Details
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-deep-teal text-brand-turquoise">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-[#A7B5AE]">
                      Email
                    </div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-semibold text-[#F5F8F6] transition-colors hover:text-brand-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-deep-teal text-brand-turquoise">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-[#A7B5AE]">
                      Location
                    </div>
                    <div className="font-semibold text-[#F5F8F6]">
                      {COMPANY_INFO.location}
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
