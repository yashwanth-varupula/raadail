import {
  Cpu,
  Layers,
  MessageSquareCheck,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { WHY_RAADAIL_PILLARS } from '../../data/services'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const PILLAR_ICONS = [
  Users,
  Layers,
  Cpu,
  ShieldCheck,
  MessageSquareCheck,
] as const

/**
 * Five foundational engineering commitments of RAADAIL – Software Services.
 */
export function WhyRaadailSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Why RAADAIL"
            title="Dependable IT delivery grounded in business clarity"
            description="Based in Visakhapatnam, Andhra Pradesh, we focus on straightforward collaboration, scalable foundations, and technology solutions built for real operational longevity."
          />
        </AnimatedReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_RAADAIL_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] ?? ShieldCheck
            const isLast = index === WHY_RAADAIL_PILLARS.length - 1

            return (
              <AnimatedReveal
                key={pillar.title}
                delay={index * 0.06}
                className={isLast ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <Card interactive className="flex h-full flex-col justify-between p-7">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mint/70 text-brand-deep-teal">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge tone="emerald">{pillar.highlight}</Badge>
                    </div>

                    <h3 className="text-lg font-bold text-brand-deep-teal">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </Card>
              </AnimatedReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
