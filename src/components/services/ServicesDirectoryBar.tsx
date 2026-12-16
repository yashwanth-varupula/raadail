import { ArrowDownRight } from 'lucide-react'
import { SERVICE_CATEGORIES, SERVICES_CATALOG } from '../../data/services'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { ServicePracticeIcon } from './ServicesHero'

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  Development:
    'Tailored business software, websites, mobile applications, and digital commerce built around your customers and operations.',
  'Cloud & Automation':
    'Scalable cloud computing, automated release pipelines, and practical AI workflows that reduce manual work and improve reliability.',
  'Consulting & Design':
    'Strategic IT consulting and user-centered design helping organizations plan wisely and deliver intuitive experiences.',
}

/**
 * Categorized services directory allowing visitors to explore Development, Cloud & Automation, and Consulting & Design.
 */
export function ServicesDirectoryBar() {
  return (
    <section
      id="services-overview"
      className="scroll-mt-24 border-b border-border-subtle bg-[#F5F8F6] py-14 sm:py-16"
    >
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Services Overview"
            title="Organized around how your business builds, scales, and operates"
            description="Browse our nine approved service areas across three clear categories—from product development and cloud operations to strategic IT consulting."
          />
        </AnimatedReveal>

        <div className="space-y-10">
          {SERVICE_CATEGORIES.map((category) => {
            const categoryServices = SERVICES_CATALOG.filter(
              (item) => item.category === category,
            )

            return (
              <div key={category} className="space-y-5">
                <div className="flex flex-col justify-between gap-2 border-b border-border-subtle pb-3 sm:flex-row sm:items-end">
                  <div className="space-y-1">
                    <Badge tone="emerald">{category}</Badge>
                    <p className="text-sm text-slate-600">
                      {CATEGORY_DESCRIPTIONS[category]}
                    </p>
                  </div>
                </div>

                <div
                  className={`grid gap-4 sm:grid-cols-2 ${
                    categoryServices.length >= 4
                      ? 'lg:grid-cols-4'
                      : categoryServices.length === 3
                        ? 'lg:grid-cols-3'
                        : 'lg:grid-cols-2'
                  }`}
                >
                  {categoryServices.map((service, index) => (
                    <AnimatedReveal
                      key={service.id}
                      delay={Math.min(index * 0.04, 0.2)}
                    >
                      <a
                        href={`#${service.id}`}
                        className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-turquoise/75 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-mint/70 text-brand-deep-teal transition-colors group-hover:bg-brand-turquoise/35">
                            <ServicePracticeIcon
                              icon={service.icon}
                              className="h-5 w-5"
                            />
                          </span>
                          <span className="font-display text-xs font-bold text-slate-400 group-hover:text-brand-emerald">
                            {service.index}
                          </span>
                        </div>

                        <div className="mt-4 space-y-1.5">
                          <h2 className="font-display text-base font-bold text-brand-deep-teal">
                            {service.title}
                          </h2>
                          <p className="text-xs leading-relaxed text-slate-600">
                            {service.tagline}
                          </p>
                        </div>

                        <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-emerald group-hover:text-brand-deep-teal">
                          <span>Explore business benefits</span>
                          <ArrowDownRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </div>
                      </a>
                    </AnimatedReveal>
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
