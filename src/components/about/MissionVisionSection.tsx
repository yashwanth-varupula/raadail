import { Compass, Eye } from 'lucide-react'
import { MISSION_VISION_CONTENT } from '../../data/about'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Container } from '../ui/Container'

/**
 * Dual-card Mission & Vision showcase pairing clean white and Deep Teal contrast.
 */
export function MissionVisionSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <AnimatedReveal className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-brand-turquoise/45 bg-gradient-to-br from-[#F2FBF7] via-[#E6F8F1] to-[#F5F8F6] p-8 shadow-[var(--shadow-card)] sm:p-10">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <Badge tone="emerald">
                    {MISSION_VISION_CONTENT.mission.eyebrow}
                  </Badge>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-emerald/25 bg-white text-brand-deep-teal">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="text-2xl font-bold leading-snug tracking-tight text-brand-deep-teal sm:text-[1.65rem]">
                  “{MISSION_VISION_CONTENT.mission.statement}”
                </h2>
              </div>
              <p className="mt-6 border-t border-brand-turquoise/30 pt-4 text-xs font-semibold tracking-wider text-brand-deep-teal/70 uppercase">
                Practical Engineering • Real Challenges
              </p>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border-teal bg-brand-deep-teal p-8 text-[#F5F8F6] shadow-xl sm:p-10">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <Badge tone="dark">
                    {MISSION_VISION_CONTENT.vision.eyebrow}
                  </Badge>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-turquoise/30 bg-surface-teal-elevated text-brand-turquoise">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="text-2xl font-bold leading-snug tracking-tight text-[#F5F8F6] sm:text-[1.65rem]">
                  “{MISSION_VISION_CONTENT.vision.statement}”
                </h2>
              </div>
              <p className="mt-6 border-t border-border-teal pt-4 text-xs font-semibold tracking-wider text-brand-turquoise uppercase">
                Long-Term Digital Partnerships
              </p>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
