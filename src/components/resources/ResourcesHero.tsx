import { ArrowDown, BookOpen } from 'lucide-react'
import {
  RESOURCE_CATEGORIES,
  RESOURCES_HERO_CONTENT,
} from '../../data/resources'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * Deep Teal editorial hero for RAADAIL's Resources page.
 */
export function ResourcesHero() {
  function scrollToResources() {
    const target = document.getElementById(RESOURCES_HERO_CONTENT.ctaTargetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const topics = RESOURCE_CATEGORIES.filter((c) => c !== 'All Resources')

  return (
    <section className="relative overflow-hidden border-b border-border-teal bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(8,223,156,0.16),transparent_48%),radial-gradient(circle_at_12%_86%,rgba(11,33,25,0.9),transparent_45%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <AnimatedReveal className="space-y-6 lg:col-span-7">
            <Badge tone="dark">{RESOURCES_HERO_CONTENT.eyebrow}</Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#F5F8F6] sm:text-5xl lg:leading-[1.12]">
              {RESOURCES_HERO_CONTENT.headline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#A7B5AE] sm:text-lg">
              {RESOURCES_HERO_CONTENT.description}
            </p>

            <div className="pt-2">
              <Button
                type="button"
                onClick={scrollToResources}
                variant="onDark"
                size="lg"
              >
                {RESOURCES_HERO_CONTENT.ctaLabel}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.12} className="lg:col-span-5">
            <div className="rounded-2xl border border-border-teal bg-surface-teal-elevated/90 p-6 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-border-teal pb-3.5">
                <span className="inline-flex items-center gap-2 font-display text-xs font-semibold tracking-wider text-brand-turquoise uppercase">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Knowledge Topics
                </span>
                <span className="text-xs text-[#A7B5AE]">
                  Practical Guides
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg border border-border-teal bg-brand-deep-teal/80 px-3 py-1.5 font-display text-xs font-medium text-brand-mint"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
