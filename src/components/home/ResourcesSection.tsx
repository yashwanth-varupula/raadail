import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SAMPLE_RESOURCES_DATA } from '../../data/home'
import { FEATURED_ARTICLE, RESOURCE_LIBRARY_ARTICLES } from '../../data/resources'
import { ResourcePreviewArtwork } from '../resources/ResourcePreviewArtwork'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const HOME_ARTWORK_BY_ROUTE = new Map([
  [
    `/resources/${FEATURED_ARTICLE.slug}`,
    FEATURED_ARTICLE.artwork,
  ],
  ...RESOURCE_LIBRARY_ARTICLES.map(
    (item) => [`/resources/${item.slug}`, item.artwork] as const,
  ),
])

const RESOURCE_BADGE_COLORS = [
  'bg-[#E6FAF7] text-[#02353C] border-[#3FD0C9]/55',
  'bg-[#E7F9F1] text-[#0B6E4F] border-[#2EAF7D]/55',
  'bg-[#ECF8EC] text-[#2F6E2E] border-[#449342]/45',
] as const

/**
 * Lagoon-tinted Resources & Insights band with colourful category artwork cards.
 */
export function ResourcesSection() {
  return (
    <section
      id="resources"
      className="scroll-mt-20 border-t border-[#D3EBE5] bg-gradient-to-b from-[#EDF8F5] to-white py-14 sm:py-18 lg:py-20"
    >
      <Container className="space-y-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <AnimatedReveal>
            <SectionHeader
              eyebrow="Resources & Insights"
              title="Practical technology guides for growing businesses"
              description="Read structured educational articles covering digital transformation, practical AI adoption, and cloud readiness."
            />
          </AnimatedReveal>
          <AnimatedReveal delay={0.05} className="shrink-0">
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#CBEBE4] bg-white px-4 py-2 text-sm font-semibold text-[#02353C] shadow-2xs transition-colors hover:border-[#2EAF7D] hover:bg-[#02353C] hover:text-white"
            >
              Browse all resources
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </AnimatedReveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_RESOURCES_DATA.map((article, index) => {
            const artworkVariant =
              HOME_ARTWORK_BY_ROUTE.get(article.to) ?? 'transformation'
            const badgeClass =
              RESOURCE_BADGE_COLORS[index % RESOURCE_BADGE_COLORS.length]
            return (
              <AnimatedReveal key={article.id} delay={index * 0.06} className="h-full">
                <Card
                  interactive
                  className="group flex h-full flex-col justify-between bg-white p-5"
                >
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl border border-[#CBEBE4]">
                      <ResourcePreviewArtwork
                        variant={artworkVariant}
                        title={article.title}
                        className="aspect-[16/9]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-display font-bold tracking-wider uppercase ${badgeClass}`}
                      >
                        {article.category}
                      </span>
                      <span className="font-medium text-slate-500">{article.statusBadge}</span>
                    </div>

                    <h3 className="text-lg font-bold leading-snug text-[#02353C] group-hover:text-[#0B6E4F]">
                      {article.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    <Button to={article.to} variant="primary" size="sm">
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </Card>
              </AnimatedReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
