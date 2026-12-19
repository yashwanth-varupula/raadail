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
  const cls = 'h-5 w-5 text-[#02353C]'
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
 * Rich Deep-Teal to Lagoon gradient band explaining how RAADAIL supports sectors across six technologies.
 */
export function TechnologyCapabilitiesSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#02353C] via-[#044750] to-[#0B6E4F] py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_16%,rgba(63,208,201,0.22),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(68,147,66,0.2),transparent_45%)]"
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
            <Button to="/services" variant="onDark">
              Explore All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </AnimatedReveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_TECH_CAPABILITIES.map((capability, index) => (
            <AnimatedReveal
              key={capability.id}
              delay={Math.min(index * 0.05, 0.25)}
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#186A75] bg-[#034049]/90 p-6 shadow-[0_12px_28px_-10px_rgba(1,22,26,0.5)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#3FD0C9]">
                <div className="space-y-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#3FD0C9] to-[#2EAF7D] shadow-xs">
                    {renderCapabilityIcon(capability.icon)}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {capability.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D5F3ED]/90">
                      {capability.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#145C66] pt-3.5 text-xs font-semibold text-[#3FD0C9]">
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
