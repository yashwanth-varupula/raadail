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
 * Rich Deep-Teal to Lagoon gradient 7-phase solution delivery cadence.
 */
export function SolutionDeliverySection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#02353C] via-[#044750] to-[#0B6E4F] py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(63,208,201,0.22),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(68,147,66,0.22),transparent_45%)]"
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTION_DELIVERY_PROCESS.map((phase, index) => {
            const Icon = PHASE_ICONS[index] ?? Compass
            const isFinalEvolve = index === SOLUTION_DELIVERY_PROCESS.length - 1

            return (
              <AnimatedReveal
                key={phase.step}
                delay={Math.min(index * 0.05, 0.3)}
                className={isFinalEvolve ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#186A75] bg-[#034049]/90 p-6 shadow-[0_12px_28px_-10px_rgba(1,22,26,0.5)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#3FD0C9]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#3FD0C9] to-[#2EAF7D] text-[#02353C] shadow-xs">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[#3FD0C9]/45 bg-[#02353C]/70 px-2.5 py-0.5 font-display text-xs font-bold text-[#3FD0C9]">
                        Phase {phase.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {phase.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#D5F3ED]/90">
                        {phase.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#145C66] pt-3.5 text-xs font-semibold text-[#C1F6ED]">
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
