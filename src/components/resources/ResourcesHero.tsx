import { ArrowDown, BookOpen } from 'lucide-react'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import {
  RESOURCE_CATEGORIES,
  RESOURCES_HERO_CONTENT,
} from '../../data/resources'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * Rich Deep-Teal to Lagoon gradient editorial hero for RAADAIL's Resources page.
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
    <section className="relative overflow-hidden border-b border-[#0F525C] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] py-14 text-white sm:py-18 lg:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_20%,rgba(63,208,201,0.3),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(68,147,66,0.24),transparent_46%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <AnimatedReveal immediate className="space-y-5 lg:col-span-6">
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-[#3FD0C9]/50 bg-white/10 px-3 py-1.5 font-display text-xs leading-snug font-bold tracking-[0.12em] text-[#C1F6ED] uppercase backdrop-blur-xs sm:rounded-full sm:px-3.5 sm:py-1">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#3FD0C9]" aria-hidden="true" />
              <span>{RESOURCES_HERO_CONTENT.eyebrow}</span>
            </span>

            <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Insights That Move{' '}
              <span className="bg-gradient-to-r from-[#C1F6ED] via-[#3FD0C9] to-[#6EE7B7] bg-clip-text text-transparent">
                Technology Forward.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#D8F3EE] sm:text-lg">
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

          <AnimatedReveal immediate delay={0.1} className="lg:col-span-6">
            <div className="rounded-2xl bg-gradient-to-tr from-[#3FD0C9]/65 via-[#2EAF7D]/45 to-[#C1F6ED]/70 p-1.5 shadow-[0_24px_60px_-16px_rgba(1,22,26,0.65)]">
              <div className="overflow-hidden rounded-[13px] bg-white">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EBF9F6]">
                  <img
                    src={RAADAIL_VISUALS.heroCloudAi}
                    alt="RAADAIL cloud computing, architecture, and practical AI resources"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="font-display text-xs font-bold tracking-wider text-[#02353C] uppercase">
                      Knowledge Topics
                    </span>
                    <span className="rounded-full bg-[#EBF9F6] px-2.5 py-0.5 text-xs font-semibold text-[#0B6E4F]">
                      Practical Guides
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-[#CBEBE4] bg-[#F4FAF8] px-3 py-1 font-display text-xs font-semibold text-[#02353C]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
