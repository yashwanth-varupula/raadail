import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { WHY_PARTNER_ITEMS } from '../../data/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const PILLAR_STYLES = [
  {
    bar: 'from-[#02353C] to-[#2EAF7D]',
    cardBg: 'from-[#F0F9F8] to-white border-[#C5E5DF]',
    iconBg: 'from-[#02353C] to-[#065A63]',
    labelColor: 'text-[#02353C]',
  },
  {
    bar: 'from-[#0B6E4F] to-[#3FD0C9]',
    cardBg: 'from-[#EDFBF5] to-white border-[#BFEBD8]',
    iconBg: 'from-[#0B6E4F] to-[#2EAF7D]',
    labelColor: 'text-[#0B6E4F]',
  },
  {
    bar: 'from-[#449342] to-[#2EAF7D]',
    cardBg: 'from-[#EFF9EE] to-white border-[#C6E5C5]',
    iconBg: 'from-[#449342] to-[#2EAF7D]',
    labelColor: 'text-[#347832]',
  },
  {
    bar: 'from-[#065A63] to-[#3FD0C9]',
    cardBg: 'from-[#ECFAFA] to-white border-[#BBEBE9]',
    iconBg: 'from-[#065A63] to-[#3FD0C9]',
    labelColor: 'text-[#065A63]',
  },
] as const

/**
 * Clean vibrant Why Choose RAADAIL band highlighting direct delivery accountability.
 */
export function WhyPartnerSection() {
  return (
    <section
      id="why-partner"
      className="scroll-mt-20 bg-white py-14 sm:py-18 lg:py-20"
    >
      <Container className="space-y-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <AnimatedReveal>
            <SectionHeader
              eyebrow="Why Choose RAADAIL"
              title="A business-first IT partner focused on dependable execution"
              description="RAADAIL pairs clear communication with sound system foundations designed for practical long-term ownership."
            />
          </AnimatedReveal>
          <AnimatedReveal delay={0.05} className="shrink-0">
            <Button to="/about" variant="secondary">
              About RAADAIL
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </AnimatedReveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_PARTNER_ITEMS.map((item, index) => {
            const style = PILLAR_STYLES[index % PILLAR_STYLES.length]
            return (
              <AnimatedReveal
                key={item.id}
                delay={Math.min(index * 0.05, 0.2)}
                className="h-full"
              >
                <div
                  className={`flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] ${style.cardBg}`}
                >
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${style.bar}`}
                  />
                  <div className="flex-1 space-y-3.5 p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-xs ${style.iconBg}`}
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span
                        className={`font-display text-[11px] font-bold tracking-wider uppercase ${style.labelColor}`}
                      >
                        {item.highlight}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#02353C] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.description}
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
