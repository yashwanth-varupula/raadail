import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

const BUSINESS_SOLUTIONS = [
  {
    id: 'enterprise-software',
    title: 'Enterprise Business Software',
    description:
      'Replace fragmented spreadsheets with unified internal portals, department dashboards, and audit-ready workflows.',
    ctaLabel: 'Explore Business Software',
    to: '/solutions#enterprise-software',
    image: RAADAIL_VISUALS.cardSoftware,
    alt: 'Unified enterprise software workspace preview',
    accentBorder: 'border-t-[#3FD0C9]',
  },
  {
    id: 'cloud-modernization',
    title: 'Cloud Computing & Modernization',
    description:
      'Move fragile setups to scalable cloud architectures backed by automated backups, staging parity, and predictable uptime.',
    ctaLabel: 'Explore Cloud Solutions',
    to: '/solutions#cloud-modernization',
    image: RAADAIL_VISUALS.cardCloudDevops,
    alt: 'Cloud computing infrastructure and release nodes visual',
    accentBorder: 'border-t-[#2EAF7D]',
  },
  {
    id: 'process-automation',
    title: 'DevOps & Process Automation',
    description:
      'Connect CRM, billing, and customer intake tools through dependable APIs, webhooks, and CI/CD delivery pipelines.',
    ctaLabel: 'Explore Automation',
    to: '/solutions#process-automation',
    image: RAADAIL_VISUALS.cardMobileCommerce,
    alt: 'Automated multi-channel operations and commerce interface visual',
    accentBorder: 'border-t-[#C1F6ED]',
  },
  {
    id: 'ai-solutions',
    title: 'AI & IT Strategy Advisory',
    description:
      'Adopt grounded document triage, knowledge assistants, and clear technology roadmaps with human oversight.',
    ctaLabel: 'Explore AI Solutions',
    to: '/solutions#ai-solutions',
    image: RAADAIL_VISUALS.cardAiConsulting,
    alt: 'Strategic IT advisory and workflow automation visual',
    accentBorder: 'border-t-[#449342]',
  },
] as const

/**
 * Rich Deep-Teal to Lagoon gradient enterprise band featuring 4 vibrant solution cards.
 */
export function BusinessCapabilitiesSection() {
  return (
    <section
      id="business-solutions"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-[#02353C] via-[#044750] to-[#0B6E4F] py-14 text-white sm:py-18 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(63,208,201,0.22),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(68,147,66,0.2),transparent_45%)]"
      />

      <Container className="relative space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <AnimatedReveal className="space-y-2">
            <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.14em] text-[#3FD0C9] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#3FD0C9]" />
              For Business &amp; Operations
            </span>
            <h2 className="text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Technology capabilities built for commercial clarity
            </h2>
          </AnimatedReveal>
          <AnimatedReveal delay={0.05}>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3FD0C9]/45 bg-white/10 px-4 py-2 text-sm font-semibold text-[#C1F6ED] transition-colors hover:bg-[#3FD0C9] hover:text-[#02353C]"
            >
              View all business solutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </AnimatedReveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_SOLUTIONS.map((item, index) => (
            <AnimatedReveal
              key={item.id}
              delay={Math.min(index * 0.05, 0.2)}
              className="h-full"
            >
              <div
                className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#176873] border-t-4 ${item.accentBorder} bg-[#034049]/90 p-5 shadow-[0_14px_34px_-12px_rgba(1,22,26,0.55)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#3FD0C9]`}
              >
                <div className="space-y-4">
                  <div className="overflow-hidden rounded-xl border border-[#1A6B75] bg-white">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={640}
                      height={360}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#D5F3ED]/90">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <Button to={item.to} variant="onDark" size="sm">
                    {item.ctaLabel}
                  </Button>
                </div>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
