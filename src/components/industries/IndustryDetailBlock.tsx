import {
  AlertCircle,
  AppWindow,
  ArrowRight,
  Lightbulb,
  TrendingUp,
} from 'lucide-react'
import type { IndustryProfileData } from '../../types/industries'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { IndustryIcon } from './IndustryIcon'

interface IndustryDetailBlockProps {
  industry: IndustryProfileData
  positionIndex: number
}

const SECTOR_ICON_GRADS = [
  'from-[#02353C] to-[#065A63]',
  'from-[#0B6E4F] to-[#2EAF7D]',
  'from-[#065A63] to-[#3FD0C9]',
  'from-[#449342] to-[#2EAF7D]',
  'from-[#0E7490] to-[#3FD0C9]',
  'from-[#0F766E] to-[#2EAF7D]',
  'from-[#15803D] to-[#3FD0C9]',
  'from-[#02353C] to-[#3FD0C9]',
  'from-[#2EAF7D] to-[#449342]',
] as const

/**
 * Dedicated sector breakdown covering challenges, digital solutions, applications, and opportunities.
 */
export function IndustryDetailBlock({
  industry,
  positionIndex,
}: IndustryDetailBlockProps) {
  const isAlternateSurface = positionIndex % 2 === 1
  const grad = SECTOR_ICON_GRADS[positionIndex % SECTOR_ICON_GRADS.length]

  return (
    <section
      id={industry.id}
      className={`scroll-mt-24 border-b border-[#DCE8E5] py-14 sm:py-18 ${
        isAlternateSurface
          ? 'bg-gradient-to-b from-[#EAF8F4] via-[#F4FBF9] to-white'
          : 'bg-white'
      }`}
    >
      <Container className="space-y-8">
        <AnimatedReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3.5">
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-xs ${grad}`}
              >
                <IndustryIcon icon={industry.icon} className="h-5 w-5" />
              </span>
              <Badge tone="turquoise">Industry {industry.index}</Badge>
            </div>
            <h2 className="text-2xl leading-tight font-bold tracking-tight text-[#02353C] sm:text-3xl lg:text-4xl">
              {industry.name}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              {industry.shortDescription}
            </p>
          </div>

          <div className="shrink-0">
            <Button to="/contact" variant="primary">
              Discuss {industry.shortLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* 1. Industry Challenges */}
          <AnimatedReveal delay={0.04} className="h-full">
            <div className="h-full rounded-2xl border border-[#DCE8E5] bg-white p-5 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EBF4F6] text-[#02353C]">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-[#02353C]">
                  Industry Challenges
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {industry.challenges.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#065A63]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>

          {/* 2. Potential Digital Solutions */}
          <AnimatedReveal delay={0.08} className="h-full">
            <div className="h-full rounded-2xl border border-[#9FE8DC] bg-gradient-to-br from-[#E7F9F4] via-[#F2FBF9] to-white p-5 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0B6E4F] to-[#2EAF7D] text-white shadow-2xs">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-[#02353C]">
                  Potential Digital Solutions
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {industry.digitalSolutions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2EAF7D]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>

          {/* 3. Relevant Software Applications */}
          <AnimatedReveal delay={0.12} className="h-full">
            <div className="h-full rounded-2xl border border-[#CBEBE4] bg-[#F6FCFA] p-5 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#065A63] to-[#3FD0C9] text-white">
                  <AppWindow className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-[#02353C]">
                  Relevant Software Applications
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {industry.softwareApplications.map((app) => (
                  <span
                    key={app}
                    className="rounded-lg border border-[#BCEBE1] bg-white px-3 py-1.5 text-xs font-semibold text-[#02353C] shadow-2xs sm:text-sm"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedReveal>

          {/* 4. Business Opportunities Through Technology */}
          <AnimatedReveal delay={0.16} className="h-full">
            <div className="h-full rounded-2xl border border-[#145C66] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] p-5 text-white shadow-[0_12px_30px_-10px_rgba(2,53,60,0.45)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#3FD0C9]/20 text-[#3FD0C9]">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-white">
                  Business Opportunities Through Technology
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {industry.businessOpportunities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D8F3EE]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3FD0C9]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
