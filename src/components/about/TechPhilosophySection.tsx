import { CheckCircle2 } from 'lucide-react'
import { TECH_PHILOSOPHY_PRINCIPLES } from '../../data/about'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const PHILOSOPHY_CARD_THEMES = [
  'border-[#C5E3E6] bg-gradient-to-br from-[#F0F8F9] to-white',
  'border-[#BBEBD7] bg-gradient-to-br from-[#EEFBF5] to-white',
  'border-[#BCEAF2] bg-gradient-to-br from-[#EDF9FC] to-white',
  'border-[#C6E6C4] bg-gradient-to-br from-[#F0FAEE] to-white',
] as const

const PHILOSOPHY_ICON_GRAD = [
  'from-[#02353C] to-[#065A63]',
  'from-[#0B6E4F] to-[#2EAF7D]',
  'from-[#065A63] to-[#3FD0C9]',
  'from-[#449342] to-[#2EAF7D]',
] as const

/**
 * Colour-accented section explaining RAADAIL's pragmatic technology choices.
 */
export function TechPhilosophySection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Technology Philosophy"
            title="Modern, maintainable, scalable, and business-appropriate solutions"
            description="Good technology delivery is measured by reliability and operational value—not unnecessary complexity. We choose dependable tools that serve your business roadmap cleanly."
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_PHILOSOPHY_PRINCIPLES.map((item, index) => (
            <AnimatedReveal key={item.id} delay={index * 0.06} className="h-full">
              <div
                className={`h-full rounded-2xl border p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] ${
                  PHILOSOPHY_CARD_THEMES[index % PHILOSOPHY_CARD_THEMES.length]
                }`}
              >
                <div
                  className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-xs ${
                    PHILOSOPHY_ICON_GRAD[index % PHILOSOPHY_ICON_GRAD.length]
                  }`}
                >
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#02353C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
