import { ArrowRight, BookOpen, Clock } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RESOURCE_CATEGORIES,
  RESOURCE_LIBRARY_ARTICLES,
} from '../../data/resources'
import type { ResourceCategory } from '../../types/resources'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { ResourcePreviewArtwork } from './ResourcePreviewArtwork'

/**
 * Filterable library of eight practical software engineering and digital strategy guides.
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
      className="scroll-mt-24 border-b border-border-subtle bg-[#F5F8F6] py-16 sm:py-20"
    >
      <Container className="space-y-10">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Resource Library"
            title="Practical guides for technical and business leaders"
            description="Filter by topic to explore foundational guides on web architecture, mobile apps, AI automation, cloud readiness, and software engineering."
          />
        </AnimatedReveal>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter resources by category"
          className="flex flex-wrap gap-2"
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

        {/* Articles Grid */}
        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article, index) => (
            <AnimatedReveal
              key={article.slug}
              delay={Math.min(index * 0.04, 0.24)}
              className="h-full"
            >
              <article
                id={article.anchorId}
                className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-turquoise/75 hover:shadow-[var(--shadow-card-hover)]"
              >
                <ResourcePreviewArtwork
                  variant={article.artwork}
                  title={article.title}
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="mint">{article.category}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.readingTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold leading-snug text-brand-deep-teal transition-colors group-hover:text-brand-emerald">
                      {article.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-slate-600">
                      {article.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <BookOpen className="h-3.5 w-3.5 text-brand-deep-teal" aria-hidden="true" />
                      {article.guideLabel}
                    </span>

                    <Link
                      to={`/resources/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep-teal transition-colors hover:text-brand-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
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
          ))}
        </div>
      </Container>
    </section>
  )
}
