import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import { SOLUTIONS_CATALOG, SOLUTIONS_HERO_CONTENT } from '../../data/solutions'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SolutionIcon } from './SolutionIcon'

/**
 * Luminous Mint-to-Turquoise gradient hero paired with Deep-Teal executive showcase frame for Solutions.
 */
export function SolutionsHero() {
  function scrollToExplorer() {
    const target = document.getElementById(
      SOLUTIONS_HERO_CONTENT.primaryCta.targetId,
    )
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-[#BCEBE1] bg-gradient-to-br from-[#D4F7F0] via-[#ECFBF8] to-[#FFFFFF] py-14 sm:py-18 lg:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#3FD0C9]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#2EAF7D]/18 blur-3xl"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <AnimatedReveal immediate className="space-y-5 lg:col-span-6">
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-[#2EAF7D]/45 bg-white/85 px-3 py-1.5 font-display text-xs leading-snug font-bold tracking-[0.12em] text-[#0B6E4F] uppercase shadow-2xs sm:rounded-full sm:px-3.5 sm:py-1">
              {SOLUTIONS_HERO_CONTENT.eyebrow}
            </span>

            <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-[#02353C] sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Solutions That Turn Technology Into{' '}
              <span className="bg-gradient-to-r from-[#0B6E4F] via-[#2EAF7D] to-[#065A63] bg-clip-text text-transparent">
                Business Value
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {SOLUTIONS_HERO_CONTENT.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                type="button"
                onClick={scrollToExplorer}
                variant="primary"
                size="lg"
              >
                {SOLUTIONS_HERO_CONTENT.primaryCta.label}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to={SOLUTIONS_HERO_CONTENT.secondaryCta.to}
                variant="secondary"
                size="lg"
              >
                {SOLUTIONS_HERO_CONTENT.secondaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal immediate delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#145C66] bg-gradient-to-br from-[#02353C] via-[#044750] to-[#0B6E4F] p-2 shadow-[0_24px_56px_-16px_rgba(2,53,60,0.32)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-white">
                <img
                  src={RAADAIL_VISUALS.bannerSolutions}
                  alt="Enterprise process automation, cloud modernization, and business software platforms"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-4 text-white sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#186A75] pb-2.5">
                  <span className="font-display text-xs font-bold tracking-wider text-[#3FD0C9] uppercase">
                    Business &amp; Enterprise Solutions
                  </span>
                  <span className="text-xs font-medium text-[#C1F6ED]">
                    Efficiency &amp; Integration
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SOLUTIONS_CATALOG.map((solution) => (
                    <Link
                      key={solution.id}
                      to={`#${solution.id}`}
                      className="group flex items-center gap-2 rounded-lg border border-[#186A75] bg-[#033F47]/90 px-2.5 py-2 transition-colors hover:border-[#3FD0C9] hover:bg-[#075862] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#3FD0C9] to-[#2EAF7D] text-[#02353C]">
                        <SolutionIcon icon={solution.icon} className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0 font-display text-xs leading-tight font-semibold text-[#E8FAF6] group-hover:text-white">
                        {solution.shortLabel}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
