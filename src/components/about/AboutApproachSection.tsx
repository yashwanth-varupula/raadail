import {
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Palette,
  Rocket,
} from 'lucide-react'
import { ABOUT_APPROACH_STEPS } from '../../data/about'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const APPROACH_ICONS = [
  Compass,
  ClipboardList,
  Palette,
  Code2,
  CheckCircle2,
  Rocket,
] as const

/**
 * Deep Teal 6-stage project delivery workflow (Understand through Deliver).
 */
export function AboutApproachSection() {
  return (
    <section className="relative overflow-hidden bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(8,223,156,0.16),transparent_48%),radial-gradient(circle_at_bottom_right,rgba(11,33,25,0.85),transparent_48%)]"
      />

      <Container className="relative space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Our Approach"
            tone="dark"
            title="Understand → Plan → Design → Develop → Test → Deliver"
            description="A transparent, milestone-driven rhythm that keeps technical execution aligned with real business goals."
          />
        </AnimatedReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_APPROACH_STEPS.map((stage, index) => {
            const Icon = APPROACH_ICONS[index] ?? Compass
            return (
              <AnimatedReveal key={stage.step} delay={Math.min(index * 0.05, 0.25)}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border-teal bg-surface-teal-elevated p-6 transition-colors hover:border-brand-turquoise/70">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-turquoise/15 text-brand-turquoise ring-1 ring-brand-turquoise/30">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-border-teal bg-brand-deep-teal px-2.5 py-0.5 font-display text-xs font-bold text-brand-mint">
                        Step {stage.step}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#F5F8F6]">
                      {stage.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A7B5AE]">
                      {stage.description}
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
