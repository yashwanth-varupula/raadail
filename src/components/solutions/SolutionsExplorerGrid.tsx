import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SOLUTIONS_CATALOG } from '../../data/solutions'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { SolutionIcon } from './SolutionIcon'

const SOLUTION_STRIPES = [
  'from-[#02353C] to-[#065A63]',
  'from-[#0B6E4F] to-[#2EAF7D]',
  'from-[#065A63] to-[#3FD0C9]',
  'from-[#449342] to-[#2EAF7D]',
] as const

/**
 * Eight-card Solutions Explorer highlighting business benefits with colour-coded accents.
 */
export function SolutionsExplorerGrid() {
  return (
    <section
      id="solutions-explorer"
      className="scroll-mt-24 border-b border-[#D5E6E1] bg-[#F4FAF8] py-16 sm:py-20"
    >
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Business & Enterprise Solutions"
            title="Practical business solutions focused on efficiency, integration, and scale"
            description="Select any solution blueprint below to review operational challenges, technology approach, automation potential, and measurable business outcomes."
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS_CATALOG.map((solution, index) => {
            const stripe = SOLUTION_STRIPES[index % SOLUTION_STRIPES.length]
            return (
              <AnimatedReveal
                key={solution.id}
                delay={Math.min(index * 0.04, 0.28)}
                className="h-full"
              >
                <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-[#2EAF7D] hover:shadow-[var(--shadow-card-hover)]">
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${stripe}`}
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-xs ${stripe}`}
                        >
                          <SolutionIcon icon={solution.icon} className="h-5 w-5" />
                        </span>
                        <span className="rounded-full bg-[#EBF9F6] px-2.5 py-0.5 font-display text-xs font-bold text-[#0B6E4F]">
                          {solution.index}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-lg font-bold tracking-tight text-[#02353C]">
                          {solution.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {solution.shortDescription}
                        </p>
                      </div>

                      <div className="border-t border-slate-100 pt-4">
                        <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                          Business Benefits
                        </div>
                        <ul className="mt-2.5 space-y-2">
                          {solution.cardBenefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2 text-xs font-medium text-slate-700"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#449342]"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <Link
                        to={`#${solution.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E4F] transition-colors hover:text-[#02353C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#02353C]"
                      >
                        <span>Explore Solution</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimatedReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
