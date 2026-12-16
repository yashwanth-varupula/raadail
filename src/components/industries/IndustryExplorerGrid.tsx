import { ArrowRight, Check } from 'lucide-react'
import { INDUSTRIES_CATALOG } from '../../data/industries'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { IndustryIcon } from './IndustryIcon'

/**
 * Nine-card Industry Explorer highlighting technology opportunities per sector.
 */
export function IndustryExplorerGrid() {
  return (
    <section
      id="industry-explorer"
      className="scroll-mt-24 border-b border-border-subtle bg-[#F5F8F6] py-16 sm:py-20"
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

        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_CATALOG.map((industry, index) => (
            <AnimatedReveal
              key={industry.id}
              delay={Math.min(index * 0.04, 0.28)}
              className="h-full"
            >
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-turquoise/75 hover:shadow-[var(--shadow-card-hover)] sm:p-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mint/70 text-brand-deep-teal transition-colors group-hover:bg-brand-turquoise/35">
                      <IndustryIcon icon={industry.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-xs font-bold text-slate-400 group-hover:text-brand-emerald">
                      {industry.index}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-brand-deep-teal">
                      {industry.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {industry.shortDescription}
                    </p>
                  </div>

                  <div className="border-t border-border-subtle pt-4">
                    <div className="text-[11px] font-semibold tracking-wider text-brand-deep-teal/70 uppercase">
                      Technology Opportunities
                    </div>
                    <ul className="mt-2.5 space-y-2">
                      {industry.opportunities.map((opportunity) => (
                        <li
                          key={opportunity}
                          className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green"
                            aria-hidden="true"
                          />
                          <span>{opportunity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-border-subtle pt-4">
                  <a
                    href={`#${industry.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-emerald transition-colors hover:text-brand-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                  >
                    <span>Explore Industry</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
