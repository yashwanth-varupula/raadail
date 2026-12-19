import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { INDUSTRIES_CATALOG } from '../../data/industries'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { IndustryIcon } from './IndustryIcon'

const SECTOR_THEMES = [
  {
    bar: 'from-[#02353C] to-[#065A63]',
    tint: 'border-[#C5E3E6] bg-gradient-to-br from-[#F0F8F9] to-white',
    pill: 'bg-[#E6F4F6] text-[#02353C]',
    check: 'text-[#02353C]',
  },
  {
    bar: 'from-[#0B6E4F] to-[#2EAF7D]',
    tint: 'border-[#BBEBD7] bg-gradient-to-br from-[#EEFBF5] to-white',
    pill: 'bg-[#E6F8EF] text-[#0B6E4F]',
    check: 'text-[#2EAF7D]',
  },
  {
    bar: 'from-[#065A63] to-[#3FD0C9]',
    tint: 'border-[#B9EBE8] bg-gradient-to-br from-[#ECFBFB] to-white',
    pill: 'bg-[#E6FAFA] text-[#065A63]',
    check: 'text-[#0A7075]',
  },
  {
    bar: 'from-[#449342] to-[#2EAF7D]',
    tint: 'border-[#C6E6C4] bg-gradient-to-br from-[#F0FAEE] to-white',
    pill: 'bg-[#EAF8E9] text-[#2F6E2E]',
    check: 'text-[#449342]',
  },
  {
    bar: 'from-[#0E7490] to-[#3FD0C9]',
    tint: 'border-[#BCEAF2] bg-gradient-to-br from-[#EDF9FC] to-white',
    pill: 'bg-[#E7F6FA] text-[#0E7490]',
    check: 'text-[#0E7490]',
  },
  {
    bar: 'from-[#0F766E] to-[#2EAF7D]',
    tint: 'border-[#BCE7E1] bg-gradient-to-br from-[#EDFAF8] to-white',
    pill: 'bg-[#E6F7F4] text-[#0F766E]',
    check: 'text-[#0F766E]',
  },
  {
    bar: 'from-[#15803D] to-[#3FD0C9]',
    tint: 'border-[#BFEBD9] bg-gradient-to-br from-[#ECFBF4] to-white',
    pill: 'bg-[#E8F9EE] text-[#15803D]',
    check: 'text-[#15803D]',
  },
  {
    bar: 'from-[#02353C] to-[#3FD0C9]',
    tint: 'border-[#BBEAE7] bg-gradient-to-br from-[#ECFAFA] to-white',
    pill: 'bg-[#E6F9F8] text-[#02353C]',
    check: 'text-[#0B6E4F]',
  },
  {
    bar: 'from-[#2EAF7D] to-[#449342]',
    tint: 'border-[#C2E9D1] bg-gradient-to-br from-[#EFFBF3] to-white',
    pill: 'bg-[#E9F8EE] text-[#0B6E4F]',
    check: 'text-[#2EAF7D]',
  },
] as const

/**
 * Nine-card Industry Explorer giving each industry a distinctive, coordinated RAADAIL colour treatment.
 */
export function IndustryExplorerGrid() {
  return (
    <section
      id="industry-explorer"
      className="scroll-mt-24 border-b border-[#D5E6E1] bg-gradient-to-b from-[#F4FAF8] to-white py-16 sm:py-20"
    >
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Industry Explorer"
            title="Digital solutions shaped around sector realities"
            description="Explore nine industries where thoughtful custom software, cloud platforms, and practical automation help organizations modernize operations."
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_CATALOG.map((industry, index) => {
            const theme = SECTOR_THEMES[index % SECTOR_THEMES.length]
            return (
              <AnimatedReveal
                key={industry.id}
                delay={Math.min(index * 0.04, 0.28)}
                className="h-full"
              >
                <div
                  className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] ${theme.tint}`}
                >
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${theme.bar}`}
                  />
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-xs ${theme.bar}`}
                        >
                          <IndustryIcon icon={industry.icon} className="h-5 w-5" />
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-display text-xs font-bold ${theme.pill}`}
                        >
                          Sector {industry.index}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-xl font-bold tracking-tight text-[#02353C]">
                          {industry.name}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {industry.shortDescription}
                        </p>
                      </div>

                      <div className="border-t border-[#DCE8E5] pt-4">
                        <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                          Technology Opportunities
                        </div>
                        <ul className="mt-2.5 space-y-2">
                          {industry.opportunities.map((opportunity) => (
                            <li
                              key={opportunity}
                              className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                            >
                              <Check
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${theme.check}`}
                                aria-hidden="true"
                              />
                              <span>{opportunity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#DCE8E5] pt-4">
                      <Link
                        to={`#${industry.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E4F] transition-colors hover:text-[#02353C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#02353C]"
                      >
                        <span>Explore Industry</span>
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
