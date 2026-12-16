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
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

function renderValueIcon(icon: CoreValueItem['icon']) {
  const cls = 'h-5 w-5 text-brand-deep-teal'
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
 * Six Core Values grid anchoring RAADAIL's engineering culture.
 */
export function CoreValuesSection() {
  return (
    <section className="border-t border-border-subtle bg-[#F5F8F6] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Our Core Values"
            title="Principles that guide every line of code and conversation"
            description="Our values shape how we scope projects, collaborate with teams, and stand behind the software we ship."
          />
        </AnimatedReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_VALUES.map((value, index) => (
            <AnimatedReveal key={value.id} delay={Math.min(index * 0.05, 0.25)}>
              <Card interactive className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div className="space-y-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mint/70">
                    {renderValueIcon(value.icon)}
                  </span>
                  <h3 className="text-lg font-bold text-brand-deep-teal">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {value.description}
                  </p>
                </div>
              </Card>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
