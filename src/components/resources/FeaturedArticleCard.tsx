import { ArrowRight, Clock, Sparkles } from 'lucide-react'
import { FEATURED_ARTICLE } from '../../data/resources'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { ResourcePreviewArtwork } from './ResourcePreviewArtwork'

/**
 * Prominent Featured Article spotlight below the Resources hero.
 */
export function FeaturedArticleCard() {
  return (
    <section
      id="featured-resource"
      className="scroll-mt-24 border-b border-border-subtle bg-white py-14 sm:py-16"
    >
      <Container>
        <AnimatedReveal>
          <article className="grid items-stretch overflow-hidden rounded-3xl border border-brand-turquoise/45 bg-gradient-to-br from-[#F4FCF9] via-white to-white shadow-[var(--shadow-card)] lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ResourcePreviewArtwork
                variant={FEATURED_ARTICLE.artwork}
                title={FEATURED_ARTICLE.title}
                className="h-full min-h-[240px]"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6 lg:p-10">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge tone="teal">
                    <Sparkles className="h-3 w-3 text-brand-turquoise" aria-hidden="true" />
                    {FEATURED_ARTICLE.guideLabel}
                  </Badge>
                  <Badge tone="mint">{FEATURED_ARTICLE.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {FEATURED_ARTICLE.readingTime}
                  </span>
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight text-brand-deep-teal sm:text-3xl">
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
