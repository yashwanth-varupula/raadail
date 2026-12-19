import { ArrowRight, Check, Sparkles } from 'lucide-react'
import type { ServiceDetailData } from '../../types/services'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { ServicePracticeIcon } from './ServicesHero'

interface ServiceDetailBlockProps {
  service: ServiceDetailData
  positionIndex: number
}

/**
 * Detailed enterprise specification block for an individual RAADAIL service practice.
 */
export function ServiceDetailBlock({
  service,
  positionIndex,
}: ServiceDetailBlockProps) {
  const isAlternateSurface = positionIndex % 2 === 1
  const flipColumns = positionIndex % 2 === 1

  return (
    <section
      id={service.id}
      className={`scroll-mt-24 border-b border-[#DCE8E5] py-16 sm:py-20 ${
        isAlternateSurface
          ? 'bg-gradient-to-b from-[#E9F9F4] via-[#F2FBF9] to-white'
          : 'bg-white'
      }`}
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative & CTA Column */}
          <AnimatedReveal
            className={`space-y-6 lg:col-span-5 ${
              flipColumns ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#02353C] to-[#0B6E4F] text-[#C1F6ED] shadow-sm">
                <ServicePracticeIcon icon={service.icon} className="h-5 w-5" />
              </span>
              <Badge tone="turquoise">{service.category}</Badge>
              <Badge tone="emerald">Service {service.index}</Badge>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-[#02353C] sm:text-3xl lg:text-4xl">
                {service.title}
              </h2>
              <p className="font-display text-base font-semibold text-[#0B6E4F]">
                {service.tagline}
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                {service.description}
              </p>
            </div>

            {/* Solution Focus */}
            <div className="space-y-2.5 pt-1">
              <div className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Solution Scope &amp; Platforms
              </div>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold text-[#02353C] ${
                      isAlternateSurface
                        ? 'border-[#BCEBE1] bg-white'
                        : 'border-[#CBEBE4] bg-[#EBF9F6]'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Button to="/contact" variant="green" size="lg">
                {service.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </AnimatedReveal>

          {/* Capabilities & Business Benefits Card */}
          <AnimatedReveal
            delay={0.08}
            className={`lg:col-span-7 ${
              flipColumns ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <div className="overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[0_12px_32px_-12px_rgba(2,53,60,0.12)]">
              <div
                aria-hidden="true"
                className="h-1.5 w-full bg-gradient-to-r from-[#02353C] via-[#2EAF7D] to-[#3FD0C9]"
              />
              <div className="space-y-6 p-5 sm:space-y-7 sm:p-9">
                <div className="rounded-xl border border-[#145C66] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] p-5 text-white sm:p-6">
                  <div className="flex items-center gap-2 font-display text-xs font-semibold tracking-wider text-[#3FD0C9] uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-[#3FD0C9]" aria-hidden="true" />
                    <span>Business Benefits</span>
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E6FAF5]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3FD0C9]"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-xs font-semibold tracking-wider text-[#0B6E4F] uppercase">
                    Key Capabilities
                  </h3>
                  <ul className="mt-4 space-y-3.5">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-start gap-3 text-sm font-medium text-[#02353C] sm:text-[15px]"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF9F6] text-[#449342]">
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
