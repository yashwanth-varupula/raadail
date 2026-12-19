import { ArrowRight, Layers, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import { SERVICE_CATEGORIES, SERVICES_CATALOG } from '../../data/services'
import type { ServiceCategoryName } from '../../types/services'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { ServicePracticeIcon } from './ServicesHero'

const CATEGORY_DESCRIPTIONS: Record<ServiceCategoryName, string> = {
  Development:
    'Tailored business software, websites, mobile applications, and digital commerce built around your customers and operations.',
  'Cloud & Automation':
    'Scalable cloud computing, automated release pipelines, and practical AI workflows that reduce manual work and improve reliability.',
  'Consulting & Design':
    'Strategic IT consulting and user-centered design helping organizations plan wisely and deliver intuitive experiences.',
}

const CATEGORY_VISUAL_THEMES: Record<
  ServiceCategoryName,
  { bar: string; badge: string; iconBg: string }
> = {
  Development: {
    bar: 'from-[#02353C] via-[#065A63] to-[#3FD0C9]',
    badge: 'bg-[#E6FAF7] text-[#02353C] border-[#3FD0C9]/55',
    iconBg: 'from-[#02353C] to-[#065A63]',
  },
  'Cloud & Automation': {
    bar: 'from-[#0B6E4F] via-[#2EAF7D] to-[#3FD0C9]',
    badge: 'bg-[#E7F9F1] text-[#0B6E4F] border-[#2EAF7D]/55',
    iconBg: 'from-[#0B6E4F] to-[#2EAF7D]',
  },
  'Consulting & Design': {
    bar: 'from-[#449342] via-[#2EAF7D] to-[#C1F6ED]',
    badge: 'bg-[#ECF8EC] text-[#2F6E2E] border-[#449342]/45',
    iconBg: 'from-[#449342] to-[#2EAF7D]',
  },
}

function getServicePreviewImage(id: string): string {
  switch (id) {
    case 'custom-software':
    case 'web-development':
      return RAADAIL_VISUALS.cardSoftware
    case 'mobile-development':
    case 'ecommerce':
      return RAADAIL_VISUALS.cardMobileCommerce
    case 'cloud-computing':
    case 'devops-automation':
      return RAADAIL_VISUALS.cardCloudDevops
    default:
      return RAADAIL_VISUALS.cardAiConsulting
  }
}

/**
 * Interactive colour-coded services showcase with image-led directory cards.
 */
export function ServicesDirectoryBar() {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategoryName>(
    'All',
  )

  const visibleCategories =
    activeCategory === 'All'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat === activeCategory)

  return (
    <section
      id="services-overview"
      className="scroll-mt-20 border-b border-[#D5E6E1] bg-[#F4FAF8] py-14 sm:py-18"
    >
      <Container className="space-y-8 sm:space-y-10">
        <div className="space-y-6">
          <AnimatedReveal>
            <SectionHeader
              eyebrow="Services Overview"
              title="Organized around how your business builds, scales, and operates"
              description="Filter by category or select any service below to explore detailed business benefits, capabilities, and engagement scope."
            />
          </AnimatedReveal>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex w-full flex-wrap items-center gap-2 border-b border-[#D5E6E1] pb-4 sm:gap-2.5"
          >
            {(['All', ...SERVICE_CATEGORIES] as const).map((tab) => {
              const selected = activeCategory === tab
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(tab)}
                  className={`min-h-[40px] max-w-full rounded-full px-3.5 py-2 text-center text-xs leading-snug font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9] sm:px-4 sm:text-sm ${
                    selected
                      ? 'bg-gradient-to-r from-[#02353C] to-[#0B6E4F] text-white shadow-sm'
                      : 'border border-[#DCE8E5] bg-white text-[#475569] hover:border-[#2EAF7D] hover:bg-[#EBF9F6] hover:text-[#02353C]'
                  }`}
                >
                  {tab}
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-12">
          {visibleCategories.map((category) => {
            const items = SERVICES_CATALOG.filter(
              (item) => item.category === category,
            )
            const catStyle = CATEGORY_VISUAL_THEMES[category]

            return (
              <div key={category} className="space-y-5">
                <div className="flex flex-col justify-between gap-2 border-b border-[#D5E6E1] pb-3 sm:flex-row sm:items-end">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-[0.12em] text-[#0B6E4F] uppercase">
                      {category === 'Development' ? (
                        <Layers className="h-3.5 w-3.5 text-[#2EAF7D]" aria-hidden="true" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5 text-[#2EAF7D]" aria-hidden="true" />
                      )}
                      {category}
                    </span>
                    <p className="text-sm text-slate-600">
                      {CATEGORY_DESCRIPTIONS[category]}
                    </p>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                    items.length >= 4
                      ? 'lg:grid-cols-4'
                      : items.length === 3
                        ? 'lg:grid-cols-3'
                        : 'lg:grid-cols-2'
                  }`}
                >
                  {items.map((service) => (
                    <Card
                      key={service.id}
                      interactive
                      className="group flex h-full flex-col justify-between overflow-hidden bg-white p-0"
                    >
                      <div
                        aria-hidden="true"
                        className={`h-1.5 w-full bg-gradient-to-r ${catStyle.bar}`}
                      />
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div className="space-y-4">
                          <div className="overflow-hidden rounded-xl border border-[#DCE8E5] bg-[#EBF9F6]">
                            <img
                              src={getServicePreviewImage(service.id)}
                              alt={`${service.title} preview visual`}
                              width={640}
                              height={360}
                              className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              loading="lazy"
                              decoding="async"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r ${catStyle.iconBg} px-2 py-0.5 text-xs font-bold text-white`}
                            >
                              <ServicePracticeIcon
                                icon={service.icon}
                                className="h-3.5 w-3.5"
                              />
                              {service.index}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${catStyle.badge}`}
                            >
                              {service.category}
                            </span>
                          </div>

                          <div className="space-y-1.5">
                            <h2 className="text-lg font-bold text-[#02353C]">
                              {service.title}
                            </h2>
                            <p className="text-sm leading-relaxed text-slate-600">
                              {service.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 pt-2">
                          <Button
                            to={`/services#${service.id}`}
                            variant="primary"
                            size="sm"
                          >
                            View Details
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
