import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import { SERVICES_DATA } from '../../data/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

type ServiceFilter =
  | 'Featured'
  | 'Development'
  | 'Cloud & Automation'
  | 'Consulting & Design'

const FILTER_TABS: ServiceFilter[] = [
  'Featured',
  'Development',
  'Cloud & Automation',
  'Consulting & Design',
]

function getServiceCardVisual(id: string): { src: string; alt: string } {
  switch (id) {
    case 'custom-software':
    case 'web-development':
      return {
        src: RAADAIL_VISUALS.cardSoftware,
        alt: 'Modern business software and web portal dashboard setup',
      }
    case 'mobile-development':
    case 'ecommerce':
      return {
        src: RAADAIL_VISUALS.cardMobileCommerce,
        alt: 'Mobile app and digital e-commerce storefront visual',
      }
    case 'cloud-computing':
    case 'devops-automation':
      return {
        src: RAADAIL_VISUALS.cardCloudDevops,
        alt: 'Cloud computing infrastructure and automated deployment pipeline visual',
      }
    default:
      return {
        src: RAADAIL_VISUALS.cardAiConsulting,
        alt: 'AI automation, IT consulting, and UI/UX workflow visual',
      }
  }
}

function getCategoryTheme(category: string) {
  switch (category) {
    case 'Development':
      return {
        stripe: 'from-[#02353C] via-[#065A63] to-[#3FD0C9]',
        pill: 'bg-[#E6FAF7] text-[#02353C] border-[#3FD0C9]/60',
      }
    case 'Cloud & Automation':
      return {
        stripe: 'from-[#0B6E4F] via-[#2EAF7D] to-[#3FD0C9]',
        pill: 'bg-[#E7F9F1] text-[#0B6E4F] border-[#2EAF7D]/55',
      }
    default:
      return {
        stripe: 'from-[#449342] via-[#2EAF7D] to-[#C1F6ED]',
        pill: 'bg-[#ECF8EC] text-[#2F6E2E] border-[#449342]/45',
      }
  }
}

const FEATURED_IDS = new Set([
  'custom-software',
  'web-development',
  'cloud-computing',
  'it-consulting',
])

/**
 * Colour-coded 4-column image-led services discovery showcase with category filters.
 */
export function ServicesSection() {
  const [selectedFilter, setSelectedFilter] = useState<ServiceFilter>('Featured')

  const displayedServices =
    selectedFilter === 'Featured'
      ? SERVICES_DATA.filter((item) => FEATURED_IDS.has(item.id))
      : SERVICES_DATA.filter((item) => item.category === selectedFilter)

  return (
    <section
      id="services"
      className="scroll-mt-20 bg-[#F4FAF8] py-14 sm:py-18 lg:py-20"
    >
      <Container className="space-y-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <AnimatedReveal>
            <SectionHeader
              eyebrow="Core IT & Digital Services"
              title="Capabilities designed around real business growth"
              description="Explore our nine approved services across software, web and mobile delivery, cloud computing, automation, design, and IT consulting."
            />
          </AnimatedReveal>
          <AnimatedReveal delay={0.05} className="shrink-0">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#CBEBE4] bg-white px-4 py-2 text-sm font-semibold text-[#02353C] shadow-2xs transition-colors hover:border-[#2EAF7D] hover:bg-[#E7F9F4] hover:text-[#0B6E4F]"
            >
              View all 9 services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </AnimatedReveal>
        </div>

        {/* Vibrant Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter featured services by category"
          className="flex w-full flex-wrap items-center gap-2 border-b border-[#D5E6E1] pb-4 sm:gap-2.5"
        >
          {FILTER_TABS.map((tab) => {
            const active = selectedFilter === tab
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(tab)}
                className={`min-h-[40px] max-w-full rounded-full px-3.5 py-2 text-center text-xs leading-snug font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9] sm:px-4 sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-[#02353C] to-[#0B6E4F] text-white shadow-sm'
                    : 'border border-[#DCE8E5] bg-white text-[#475569] hover:border-[#2EAF7D] hover:bg-[#EBF9F6] hover:text-[#02353C]'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        {/* Image-Led Colour-Accented Card Grid */}
        <div
          className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${
            displayedServices.length === 2
              ? 'lg:grid-cols-2'
              : displayedServices.length === 3
                ? 'lg:grid-cols-3'
                : 'lg:grid-cols-4'
          }`}
        >
          {displayedServices.map((service) => {
            const visual = getServiceCardVisual(service.id)
            const catTheme = getCategoryTheme(service.category)
            return (
              <Card
                key={service.id}
                interactive
                className="group relative flex h-full flex-col justify-between overflow-hidden p-0"
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-r ${catTheme.stripe}`}
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl border border-[#DCE8E5] bg-[#EBF9F6]">
                      <img
                        src={visual.src}
                        alt={visual.alt}
                        width={640}
                        height={360}
                        className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    <div className="space-y-2">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 font-display text-[11px] font-bold tracking-wide uppercase ${catTheme.pill}`}
                      >
                        {service.category}
                      </span>
                      <h3 className="text-lg font-bold tracking-tight text-[#02353C]">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-2">
                    <Button to={service.to} variant="primary" size="sm">
                      Explore {service.title.split(' ')[0]}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
