import { Layers } from 'lucide-react'
import { useState } from 'react'
import { CONCEPT_PROJECTS, WORK_FILTER_CATEGORIES } from '../../data/work'
import type { WorkCategory } from '../../types/work'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { ConceptPreviewArtwork } from './ConceptPreviewArtwork'

const PROJECT_STRIPES = [
  'from-[#02353C] to-[#3FD0C9]',
  'from-[#0B6E4F] to-[#2EAF7D]',
  'from-[#449342] to-[#3FD0C9]',
  'from-[#0E7490] to-[#3FD0C9]',
  'from-[#0F766E] to-[#2EAF7D]',
] as const

/**
 * Vibrant filterable showcase of clearly labeled concept demonstrations across RAADAIL's core capabilities.
 */
export function WorkShowcaseSection() {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((project) => project.category === selectedCategory)

  const featuredSpotlight =
    selectedCategory === 'All' ? filteredProjects[0] : null
  const remainingProjects =
    selectedCategory === 'All' ? filteredProjects.slice(1) : filteredProjects

  return (
    <section
      id="project-showcase"
      className="scroll-mt-24 border-b border-[#D5E6E1] bg-white py-16 sm:py-20"
    >
      <Container className="space-y-10">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Concept Showcase"
            title="Concept demonstrations built to show how we engineer"
            description="Every card below is an original concept demonstration illustrating RAADAIL's architectural approach across web, mobile, AI automation, and enterprise systems."
          />
        </AnimatedReveal>

        {/* Pill Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter concept projects by capability"
          className="flex w-full flex-wrap items-center gap-2 border-b border-[#DCE8E5] pb-4 sm:gap-2.5"
        >
          {WORK_FILTER_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] max-w-full rounded-full px-3.5 py-2 text-center font-display text-xs leading-snug font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9] sm:px-4 sm:text-sm ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#02353C] to-[#0B6E4F] text-white shadow-sm'
                    : 'border border-[#DCE8E5] bg-[#F4FAF8] text-slate-600 hover:border-[#2EAF7D] hover:bg-[#E7F9F4] hover:text-[#02353C]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Featured Lead Spotlight when viewing All */}
        {featuredSpotlight ? (
          <AnimatedReveal>
            <article className="overflow-hidden rounded-2xl border border-[#145C66] bg-gradient-to-br from-[#02353C] via-[#044750] to-[#0B6E4F] text-white shadow-[0_18px_46px_-14px_rgba(2,53,60,0.38)] lg:grid lg:grid-cols-12">
              <div className="lg:col-span-6">
                <ConceptPreviewArtwork
                  variant={featuredSpotlight.previewVariant}
                  title={featuredSpotlight.title}
                />
              </div>

              <div className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:col-span-6 lg:p-9">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-gradient-to-r from-[#3FD0C9] to-[#2EAF7D] px-3 py-0.5 text-[11px] font-bold text-[#02353C]">
                      {featuredSpotlight.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#3FD0C9]/45 bg-white/10 px-3 py-0.5 text-[11px] font-medium text-[#C1F6ED]">
                      <Layers className="h-3 w-3 text-[#3FD0C9]" aria-hidden="true" />
                      {featuredSpotlight.label}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
                    {featuredSpotlight.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-[#D8F3EE] sm:text-base">
                    {featuredSpotlight.description}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-[#186A75] pt-5">
                  <div className="text-xs font-semibold text-[#3FD0C9]">
                    {featuredSpotlight.architectureHighlight}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {featuredSpotlight.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#3FD0C9]/35 bg-[#02353C]/70 px-2.5 py-1 text-[11px] font-semibold text-[#C1F6ED]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </AnimatedReveal>
        ) : null}

        {/* Concept Cards Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {remainingProjects.map((project, index) => {
            const stripe = PROJECT_STRIPES[index % PROJECT_STRIPES.length]
            return (
              <AnimatedReveal
                key={project.id}
                delay={Math.min(index * 0.05, 0.25)}
                className="h-full"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-[#2EAF7D] hover:shadow-[var(--shadow-card-hover)]">
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${stripe}`}
                  />
                  <ConceptPreviewArtwork
                    variant={project.previewVariant}
                    title={project.title}
                  />

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#3FD0C9]/55 bg-[#E7F9F4] px-2.5 py-0.5 text-[11px] font-bold text-[#0B6E4F]">
                          {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#DCE8E5] bg-[#F4FAF8] px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                          <Layers className="h-3 w-3 text-[#02353C]" aria-hidden="true" />
                          {project.label}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-lg font-bold leading-snug text-[#02353C]">
                          {project.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
                      <div className="text-xs font-semibold text-[#0B6E4F]">
                        {project.architectureHighlight}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#DCE8E5] bg-[#F4FAF8] px-2 py-0.5 text-[11px] font-semibold text-[#02353C]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </AnimatedReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
