import { TECHNOLOGY_FOUNDATION_CATEGORIES } from '../../data/solutions'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const TECH_GROUP_BARS = [
  'from-[#02353C] to-[#065A63]',
  'from-[#0B6E4F] to-[#2EAF7D]',
  'from-[#065A63] to-[#3FD0C9]',
  'from-[#449342] to-[#2EAF7D]',
  'from-[#0E7490] to-[#3FD0C9]',
  'from-[#02353C] to-[#2EAF7D]',
] as const

/**
 * Clean colour-accented technology foundation showcase listing practical tools cleanly.
 */
export function TechnologyFoundationSection() {
  return (
    <section className="bg-gradient-to-b from-white to-[#F4FAF8] py-16 sm:py-20">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Technology Foundation"
            title="Modern, proven technology foundations chosen for business reliability"
            description="We select dependable, well-supported platforms across web, mobile, cloud, and automation—tailored to your operational scale rather than vendor hype."
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TECHNOLOGY_FOUNDATION_CATEGORIES.map((group, index) => {
            const bar = TECH_GROUP_BARS[index % TECH_GROUP_BARS.length]
            return (
              <AnimatedReveal key={group.id} delay={Math.min(index * 0.05, 0.25)}>
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${bar}`}
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-3">
                      <h3 className="text-lg font-bold text-[#02353C]">
                        {group.category}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {group.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                      {group.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#CBEBE4] bg-[#EBF9F6] px-2.5 py-1 text-xs font-semibold text-[#02353C]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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
