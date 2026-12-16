import {
  ArrowRight,
  Cloud,
  Code2,
  Database,
  Layers,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { INDUSTRY_TECH_CAPABILITIES } from '../../data/industries'
import type { TechnologyCapabilityItem } from '../../types/industries'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

function renderCapabilityIcon(icon: TechnologyCapabilityItem['icon']) {
  const cls = 'h-5 w-5 text-brand-turquoise'
  switch (icon) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />
    case 'cloud':
      return <Cloud className={cls} aria-hidden="true" />
    case 'database':
      return <Database className={cls} aria-hidden="true" />
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />
  }
}

/**
 * Deep Teal showcase explaining how RAADAIL supports sectors across six core technologies.
 */
export function TechnologyCapabilitiesSection() {
  return (
    <section className="relative overflow-hidden bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(8,223,156,0.16),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(11,33,25,0.85),transparent_48%)]"
      />

      <Container className="relative space-y-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <AnimatedReveal>
            <SectionHeader
              eyebrow="Technology Capabilities"
              tone="dark"
              title="Core engineering foundations across every sector"
              description="Our technical stack adapts to each industry's security, integration, and user-experience priorities."
            />
          </AnimatedReveal>

          <AnimatedReveal delay={0.08} className="shrink-0">
            <Button to="/services" variant="outlineOnDark">
              Explore All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </AnimatedReveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_TECH_CAPABILITIES.map((capability, index) => (
            <AnimatedReveal
              key={capability.id}
              delay={Math.min(index * 0.05, 0.25)}
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border-teal bg-surface-teal-elevated p-6 transition-colors hover:border-brand-turquoise/70">
                <div className="space-y-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-turquoise/15 ring-1 ring-brand-turquoise/30">
                    {renderCapabilityIcon(capability.icon)}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#F5F8F6]">
                      {capability.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A7B5AE]">
                      {capability.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-border-teal pt-3.5 text-xs font-medium text-brand-turquoise">
                  {capability.examples}
                </div>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
