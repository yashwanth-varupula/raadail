import { CheckCircle2 } from 'lucide-react'
import { TECH_PHILOSOPHY_PRINCIPLES } from '../../data/about'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

/**
 * Clean white section explaining RAADAIL's pragmatic engineering philosophy.
 */
export function TechPhilosophySection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Technology Philosophy"
            title="Modern, maintainable, scalable, and business-appropriate solutions"
            description="Good technology delivery is measured by reliability and operational value—not unnecessary complexity. We choose dependable tools that serve your business roadmap cleanly."
          />
        </AnimatedReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_PHILOSOPHY_PRINCIPLES.map((item, index) => (
            <AnimatedReveal key={item.id} delay={index * 0.06}>
              <Card surface="subtle" className="h-full p-6">
                <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-mint/75 text-brand-green">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-brand-deep-teal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </Card>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
