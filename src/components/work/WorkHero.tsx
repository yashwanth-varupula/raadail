import { ArrowDown, ArrowRight, CheckCircle2, Layers } from 'lucide-react'
import { WORK_HERO_CONTENT } from '../../data/work'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

const HERO_STANDARDS = [
  'Concept architectures labeled transparently',
  'Clean TypeScript, React & API foundations',
  'Built from Visakhapatnam, Andhra Pradesh, India',
] as const

/**
 * Deep Teal hero section for RAADAIL's Our Work page.
 */
export function WorkHero() {
  function scrollToShowcase() {
    const target = document.getElementById(WORK_HERO_CONTENT.secondaryCta.targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-border-teal bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(8,223,156,0.16),transparent_48%),radial-gradient(circle_at_12%_86%,rgba(11,33,25,0.9),transparent_45%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <AnimatedReveal className="space-y-6 lg:col-span-7">
            <Badge tone="dark">{WORK_HERO_CONTENT.eyebrow}</Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#F5F8F6] sm:text-5xl lg:leading-[1.12]">
              {WORK_HERO_CONTENT.headline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#A7B5AE] sm:text-lg">
              {WORK_HERO_CONTENT.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button to={WORK_HERO_CONTENT.primaryCta.to} variant="onDark" size="lg">
                {WORK_HERO_CONTENT.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                onClick={scrollToShowcase}
                variant="outlineOnDark"
                size="lg"
              >
                {WORK_HERO_CONTENT.secondaryCta.label}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.12} className="lg:col-span-5">
            <div className="rounded-2xl border border-border-teal bg-surface-teal-elevated/90 p-6 shadow-2xl backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between border-b border-border-teal pb-3.5">
                <span className="inline-flex items-center gap-2 font-display text-xs font-semibold tracking-wider text-brand-turquoise uppercase">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  Architecture Showcase
                </span>
                <span className="rounded-full border border-brand-turquoise/30 bg-brand-deep-teal px-2.5 py-0.5 text-[11px] font-medium text-brand-mint">
                  Concept Builds
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#A7B5AE]">
                As a newly launched software services company, we publish only
                verified client deployments. Below are concept demonstrations
                showing our engineering architecture and UI craft.
              </p>

              <ul className="mt-5 space-y-3 border-t border-border-teal pt-4">
                {HERO_STANDARDS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs font-medium text-[#F5F8F6]/95 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-turquoise"
                      aria-hidden="true"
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
