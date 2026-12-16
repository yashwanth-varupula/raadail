import { Layers } from 'lucide-react'
import { useState } from 'react'
import { CONCEPT_PROJECTS, WORK_FILTER_CATEGORIES } from '../../data/work'
import type { WorkCategory } from '../../types/work'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { ConceptPreviewArtwork } from './ConceptPreviewArtwork'

/**
 * Filterable showcase of clearly labeled concept demonstrations across RAADAIL's core capabilities.
 */
export function WorkShowcaseSection() {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((project) => project.category === selectedCategory)

  return (
    <section
      id="project-showcase"
      className="scroll-mt-24 border-b border-border-subtle bg-[#F5F8F6] py-16 sm:py-20"
    >
      <Container className="space-y-10">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Concept Showcase"
            title="Concept demonstrations built to show how we engineer"
            description="Every card below is an original concept demonstration illustrating RAADAIL's architectural approach across web, mobile, AI automation, and enterprise systems."
          />
        </AnimatedReveal>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter concept projects by capability"
          className="flex flex-wrap gap-2"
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
                className={`rounded-full border px-3.5 py-1.5 font-display text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise sm:text-sm ${
                  isSelected
                    ? 'border-brand-deep-teal bg-brand-deep-teal text-white shadow-xs'
                    : 'border-border-subtle bg-white text-slate-600 hover:border-brand-turquoise hover:text-brand-deep-teal'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Concept Cards Grid */}
        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <AnimatedReveal
              key={project.id}
              delay={Math.min(index * 0.05, 0.25)}
              className="h-full"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-turquoise/75 hover:shadow-[var(--shadow-card-hover)]">
                <ConceptPreviewArtwork
                  variant={project.previewVariant}
                  title={project.title}
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="mint">{project.category}</Badge>
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                        <Layers className="h-3 w-3 text-brand-deep-teal" aria-hidden="true" />
                        {project.label}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-lg font-bold leading-snug text-brand-deep-teal">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-border-subtle pt-4">
                    <div className="text-xs font-semibold text-brand-emerald">
                      {project.architectureHighlight}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border-subtle bg-surface-subtle px-2 py-0.5 text-[11px] font-semibold text-brand-deep-teal"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
