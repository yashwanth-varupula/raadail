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
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const CAPABILITY_GRADIENTS = [
  'from-[#02353C] to-[#065A63]',
  'from-[#0B6E4F] to-[#2EAF7D]',
  'from-[#065A63] to-[#3FD0C9]',
  'from-[#449342] to-[#2EAF7D]',
  'from-[#0E7490] to-[#3FD0C9]',
  'from-[#2EAF7D] to-[#449342]',
] as const

function renderCapabilityIcon(icon: WorkCapabilityItem['icon']) {
  const cls = 'h-5 w-5 text-white'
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
 * Six colour-coded engineering capability areas linking cleanly to RAADAIL Services.
 */
export function WorkCapabilitiesSection() {
  return (
    <section className="bg-gradient-to-b from-[#F4FAF8] to-[#EBF9F6] py-16 sm:py-20">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Capabilities"
            title="What we design, engineer, and deliver"
            description="Every concept demonstration maps to core software engineering capabilities available for your project."
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORK_CAPABILITIES.map((capability, index) => {
            const grad = CAPABILITY_GRADIENTS[index % CAPABILITY_GRADIENTS.length]
            return (
              <AnimatedReveal key={capability.id} delay={Math.min(index * 0.05, 0.25)}>
                <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${grad}`}
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-4">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br shadow-xs ${grad}`}
                      >
                        {renderCapabilityIcon(capability.icon)}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-[#02353C]">
                          {capability.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {capability.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <Link
                        to={capability.serviceHref}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E4F] transition-colors hover:text-[#02353C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#02353C]"
                      >
                        <span>Explore service details</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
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
