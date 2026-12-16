import { ArrowRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SAMPLE_RESOURCES_DATA } from '../../data/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

/**
 * Sample technical editorial cards clearly labeled as preview content pending publication approval.
 */
export function ResourcesSection() {
  return (
    <section
      id="resources"
      className="scroll-mt-24 bg-surface-canvas py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <AnimatedReveal>
            <SectionHeader
              eyebrow="Resources & Insights"
              title="Practical technology guides for growing businesses"
              description="Explore clear educational perspectives on digital transformation, practical AI adoption, and cloud readiness designed to help leaders make informed decisions."
            />
          </AnimatedReveal>
          <AnimatedReveal delay={0.08} className="shrink-0">
            <Button to="/resources" variant="outline">
              All resources
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </AnimatedReveal>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SAMPLE_RESOURCES_DATA.map((article, index) => (
            <AnimatedReveal key={article.id} delay={index * 0.08}>
              <Card interactive className="group flex h-full flex-col justify-between p-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge tone="emerald">{article.category}</Badge>
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      <BookOpen className="h-3 w-3 text-brand-deep-teal" aria-hidden="true" />
                      {article.statusBadge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold leading-snug text-brand-deep-teal transition-colors group-hover:text-brand-emerald">
                    {article.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-border-subtle pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {article.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md bg-surface-subtle px-2 py-1 text-[11px] font-medium text-slate-600"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={article.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep-teal transition-colors hover:text-brand-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                  >
                    Read article
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Card>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
