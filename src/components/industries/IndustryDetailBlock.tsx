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

/**
 * Dedicated sector breakdown covering challenges, digital solutions, applications, and opportunities.
 */
export function IndustryDetailBlock({
  industry,
  positionIndex,
}: IndustryDetailBlockProps) {
  const isLightMint = positionIndex % 2 === 1

  return (
    <section
      id={industry.id}
      className={`scroll-mt-24 border-b border-border-subtle py-16 sm:py-20 ${
        isLightMint
          ? 'bg-gradient-to-b from-[#F4FBF9] to-white'
          : 'bg-white'
      }`}
    >
      <Container className="space-y-10">
        {/* Sector Header Bar */}
        <AnimatedReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mint/75 text-brand-deep-teal">
                <IndustryIcon icon={industry.icon} className="h-5 w-5" />
              </span>
              <Badge tone="mint">Industry {industry.index}</Badge>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-brand-deep-teal sm:text-4xl">
              {industry.name}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              {industry.shortDescription}
            </p>
          </div>

          <div className="shrink-0">
            <Button to="/contact" variant="green">
              Discuss {industry.shortLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </AnimatedReveal>

        {/* Four-Quadrant Enterprise Analysis Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {/* 1. Industry Challenges */}
          <AnimatedReveal delay={0.04} className="h-full">
            <div className="h-full rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-brand-deep-teal">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-brand-deep-teal">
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
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>

          {/* 2. Potential Digital Solutions */}
          <AnimatedReveal delay={0.08} className="h-full">
            <div className="h-full rounded-2xl border border-brand-turquoise/35 bg-gradient-to-br from-[#F4FCF9] to-white p-6 shadow-[var(--shadow-card)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-mint/80 text-brand-deep-teal">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-brand-deep-teal">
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
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-emerald"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>

          {/* 3. Relevant Software Applications */}
          <AnimatedReveal delay={0.12} className="h-full">
            <div className="h-full rounded-2xl border border-border-subtle bg-surface-subtle p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-mint/70 text-brand-deep-teal">
                  <AppWindow className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-brand-deep-teal">
                  Relevant Software Applications
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {industry.softwareApplications.map((app) => (
                  <span
                    key={app}
                    className="rounded-lg border border-border-subtle bg-white px-3 py-2 text-xs font-semibold text-brand-deep-teal shadow-2xs sm:text-sm"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedReveal>

          {/* 4. Business Opportunities Through Technology */}
          <AnimatedReveal delay={0.16} className="h-full">
            <div className="h-full rounded-2xl border border-border-teal bg-brand-deep-teal p-6 text-[#F5F8F6] shadow-md sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-turquoise/15 text-brand-turquoise">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-[#F5F8F6]">
                  Business Opportunities Through Technology
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {industry.businessOpportunities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A7B5AE]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-turquoise"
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
