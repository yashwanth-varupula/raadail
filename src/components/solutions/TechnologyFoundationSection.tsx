import { TECHNOLOGY_FOUNDATION_CATEGORIES } from '../../data/solutions'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

/**
 * Clean technology foundation showcase listing practical tools without claiming vendor certifications.
 */
export function TechnologyFoundationSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Technology Foundation"
            title="Modern, proven technology foundations chosen for business reliability"
            description="We select dependable, well-supported platforms across web, mobile, cloud, and automation—tailored to your operational scale rather than vendor hype."
          />
        </AnimatedReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TECHNOLOGY_FOUNDATION_CATEGORIES.map((group, index) => (
            <AnimatedReveal key={group.id} delay={Math.min(index * 0.05, 0.25)}>
              <Card interactive className="flex h-full flex-col justify-between p-6">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-brand-deep-teal">
                    {group.category}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {group.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                  {group.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border-subtle bg-surface-subtle px-2.5 py-1 text-xs font-semibold text-brand-deep-teal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
