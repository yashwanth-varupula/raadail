import { ArrowRight } from 'lucide-react'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import { ABOUT_HERO_CONTENT } from '../../data/about'
import { COMPANY_INFO } from '../../data/site'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * Rich Deep-Teal to Lagoon gradient split hero for RAADAIL's About Us page.
 */
export function AboutHero() {
  return (
    <section className="relative overflow-hidden border-b border-[#0F525C] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] py-14 text-white sm:py-18 lg:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_20%,rgba(63,208,201,0.3),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(68,147,66,0.24),transparent_46%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <AnimatedReveal immediate className="space-y-5 lg:col-span-6">
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-[#3FD0C9]/50 bg-white/10 px-3 py-1.5 font-display text-xs leading-snug font-bold tracking-[0.12em] text-[#C1F6ED] uppercase backdrop-blur-xs sm:rounded-full sm:px-3.5 sm:py-1">
              {ABOUT_HERO_CONTENT.eyebrow}
            </span>

            <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Technology With Purpose.{' '}
              <span className="bg-gradient-to-r from-[#C1F6ED] via-[#3FD0C9] to-[#6EE7B7] bg-clip-text text-transparent">
                Innovation With Direction.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#D8F3EE] sm:text-lg">
              {ABOUT_HERO_CONTENT.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button to={ABOUT_HERO_CONTENT.primaryCta.to} variant="onDark" size="lg">
                {ABOUT_HERO_CONTENT.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to={ABOUT_HERO_CONTENT.secondaryCta.to}
                variant="outlineOnDark"
                size="lg"
              >
                {ABOUT_HERO_CONTENT.secondaryCta.label}
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal immediate delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#3FD0C9]/45 bg-[#034049] p-1.5 shadow-[0_24px_60px_-16px_rgba(1,22,26,0.65)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-white">
                <img
                  src={RAADAIL_VISUALS.cardAiConsulting}
                  alt="RAADAIL collaborative IT advisory and digital transformation studio"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-6">
                <div className="space-y-1.5">
                  <div className="font-display text-base font-bold text-white">
                    {COMPANY_INFO.fullName}
                  </div>
                  <p className="text-sm leading-relaxed text-[#D5F3ED]/90">
                    Transforming Ideas Into Impact through practical software,
                    cloud, automation, and digital business solutions.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
