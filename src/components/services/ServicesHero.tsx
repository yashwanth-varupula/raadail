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
import { Link } from 'react-router-dom'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import { SERVICES_CATALOG, SERVICES_HERO_CONTENT } from '../../data/services'
import type { ServiceIconName } from '../../types/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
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
 * Vibrant Deep-Teal to Lagoon gradient split hero for RAADAIL's Services page.
 */
export function ServicesHero() {
  function scrollToOverview() {
    const target = document.getElementById(
      SERVICES_HERO_CONTENT.secondaryCta.targetId,
    )
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-[#0F525C] bg-gradient-to-br from-[#02353C] via-[#054E58] to-[#0B6E4F] py-14 text-white sm:py-18 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(63,208,201,0.3),transparent_48%),radial-gradient(circle_at_10%_88%,rgba(46,175,125,0.24),transparent_45%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <AnimatedReveal immediate className="space-y-5 lg:col-span-6">
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-[#3FD0C9]/50 bg-white/10 px-3 py-1.5 text-xs leading-snug font-semibold tracking-wide text-[#C1F6ED] backdrop-blur-xs sm:rounded-full sm:px-3.5 sm:py-1">
              {SERVICES_HERO_CONTENT.eyebrow}
            </span>

            <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              Technology Solutions Built Around{' '}
              <span className="bg-gradient-to-r from-[#C1F6ED] via-[#3FD0C9] to-[#6EE7B7] bg-clip-text text-transparent">
                Your Business
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#D8F3EE] sm:text-lg">
              {SERVICES_HERO_CONTENT.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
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

          <AnimatedReveal immediate delay={0.08} className="space-y-4 lg:col-span-6">
            <div className="rounded-2xl bg-gradient-to-tr from-[#3FD0C9]/65 via-[#2EAF7D]/45 to-[#C1F6ED]/70 p-1.5 shadow-[0_24px_60px_-16px_rgba(1,22,26,0.65)]">
              <div className="overflow-hidden rounded-[13px] bg-white">
                <img
                  src={RAADAIL_VISUALS.cardSoftware}
                  alt="RAADAIL software, web, cloud, and consulting workstation showcase"
                  width={1200}
                  height={675}
                  className="aspect-[16/9] w-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {SERVICES_CATALOG.map((item) => (
                <Link
                  key={item.id}
                  to={`#${item.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#3FD0C9]/40 bg-[#03444D]/85 px-3 py-1.5 text-xs font-semibold text-[#C1F6ED] transition-colors hover:border-[#3FD0C9] hover:bg-[#3FD0C9] hover:text-[#02353C]"
                >
                  <ServicePracticeIcon
                    icon={item.icon}
                    className="h-3.5 w-3.5 text-[#3FD0C9]"
                  />
                  <span>{item.shortLabel}</span>
                </Link>
              ))}
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
