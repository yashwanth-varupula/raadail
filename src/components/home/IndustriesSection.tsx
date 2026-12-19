import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  Check,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  Store,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import { INDUSTRIES_DATA } from '../../data/home'
import type { IndustryIconName } from '../../types/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const INDUSTRY_ACCENTS: Record<
  string,
  { grad: string; tint: string; badge: string; dot: string }
> = {
  education: {
    grad: 'from-[#02353C] to-[#0A7075]',
    tint: 'border-[#3FD0C9]/55 bg-gradient-to-br from-[#F0FCFA] via-white to-[#E7F9F4]',
    badge: 'bg-[#0A7075] text-white',
    dot: 'text-[#0A7075]',
  },
  healthcare: {
    grad: 'from-[#0B6E4F] to-[#2EAF7D]',
    tint: 'border-[#2EAF7D]/55 bg-gradient-to-br from-[#EDFBF4] via-white to-[#E4F8EF]',
    badge: 'bg-[#0B6E4F] text-white',
    dot: 'text-[#2EAF7D]',
  },
  retail: {
    grad: 'from-[#449342] to-[#2EAF7D]',
    tint: 'border-[#449342]/45 bg-gradient-to-br from-[#EFF9EE] via-white to-[#E7F7EB]',
    badge: 'bg-[#449342] text-white',
    dot: 'text-[#449342]',
  },
  finance: {
    grad: 'from-[#02353C] to-[#054A54]',
    tint: 'border-[#02353C]/35 bg-gradient-to-br from-[#EDF6F7] via-white to-[#E6F4F5]',
    badge: 'bg-[#02353C] text-[#C1F6ED]',
    dot: 'text-[#02353C]',
  },
  manufacturing: {
    grad: 'from-[#065A63] to-[#2EAF7D]',
    tint: 'border-[#065A63]/45 bg-gradient-to-br from-[#EAF8F7] via-white to-[#E2F5F2]',
    badge: 'bg-[#065A63] text-white',
    dot: 'text-[#065A63]',
  },
  'real-estate': {
    grad: 'from-[#0E7490] to-[#3FD0C9]',
    tint: 'border-[#3FD0C9]/55 bg-gradient-to-br from-[#ECF9FC] via-white to-[#E5F7F8]',
    badge: 'bg-[#0E7490] text-white',
    dot: 'text-[#0E7490]',
  },
  'travel-hospitality': {
    grad: 'from-[#15803D] to-[#3FD0C9]',
    tint: 'border-[#2EAF7D]/50 bg-gradient-to-br from-[#ECFBF3] via-white to-[#E6F9F6]',
    badge: 'bg-[#15803D] text-white',
    dot: 'text-[#15803D]',
  },
}

function renderIndustryIcon(icon: IndustryIconName, className = 'h-4 w-4') {
  switch (icon) {
    case 'graduationCap':
      return <GraduationCap className={className} aria-hidden="true" />
    case 'heartPulse':
      return <HeartPulse className={className} aria-hidden="true" />
    case 'store':
      return <Store className={className} aria-hidden="true" />
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />
    case 'factory':
      return <Factory className={className} aria-hidden="true" />
    case 'building2':
      return <Building2 className={className} aria-hidden="true" />
    case 'plane':
      return <Plane className={className} aria-hidden="true" />
  }
}

/**
 * Interactive Industries explorer giving each sector a coordinated RAADAIL brand accent colour.
 */
export function IndustriesSection() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES_DATA[0].id)
  const activeIndustry =
    INDUSTRIES_DATA.find((item) => item.id === selectedId) ?? INDUSTRIES_DATA[0]
  const activeAccent =
    INDUSTRY_ACCENTS[activeIndustry.id] ?? INDUSTRY_ACCENTS.education

  return (
    <section
      id="industries"
      className="scroll-mt-20 bg-gradient-to-b from-[#F4FAF8] to-white py-14 sm:py-18 lg:py-20"
    >
      <Container className="space-y-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <AnimatedReveal>
            <SectionHeader
              eyebrow="Industries We Serve"
              title="Technology tailored to how each industry operates"
              description="Select a sector to preview how RAADAIL structures digital portals, automation, and reliable data systems for sector-specific workflows."
            />
          </AnimatedReveal>
          <AnimatedReveal delay={0.05} className="shrink-0">
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#CBEBE4] bg-white px-4 py-2 text-sm font-semibold text-[#02353C] shadow-2xs transition-colors hover:border-[#2EAF7D] hover:bg-[#E7F9F4] hover:text-[#0B6E4F]"
            >
              Explore all 9 industries
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </AnimatedReveal>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div
            role="tablist"
            aria-label="Industries served by RAADAIL"
            className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {INDUSTRIES_DATA.map((industry) => {
              const isSelected = industry.id === activeIndustry.id
              const accent = INDUSTRY_ACCENTS[industry.id] ?? INDUSTRY_ACCENTS.education
              return (
                <button
                  key={industry.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(industry.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9] ${
                    isSelected
                      ? `border-transparent bg-gradient-to-r ${accent.grad} text-white shadow-[0_10px_24px_-8px_rgba(2,53,60,0.4)]`
                      : 'border-[#DCE8E5] bg-white text-[#26383B] hover:border-[#2EAF7D] hover:bg-[#EBF9F6] hover:text-[#02353C]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : `bg-gradient-to-br ${accent.grad} text-white shadow-2xs`
                      }`}
                    >
                      {renderIndustryIcon(industry.icon)}
                    </span>
                    <span className="font-display text-sm font-semibold sm:text-[15px]">
                      {industry.name}
                    </span>
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform ${
                      isSelected ? 'translate-x-0.5 text-[#C1F6ED]' : 'text-[#2EAF7D]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>

          <div className="min-w-0 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="h-full"
              >
                <div
                  className={`flex h-full flex-col justify-between overflow-hidden rounded-2xl border shadow-[0_14px_34px_-12px_rgba(2,53,60,0.12)] ${activeAccent.tint}`}
                >
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${activeAccent.grad}`}
                  />
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                        <div className="min-w-0 space-y-2.5 sm:col-span-7">
                          <span
                            className={`inline-block rounded-full px-3 py-0.5 font-display text-[11px] font-bold tracking-[0.12em] uppercase ${activeAccent.badge}`}
                          >
                            {activeIndustry.name} Solutions
                          </span>
                          <h3 className="text-xl font-bold leading-snug text-[#02353C] sm:text-2xl">
                            {activeIndustry.headline}
                          </h3>
                          <p className="text-sm leading-relaxed text-slate-600">
                            {activeIndustry.summary}
                          </p>
                        </div>

                        <div className="min-w-0 overflow-hidden rounded-xl border border-[#CBEBE4] bg-white p-1 shadow-xs sm:col-span-5">
                          <img
                            src={RAADAIL_VISUALS.cardIndustries}
                            alt={`${activeIndustry.name} digital workflow visual`}
                            width={560}
                            height={315}
                            className="aspect-[16/10] w-full rounded-lg object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>

                      <div className="border-t border-[#DCE8E5] pt-5">
                        <div className="text-xs font-bold tracking-wider text-[#02353C]/75 uppercase">
                          Key Implementation Focus
                        </div>
                        <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-1">
                          {activeIndustry.focusAreas.map((area) => (
                            <li
                              key={area}
                              className="flex items-start gap-2.5 text-sm font-medium text-[#162629]"
                            >
                              <span
                                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white shadow-2xs ${activeAccent.dot}`}
                              >
                                <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                              </span>
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
                      <Button to={`/industries#${activeIndustry.id}`} variant="primary">
                        Explore {activeIndustry.name}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button to="/contact" variant="outline">
                        Discuss Your Workflow
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  )
}
