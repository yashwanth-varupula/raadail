import { ArrowDown, ArrowRight, CheckCircle2, Layers } from 'lucide-react'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import { WORK_HERO_CONTENT } from '../../data/work'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

const HERO_STANDARDS = [
  'Concept architectures labeled transparently',
  'Clean TypeScript, React & API foundations',
  'Built for long-term scalability and ownership',
] as const

/**
 * Luminous Mint-to-Turquoise gradient hero paired with Deep-Teal visual showcase for Our Work.
 */
export function WorkHero() {
  function scrollToShowcase() {
    const target = document.getElementById(WORK_HERO_CONTENT.secondaryCta.targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-[#BCEBE1] bg-gradient-to-br from-[#D6F7F0] via-[#ECFBF8] to-[#FFFFFF] py-14 sm:py-18 lg:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#3FD0C9]/24 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#2EAF7D]/18 blur-3xl"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <AnimatedReveal immediate className="space-y-5 lg:col-span-6">
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-[#2EAF7D]/45 bg-white/85 px-3 py-1.5 font-display text-xs leading-snug font-bold tracking-[0.12em] text-[#0B6E4F] uppercase shadow-2xs sm:rounded-full sm:px-3.5 sm:py-1">
              <Layers className="h-3.5 w-3.5 shrink-0 text-[#2EAF7D]" aria-hidden="true" />
              <span>{WORK_HERO_CONTENT.eyebrow}</span>
            </span>

            <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-[#02353C] sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Turning Ideas Into{' '}
              <span className="bg-gradient-to-r from-[#0B6E4F] via-[#2EAF7D] to-[#065A63] bg-clip-text text-transparent">
                Digital Solutions.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {WORK_HERO_CONTENT.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button to={WORK_HERO_CONTENT.primaryCta.to} variant="primary" size="lg">
                {WORK_HERO_CONTENT.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                onClick={scrollToShowcase}
                variant="secondary"
                size="lg"
              >
                {WORK_HERO_CONTENT.secondaryCta.label}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal immediate delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#145C66] bg-gradient-to-br from-[#02353C] via-[#044750] to-[#0B6E4F] p-2 shadow-[0_24px_56px_-16px_rgba(2,53,60,0.3)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-white">
                <img
                  src={RAADAIL_VISUALS.heroPlatform}
                  alt="RAADAIL software architecture and digital product delivery showcase"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#186A75] pb-3">
                  <span className="font-display text-xs font-bold tracking-wider text-[#3FD0C9] uppercase">
                    Architecture Standards
                  </span>
                  <span className="rounded-full bg-[#3FD0C9]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#C1F6ED]">
                    Concept Demonstrations
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {HERO_STANDARDS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#E8FAF6]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3FD0C9]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
