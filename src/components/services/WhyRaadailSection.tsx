import {
  Cpu,
  Layers,
  MessageSquareCheck,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { WHY_RAADAIL_PILLARS } from '../../data/services'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const PILLAR_ICONS = [
  Users,
  Layers,
  Cpu,
  ShieldCheck,
  MessageSquareCheck,
] as const

const PILLAR_ACCENTS = [
  'from-[#02353C] to-[#065A63]',
  'from-[#0B6E4F] to-[#2EAF7D]',
  'from-[#065A63] to-[#3FD0C9]',
  'from-[#449342] to-[#2EAF7D]',
  'from-[#0E7490] to-[#3FD0C9]',
] as const

/**
 * Colour-accented foundational commitments of RAADAIL – IT Services & Business Solutions.
 */
export function WhyRaadailSection() {
  return (
    <section className="bg-gradient-to-b from-white to-[#F4FAF8] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Why RAADAIL"
            title="Dependable IT delivery grounded in business clarity"
            description="We focus on straightforward collaboration, scalable foundations, and technology solutions built for real operational longevity."
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_RAADAIL_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] ?? ShieldCheck
            const accentGrad = PILLAR_ACCENTS[index % PILLAR_ACCENTS.length]
            const isLast = index === WHY_RAADAIL_PILLARS.length - 1

            return (
              <AnimatedReveal
                key={pillar.title}
                delay={index * 0.06}
                className={isLast ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${accentGrad}`}
                  />
                  <div className="flex-1 space-y-4 p-5 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-xs ${accentGrad}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[#CBEBE4] bg-[#EBF9F6] px-3 py-1 text-xs font-semibold text-[#0B6E4F]">
                        {pillar.highlight}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#02353C]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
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
