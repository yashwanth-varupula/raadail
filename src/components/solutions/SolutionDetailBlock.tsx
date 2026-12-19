import {
  AlertCircle,
  AppWindow,
  ArrowRight,
  Check,
  Cpu,
  TrendingUp,
} from 'lucide-react'
import type { SolutionBlueprintData } from '../../types/solutions'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SolutionIcon } from './SolutionIcon'

interface SolutionDetailBlockProps {
  solution: SolutionBlueprintData
  positionIndex: number
}

/**
 * Detailed blueprint section covering challenges, approach, capabilities, applications, and benefits.
 */
export function SolutionDetailBlock({
  solution,
  positionIndex,
}: SolutionDetailBlockProps) {
  const isAlternateSurface = positionIndex % 2 === 1

  return (
    <section
      id={solution.id}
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
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#02353C] to-[#0B6E4F] text-[#C1F6ED] shadow-xs">
                <SolutionIcon icon={solution.icon} className="h-5 w-5" />
              </span>
              <Badge tone="turquoise">Solution {solution.index}</Badge>
            </div>
            <h2 className="text-2xl leading-tight font-bold tracking-tight text-[#02353C] sm:text-3xl lg:text-4xl">
              {solution.title}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              {solution.shortDescription}
            </p>
          </div>

          <div className="shrink-0">
            <Button to="/contact" variant="primary">
              Discuss {solution.shortLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1. Business Challenges */}
          <AnimatedReveal delay={0.04} className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-[#DCE8E5] bg-white p-5 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EBF4F6] text-[#02353C]">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-[#02353C]">
                  Business Challenges
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {solution.challenges.map((item) => (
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

          {/* 2. Proposed Technology Approach */}
          <AnimatedReveal delay={0.08} className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-[#9FE8DC] bg-gradient-to-br from-[#E7F9F4] via-[#F2FBF9] to-white p-5 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0B6E4F] to-[#2EAF7D] text-white shadow-2xs">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-[#02353C]">
                  Proposed Technology Approach
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {solution.technologyApproach.map((item) => (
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

          {/* 3. Key Capabilities */}
          <AnimatedReveal delay={0.12} className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-[#DCE8E5] bg-white p-5 shadow-[var(--shadow-card)] sm:p-7">
              <h3 className="font-display text-base font-bold text-[#02353C]">
                Key Capabilities
              </h3>
              <ul className="mt-4 space-y-3">
                {solution.keyCapabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF9F6] text-[#449342]">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>

          {/* 4. Potential Applications */}
          <AnimatedReveal delay={0.16} className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-[#CBEBE4] bg-[#F6FCFA] p-5 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#065A63] to-[#3FD0C9] text-white">
                  <AppWindow className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-[#02353C]">
                  Potential Applications
                </h3>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                {solution.potentialApplications.map((app) => (
                  <div
                    key={app}
                    className="rounded-lg border border-[#BCEBE1] bg-white px-3 py-2 text-xs font-semibold text-[#02353C] shadow-2xs sm:text-sm"
                  >
                    {app}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedReveal>

          {/* 5. Business Benefits */}
          <AnimatedReveal delay={0.2} className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-[#145C66] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] p-5 text-white shadow-[0_12px_30px_-10px_rgba(2,53,60,0.45)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#3FD0C9]/20 text-[#3FD0C9]">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-white">
                  Business Benefits
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {solution.businessBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D8F3EE]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3FD0C9]"
                    />
                    <span>{benefit}</span>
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
