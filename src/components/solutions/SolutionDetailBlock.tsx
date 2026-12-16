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
  const isLightMint = positionIndex % 2 === 1

  return (
    <section
      id={solution.id}
      className={`scroll-mt-24 border-b border-border-subtle py-16 sm:py-20 ${
        isLightMint ? 'bg-gradient-to-b from-[#F4FBF9] to-white' : 'bg-white'
      }`}
    >
      <Container className="space-y-10">
        {/* Solution Header */}
        <AnimatedReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mint/75 text-brand-deep-teal">
                <SolutionIcon icon={solution.icon} className="h-5 w-5" />
              </span>
              <Badge tone="mint">Solution {solution.index}</Badge>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-brand-deep-teal sm:text-4xl">
              {solution.title}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              {solution.shortDescription}
            </p>
          </div>

          <div className="shrink-0">
            <Button to="/contact" variant="green">
              Discuss {solution.shortLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </AnimatedReveal>

        {/* 5-Pillar Structured Solution Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* 1. Business Challenges */}
          <AnimatedReveal delay={0.04} className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-brand-deep-teal">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-brand-deep-teal">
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
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>

          {/* 2. Proposed Technology Approach */}
          <AnimatedReveal delay={0.08} className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-brand-turquoise/35 bg-gradient-to-br from-[#F4FCF9] to-white p-6 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-mint/80 text-brand-deep-teal">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-brand-deep-teal">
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
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-emerald"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>

          {/* 3. Key Capabilities */}
          <AnimatedReveal delay={0.12} className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-border-subtle bg-surface-subtle p-6 sm:p-7">
              <h3 className="font-display text-base font-bold text-brand-deep-teal">
                Key Capabilities
              </h3>
              <ul className="mt-4 space-y-3">
                {solution.keyCapabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-mint/85 text-brand-green">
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
            <div className="h-full rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-mint/70 text-brand-deep-teal">
                  <AppWindow className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-brand-deep-teal">
                  Potential Applications
                </h3>
              </div>
              <div className="mt-4 flex flex-col gap-2.5">
                {solution.potentialApplications.map((app) => (
                  <div
                    key={app}
                    className="rounded-xl border border-border-subtle bg-surface-subtle px-3.5 py-2.5 text-xs font-semibold text-brand-deep-teal sm:text-sm"
                  >
                    {app}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedReveal>

          {/* 5. Business Benefits */}
          <AnimatedReveal delay={0.2} className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-border-teal bg-brand-deep-teal p-6 text-[#F5F8F6] shadow-md sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-turquoise/15 text-brand-turquoise">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-[#F5F8F6]">
                  Business Benefits
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {solution.businessBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A7B5AE]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-turquoise"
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
