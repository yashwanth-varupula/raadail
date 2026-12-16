import {
  ArrowRight,
  Cloud,
  Code2,
  Compass,
  Globe,
  Palette,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { SERVICES_DATA } from '../../data/home'
import type { ServiceIconName } from '../../types/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

function renderServiceIcon(icon: ServiceIconName) {
  const iconClass = 'h-5 w-5 text-brand-deep-teal'
  switch (icon) {
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />
    case 'smartphone':
      return <Smartphone className={iconClass} aria-hidden="true" />
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />
    case 'cloud':
      return <Cloud className={iconClass} aria-hidden="true" />
    case 'workflow':
      return <Workflow className={iconClass} aria-hidden="true" />
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />
    case 'shoppingBag':
      return <ShoppingBag className={iconClass} aria-hidden="true" />
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />
  }
}

/**
 * Nine-card enterprise IT and business services showcase on a crisp white canvas.
 */
export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-y border-border-subtle bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <AnimatedReveal>
            <SectionHeader
              eyebrow="Core IT & Business Services"
              title="Comprehensive IT services built around business growth"
              description="From custom software, web and mobile development to cloud computing, automation, design, and IT consulting—delivered cleanly under one roof."
            />
          </AnimatedReveal>
          <AnimatedReveal delay={0.08} className="shrink-0">
            <Button to="/services" variant="outline">
              Explore all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </AnimatedReveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((service, index) => (
            <AnimatedReveal key={service.id} delay={Math.min(index * 0.04, 0.28)}>
              <Card
                interactive
                className="group flex h-full flex-col justify-between p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mint/70 transition-colors group-hover:bg-brand-turquoise/35">
                      {renderServiceIcon(service.icon)}
                    </div>
                    <Badge tone="mint">{service.category}</Badge>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-deep-teal">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-border-subtle pt-4">
                  <div className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    {service.capabilityTag}
                  </div>
                  <Link
                    to={service.to}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-emerald transition-colors hover:text-brand-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                  >
                    Explore capability
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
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
