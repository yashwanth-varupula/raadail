import {
  CheckCircle2,
  Code2,
  Compass,
  Layers,
  Palette,
  RefreshCw,
  Rocket,
} from 'lucide-react'
import { SOLUTION_DELIVERY_PROCESS } from '../../data/solutions'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const PHASE_ICONS = [
  Compass,
  Layers,
  Palette,
  Code2,
  CheckCircle2,
  Rocket,
  RefreshCw,
] as const

/**
 * Deep Teal 7-phase solution delivery methodology (Understand through Evolve).
 */
export function SolutionDeliverySection() {
  return (
    <section className="relative overflow-hidden bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(8,223,156,0.16),transparent_48%),radial-gradient(circle_at_bottom_right,rgba(11,33,25,0.85),transparent_48%)]"
      />

      <Container className="relative space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="How We Deliver Solutions"
            tone="dark"
            title="Understand → Architect → Design → Develop → Validate → Deploy → Evolve"
            description="A disciplined seven-stage delivery cadence that connects business discovery directly to production engineering and long-term evolution."
          />
        </AnimatedReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTION_DELIVERY_PROCESS.map((phase, index) => {
            const Icon = PHASE_ICONS[index] ?? Compass
            const isFinalEvolve = index === SOLUTION_DELIVERY_PROCESS.length - 1

            return (
              <AnimatedReveal
                key={phase.step}
                delay={Math.min(index * 0.05, 0.3)}
                className={isFinalEvolve ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border-teal bg-surface-teal-elevated p-6 transition-colors hover:border-brand-turquoise/70">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-turquoise/15 text-brand-turquoise ring-1 ring-brand-turquoise/30">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-border-teal bg-brand-deep-teal px-2.5 py-0.5 font-display text-xs font-bold text-brand-mint">
                        Phase {phase.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-[#F5F8F6]">
                        {phase.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A7B5AE]">
                        {phase.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-border-teal pt-3.5 text-xs font-medium text-brand-turquoise">
                    Deliverable: {phase.output}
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
