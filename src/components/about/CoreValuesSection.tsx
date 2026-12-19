import {
  Award,
  BookOpen,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { CORE_VALUES } from '../../data/about'
import type { CoreValueItem } from '../../types/about'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const VALUE_GRADIENTS = [
  'from-[#02353C] to-[#065A63]',
  'from-[#0B6E4F] to-[#2EAF7D]',
  'from-[#065A63] to-[#3FD0C9]',
  'from-[#449342] to-[#2EAF7D]',
  'from-[#0E7490] to-[#3FD0C9]',
  'from-[#2EAF7D] to-[#449342]',
] as const

function renderValueIcon(icon: CoreValueItem['icon']) {
  const cls = 'h-5 w-5 text-white'
  switch (icon) {
    case 'lightbulb':
      return <Lightbulb className={cls} aria-hidden="true" />
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />
    case 'award':
      return <Award className={cls} aria-hidden="true" />
    case 'users':
      return <Users className={cls} aria-hidden="true" />
    case 'bookOpen':
      return <BookOpen className={cls} aria-hidden="true" />
    case 'heartHandshake':
      return <HeartHandshake className={cls} aria-hidden="true" />
  }
}

/**
 * Six colour-accented Core Values grid anchoring RAADAIL's culture.
 */
export function CoreValuesSection() {
  return (
    <section className="border-t border-[#D5E6E1] bg-[#F4FAF8] py-16 sm:py-20">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Our Core Values"
            title="Principles that guide every line of code and conversation"
            description="Our values shape how we scope projects, collaborate with teams, and stand behind the software we ship."
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_VALUES.map((value, index) => {
            const grad = VALUE_GRADIENTS[index % VALUE_GRADIENTS.length]
            return (
              <AnimatedReveal key={value.id} delay={Math.min(index * 0.05, 0.25)}>
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${grad}`}
                  />
                  <div className="flex-1 space-y-4 p-6 sm:p-7">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br shadow-xs ${grad}`}
                    >
                      {renderValueIcon(value.icon)}
                    </span>
                    <h3 className="text-lg font-bold text-[#02353C]">
                      {value.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {value.description}
                    </p>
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
