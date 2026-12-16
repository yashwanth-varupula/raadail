import {
  ArrowDown,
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
import { SERVICES_CATALOG, SERVICES_HERO_CONTENT } from '../../data/services'
import type { ServiceIconName } from '../../types/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function ServicePracticeIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: ServiceIconName
  className?: string
}) {
  switch (icon) {
    case 'globe':
      return <Globe className={className} aria-hidden="true" />
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />
    case 'code':
      return <Code2 className={className} aria-hidden="true" />
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />
    case 'cloud':
      return <Cloud className={className} aria-hidden="true" />
    case 'workflow':
      return <Workflow className={className} aria-hidden="true" />
    case 'palette':
      return <Palette className={className} aria-hidden="true" />
    case 'shoppingBag':
      return <ShoppingBag className={className} aria-hidden="true" />
    case 'compass':
      return <Compass className={className} aria-hidden="true" />
  }
}

/**
 * Azure-inspired Deep Teal hero section for RAADAIL's Services page.
 */
export function ServicesHero() {
  function scrollToOverview() {
    const target = document.getElementById(SERVICES_HERO_CONTENT.secondaryCta.targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-border-teal bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(8,223,156,0.16),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(11,33,25,0.9),transparent_45%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <AnimatedReveal className="space-y-6 lg:col-span-7">
            <Badge tone="dark">{SERVICES_HERO_CONTENT.eyebrow}</Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#F5F8F6] sm:text-5xl lg:leading-[1.12]">
              {SERVICES_HERO_CONTENT.headline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#A7B5AE] sm:text-lg">
              {SERVICES_HERO_CONTENT.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                to={SERVICES_HERO_CONTENT.primaryCta.to}
                variant="onDark"
                size="lg"
              >
                {SERVICES_HERO_CONTENT.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                onClick={scrollToOverview}
                variant="outlineOnDark"
                size="lg"
              >
                {SERVICES_HERO_CONTENT.secondaryCta.label}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.12} className="lg:col-span-5">
            <div className="rounded-2xl border border-border-teal bg-surface-teal-elevated/90 p-5 shadow-2xl backdrop-blur-sm sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-border-teal pb-3">
                <span className="font-display text-xs font-semibold tracking-wider text-brand-turquoise uppercase">
                  Nine Service Areas
                </span>
                <span className="text-xs text-[#A7B5AE]">
                  3 Integrated Categories
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {SERVICES_CATALOG.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="group flex items-center gap-2.5 rounded-xl border border-border-teal bg-brand-deep-teal/75 px-3 py-2.5 text-left transition-colors hover:border-brand-turquoise/70 hover:bg-brand-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-teal-elevated text-brand-turquoise">
                      <ServicePracticeIcon icon={item.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 font-display text-xs leading-tight font-semibold text-[#F5F8F6] group-hover:text-brand-turquoise">
                      {item.shortLabel}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
