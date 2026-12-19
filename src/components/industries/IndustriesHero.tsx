import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import { INDUSTRIES_CATALOG, INDUSTRIES_HERO_CONTENT } from '../../data/industries'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { IndustryIcon } from './IndustryIcon'

/**
 * Vibrant Deep-Teal to Emerald gradient hero with sector overview card for RAADAIL's Industries page.
 */
export function IndustriesHero() {
  function scrollToExplorer() {
    const target = document.getElementById(
      INDUSTRIES_HERO_CONTENT.primaryCta.targetId,
    )
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-[#0F525C] bg-gradient-to-br from-[#02353C] via-[#044A53] to-[#0B6E4F] py-14 text-white sm:py-18 lg:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_20%,rgba(63,208,201,0.3),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(68,147,66,0.24),transparent_46%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <AnimatedReveal immediate className="space-y-5 lg:col-span-6">
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-[#3FD0C9]/50 bg-white/10 px-3 py-1.5 font-display text-xs leading-snug font-bold tracking-[0.12em] text-[#C1F6ED] uppercase backdrop-blur-xs sm:rounded-full sm:px-3.5 sm:py-1">
              {INDUSTRIES_HERO_CONTENT.eyebrow}
            </span>

            <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Technology Solutions for{' '}
              <span className="bg-gradient-to-r from-[#C1F6ED] via-[#3FD0C9] to-[#6EE7B7] bg-clip-text text-transparent">
                Every Industry
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#D8F3EE] sm:text-lg">
              {INDUSTRIES_HERO_CONTENT.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                type="button"
                onClick={scrollToExplorer}
                variant="onDark"
                size="lg"
              >
                {INDUSTRIES_HERO_CONTENT.primaryCta.label}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to={INDUSTRIES_HERO_CONTENT.secondaryCta.to}
                variant="outlineOnDark"
                size="lg"
              >
                {INDUSTRIES_HERO_CONTENT.secondaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal immediate delay={0.1} className="lg:col-span-6">
            <div className="rounded-2xl bg-gradient-to-tr from-[#3FD0C9]/65 via-[#2EAF7D]/45 to-[#C1F6ED]/70 p-1.5 shadow-[0_24px_60px_-16px_rgba(1,22,26,0.65)]">
              <div className="overflow-hidden rounded-[13px] bg-white">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EBF9F6]">
                  <img
                    src={RAADAIL_VISUALS.cardIndustries}
                    alt="Industry-aligned digital systems spanning finance, healthcare, education, manufacturing, and retail"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <span className="font-display text-xs font-bold tracking-wider text-[#02353C] uppercase">
                      Nine Industry Domains
                    </span>
                    <span className="rounded-full bg-[#EBF9F6] px-2.5 py-0.5 text-xs font-semibold text-[#0B6E4F]">
                      Domain-Aligned Software
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {INDUSTRIES_CATALOG.map((industry) => (
                      <Link
                        key={industry.id}
                        to={`#${industry.id}`}
                        className="group flex items-center gap-2 rounded-lg border border-[#DCE8E5] bg-[#F4FAF8] px-2.5 py-2 transition-colors hover:border-[#2EAF7D] hover:bg-[#E7F9F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#02353C]"
                      >
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#02353C] to-[#0B6E4F] text-white shadow-2xs">
                          <IndustryIcon icon={industry.icon} className="h-3.5 w-3.5" />
                        </span>
                        <span className="min-w-0 font-display text-xs leading-tight font-semibold text-[#02353C]">
                          {industry.shortLabel}
                        </span>
                      </Link>
                    ))}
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
