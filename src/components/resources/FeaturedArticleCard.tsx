import { ArrowRight, Clock, Sparkles } from 'lucide-react'
import { FEATURED_ARTICLE } from '../../data/resources'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { ResourcePreviewArtwork } from './ResourcePreviewArtwork'

/**
 * Vibrant Featured Article spotlight below the Resources hero.
 */
export function FeaturedArticleCard() {
  return (
    <section
      id="featured-resource"
      className="scroll-mt-24 border-b border-[#D5E6E1] bg-gradient-to-b from-[#E7F9F4] to-white py-14 sm:py-16"
    >
      <Container>
        <AnimatedReveal>
          <article className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-[#9FE8DC] bg-gradient-to-br from-[#F2FBF9] via-white to-[#EBF9F6] shadow-[0_16px_40px_-14px_rgba(2,53,60,0.14)] lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <ResourcePreviewArtwork
                variant={FEATURED_ARTICLE.artwork}
                title={FEATURED_ARTICLE.title}
                className="h-full min-h-[220px] sm:min-h-[240px]"
              />
            </div>

            <div className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-10">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge tone="teal">
                    <Sparkles className="h-3 w-3 text-[#3FD0C9]" aria-hidden="true" />
                    {FEATURED_ARTICLE.guideLabel}
                  </Badge>
                  <Badge tone="turquoise">{FEATURED_ARTICLE.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                    <Clock className="h-3.5 w-3.5 text-[#0B6E4F]" aria-hidden="true" />
                    {FEATURED_ARTICLE.readingTime}
                  </span>
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-[#02353C] sm:text-3xl">
                  {FEATURED_ARTICLE.title}
                </h2>

                <p className="text-base leading-relaxed text-slate-600">
                  {FEATURED_ARTICLE.shortDescription}
                </p>
              </div>

              <div className="mt-7 pt-2">
                <Button
                  to={`/resources/${FEATURED_ARTICLE.slug}`}
                  variant="green"
                  size="lg"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </article>
        </AnimatedReveal>
      </Container>
    </section>
  )
}
