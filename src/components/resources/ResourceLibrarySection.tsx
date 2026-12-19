import { ArrowRight, BookOpen, Clock } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RESOURCE_CATEGORIES,
  RESOURCE_LIBRARY_ARTICLES,
} from '../../data/resources'
import type { ResourceCategory } from '../../types/resources'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { ResourcePreviewArtwork } from './ResourcePreviewArtwork'

const ARTICLE_ACCENTS = [
  { bar: 'from-[#02353C] to-[#065A63]', pill: 'bg-[#E6F4F6] text-[#02353C] border-[#02353C]/25' },
  { bar: 'from-[#0B6E4F] to-[#2EAF7D]', pill: 'bg-[#E7F9F1] text-[#0B6E4F] border-[#2EAF7D]/45' },
  { bar: 'from-[#065A63] to-[#3FD0C9]', pill: 'bg-[#E6FAFA] text-[#065A63] border-[#3FD0C9]/55' },
  { bar: 'from-[#449342] to-[#2EAF7D]', pill: 'bg-[#ECF8EC] text-[#2F6E2E] border-[#449342]/45' },
] as const

/**
 * Colour-coded filterable library of practical software engineering and digital strategy guides.
 */
export function ResourceLibrarySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ResourceCategory>('All Resources')

  const visibleArticles =
    selectedCategory === 'All Resources'
      ? RESOURCE_LIBRARY_ARTICLES
      : RESOURCE_LIBRARY_ARTICLES.filter(
          (article) => article.category === selectedCategory,
        )

  return (
    <section
      id="resource-library"
      className="scroll-mt-24 border-b border-[#D5E6E1] bg-white py-16 sm:py-20"
    >
      <Container className="space-y-10">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Resource Library"
            title="Practical guides for technical and business leaders"
            description="Filter by topic to explore foundational guides on web architecture, mobile apps, AI automation, cloud readiness, and software engineering."
          />
        </AnimatedReveal>

        {/* Pill Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter resources by category"
          className="flex w-full flex-wrap items-center gap-2 border-b border-[#DCE8E5] pb-4 sm:gap-2.5"
        >
          {RESOURCE_CATEGORIES.map((category) => {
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

        {/* Articles Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article, index) => {
            const style = ARTICLE_ACCENTS[index % ARTICLE_ACCENTS.length]
            return (
              <AnimatedReveal
                key={article.slug}
                delay={Math.min(index * 0.04, 0.24)}
                className="h-full"
              >
                <article
                  id={article.anchorId}
                  className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-[#CBEBE4] bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-[#2EAF7D] hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${style.bar}`}
                  />
                  <ResourcePreviewArtwork
                    variant={article.artwork}
                    title={article.title}
                  />

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${style.pill}`}
                        >
                          {article.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                          <Clock className="h-3.5 w-3.5 text-[#0B6E4F]" aria-hidden="true" />
                          {article.readingTime}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold leading-snug text-[#02353C] transition-colors group-hover:text-[#0B6E4F]">
                        {article.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-600">
                        {article.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                        <BookOpen className="h-3.5 w-3.5 text-[#02353C]" aria-hidden="true" />
                        {article.guideLabel}
                      </span>

                      <Link
                        to={`/resources/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E4F] transition-colors hover:text-[#02353C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#02353C]"
                      >
                        <span>Read More</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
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
