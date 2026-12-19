import { Compass, Eye } from 'lucide-react'
import { MISSION_VISION_CONTENT } from '../../data/about'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Container } from '../ui/Container'

/**
 * Dual-card Mission & Vision showcase pairing Mint-Turquoise gradient and Deep Teal-Emerald contrast.
 */
export function MissionVisionSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <AnimatedReveal className="h-full">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#9FE8DC] bg-gradient-to-br from-[#D7F7EF] via-[#EBF9F6] to-white p-6 shadow-[0_12px_32px_-12px_rgba(46,175,125,0.2)] sm:p-10">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Badge tone="emerald">
                    {MISSION_VISION_CONTENT.mission.eyebrow}
                  </Badge>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B6E4F] to-[#2EAF7D] text-white shadow-xs">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="text-xl font-bold leading-snug tracking-tight text-[#02353C] sm:text-[1.65rem]">
                  “{MISSION_VISION_CONTENT.mission.statement}”
                </h2>
              </div>
              <p className="mt-6 border-t border-[#BCEBE1] pt-4 text-xs font-bold tracking-wider text-[#0B6E4F] uppercase">
                Practical Engineering • Real Challenges
              </p>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#145C66] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] p-6 text-white shadow-[0_18px_40px_-14px_rgba(2,53,60,0.45)] sm:p-10">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Badge tone="dark">
                    {MISSION_VISION_CONTENT.vision.eyebrow}
                  </Badge>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3FD0C9] to-[#2EAF7D] text-[#02353C]">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="text-xl font-bold leading-snug tracking-tight text-white sm:text-[1.65rem]">
                  “{MISSION_VISION_CONTENT.vision.statement}”
                </h2>
              </div>
              <p className="mt-6 border-t border-[#145C66] pt-4 text-xs font-bold tracking-wider text-[#3FD0C9] uppercase">
                Long-Term Digital Partnerships
              </p>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
