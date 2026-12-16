import {
  ArrowRight,
  Building2,
  Globe,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { WORK_CAPABILITIES } from '../../data/work'
import type { WorkCapabilityItem } from '../../types/work'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

function renderCapabilityIcon(icon: WorkCapabilityItem['icon']) {
  const cls = 'h-5 w-5 text-brand-deep-teal'
  switch (icon) {
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />
    case 'workflow':
      return <Workflow className={cls} aria-hidden="true" />
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />
    case 'shoppingBag':
      return <ShoppingBag className={cls} aria-hidden="true" />
  }
}

/**
 * Six engineering capability areas linking to RAADAIL's detailed Services specifications.
 */
export function WorkCapabilitiesSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Capabilities"
            title="What we design, engineer, and deliver"
            description="Every concept demonstration maps to core software engineering capabilities available for your project."
          />
        </AnimatedReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORK_CAPABILITIES.map((capability, index) => (
            <AnimatedReveal key={capability.id} delay={Math.min(index * 0.05, 0.25)}>
              <Card interactive className="group flex h-full flex-col justify-between p-6">
                <div className="space-y-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mint/70 transition-colors group-hover:bg-brand-turquoise/35">
                    {renderCapabilityIcon(capability.icon)}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-brand-deep-teal">
                      {capability.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {capability.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-border-subtle pt-4">
                  <Link
                    to={capability.serviceHref}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-emerald transition-colors hover:text-brand-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                  >
                    <span>Explore service details</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Card>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
