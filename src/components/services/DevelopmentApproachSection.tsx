import {
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Headphones,
  Palette,
  Rocket,
} from 'lucide-react'
import { DEVELOPMENT_APPROACH } from '../../data/services'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const STAGE_ICONS = [
  Compass,
  ClipboardList,
  Palette,
  Code2,
  CheckCircle2,
  Rocket,
  Headphones,
] as const

/**
 * Rich Deep-Teal to Lagoon gradient 7-stage delivery methodology (Discover through Support).
 */
export function DevelopmentApproachSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#02353C] via-[#044750] to-[#0B6E4F] py-16 text-white sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(63,208,201,0.22),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(68,147,66,0.22),transparent_45%)]"
      />

      <Container className="relative space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Our Delivery Approach"
            tone="dark"
            title="A structured, business-aligned delivery workflow"
            description="Every engagement moves cleanly through seven disciplined stages—keeping scope transparent, business outcomes clear, and teams informed at every step."
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DEVELOPMENT_APPROACH.map((stage, index) => {
            const Icon = STAGE_ICONS[index] ?? Compass
            const isFinalSupport = index === DEVELOPMENT_APPROACH.length - 1

            return (
              <AnimatedReveal
                key={stage.step}
                delay={Math.min(index * 0.04, 0.24)}
                className={isFinalSupport ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#186A75] bg-[#034049]/90 p-6 shadow-[0_12px_30px_-10px_rgba(1,22,26,0.55)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#3FD0C9]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#3FD0C9] to-[#2EAF7D] text-[#02353C] shadow-xs">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[#3FD0C9]/45 bg-[#02353C]/70 px-2.5 py-0.5 font-display text-xs font-bold tracking-wider text-[#3FD0C9] uppercase">
                        Stage {stage.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#D5F3ED]/90">
                        {stage.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#145C66] pt-3.5 text-xs font-semibold text-[#C1F6ED]">
                    Output: {stage.deliverable}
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
