import { ArrowRight, Compass, Layers, ShieldCheck, Users } from 'lucide-react'
import { WHY_PARTNER_ITEMS } from '../../data/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const PARTNER_ICONS = [Compass, Layers, ShieldCheck, Users] as const

/**
 * Azure-inspired business value band introducing why organizations partner with RAADAIL.
 */
export function WhyPartnerSection() {
  return (
    <section
      id="why-partner"
      className="scroll-mt-24 border-b border-border-subtle bg-[#F5F8F6] py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <AnimatedReveal>
            <SectionHeader
              eyebrow="Why Partner With RAADAIL"
              title="A business-first IT partner focused on measurable outcomes"
              description="Based in Visakhapatnam, Andhra Pradesh, RAADAIL combines technical discipline with clear business communication to help organizations build, automate, and scale with confidence."
            />
          </AnimatedReveal>
          <AnimatedReveal delay={0.08} className="shrink-0">
            <Button to="/about" variant="outline">
              About RAADAIL
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </AnimatedReveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_PARTNER_ITEMS.map((item, index) => {
            const Icon = PARTNER_ICONS[index] ?? ShieldCheck
            return (
              <AnimatedReveal
                key={item.id}
                delay={Math.min(index * 0.06, 0.24)}
                className="h-full"
              >
                <Card
                  interactive
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mint/70 text-brand-deep-teal">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge tone="emerald">{item.highlight}</Badge>
                    </div>
                    <h3 className="text-lg font-bold text-brand-deep-teal">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Card>
              </AnimatedReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
