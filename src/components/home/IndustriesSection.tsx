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
import { INDUSTRIES_DATA } from '../../data/home'
import type { IndustryIconName } from '../../types/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

function renderIndustryIcon(icon: IndustryIconName, className = 'h-5 w-5') {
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
 * Interactive Deep Teal industries explorer inspired by enterprise cloud solution switchers.
 */
export function IndustriesSection() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES_DATA[0].id)
  const activeIndustry =
    INDUSTRIES_DATA.find((item) => item.id === selectedId) ?? INDUSTRIES_DATA[0]

  return (
    <section
      id="industries"
      className="relative scroll-mt-24 overflow-hidden bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(8,223,156,0.16),transparent_48%)]"
      />

      <Container className="relative space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Industries & Business Solutions"
            tone="dark"
            title="Technology solutions tailored to how your industry operates"
            description="Select a sector below to see how RAADAIL combines custom software, cloud platforms, portals, and workflow automation for real business outcomes."
          />
        </AnimatedReveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Industry Selector */}
          <div
            role="tablist"
            aria-label="Industries served by RAADAIL"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {INDUSTRIES_DATA.map((industry) => {
              const isSelected = industry.id === activeIndustry.id
              return (
                <button
                  key={industry.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(industry.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise ${
                    isSelected
                      ? 'border-brand-turquoise bg-surface-teal-elevated text-[#F5F8F6] shadow-md'
                      : 'border-border-teal bg-brand-deep-teal/60 text-[#A7B5AE] hover:border-brand-turquoise/50 hover:bg-surface-teal-elevated/70 hover:text-[#F5F8F6]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                        isSelected
                          ? 'bg-brand-turquoise/20 text-brand-turquoise'
                          : 'bg-white/5 text-[#A7B5AE]'
                      }`}
                    >
                      {renderIndustryIcon(industry.icon, 'h-4 w-4')}
                    </span>
                    <span className="font-display text-sm font-semibold sm:text-base">
                      {industry.name}
                    </span>
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform ${
                      isSelected ? 'translate-x-0.5 text-brand-turquoise' : 'opacity-40'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>

          {/* Active Industry Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="rounded-2xl border border-border-teal bg-surface-teal-elevated p-7 shadow-xl sm:p-9"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-turquoise/15 text-brand-turquoise ring-1 ring-brand-turquoise/30">
                    {renderIndustryIcon(activeIndustry.icon, 'h-5 w-5')}
                  </span>
                  <span className="font-display text-xs font-semibold tracking-wider text-brand-turquoise uppercase">
                    {activeIndustry.name} Solutions
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#F5F8F6] sm:text-3xl">
                  {activeIndustry.headline}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A7B5AE] sm:text-base">
                  {activeIndustry.summary}
                </p>

                <div className="mt-7 border-t border-border-teal pt-6">
                  <div className="text-xs font-semibold tracking-wider text-brand-mint/75 uppercase">
                    Key Implementation Focus
                  </div>
                  <ul className="mt-4 space-y-3">
                    {activeIndustry.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-sm text-[#F5F8F6]/95"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-turquoise/15 text-brand-turquoise">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button to={`/industries#${activeIndustry.id}`} variant="green">
                    Explore {activeIndustry.name}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button to="/contact" variant="outlineDarkEmerald">
                    Discuss Your Workflow
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  )
}
