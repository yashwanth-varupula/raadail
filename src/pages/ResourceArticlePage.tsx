import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PageShell } from '../components/layout/PageShell'
import { ResourcePreviewArtwork } from '../components/resources/ResourcePreviewArtwork'
import { CtaBand } from '../components/sections/CtaBand'
import { Badge } from '../components/ui/Badge'
import { Container } from '../components/ui/Container'
import { getArticleBySlug, getRelatedArticles } from '../data/resources'
import { usePageMetadata } from '../hooks/usePageMetadata'

/**
 * Dedicated full-article reading view for RAADAIL technical and strategy guides.
 */
export function ResourceArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getArticleBySlug(slug) : undefined

  usePageMetadata(
    article
      ? `${article.title} | RAADAIL Resources`
      : 'Resources | RAADAIL – IT Services & Business Solutions',
    article
      ? article.shortDescription
      : 'Technology guides and practical business perspectives from RAADAIL – IT Services & Business Solutions.',
    { ogType: article ? 'article' : 'website' },
  )

  if (!article) {
    return <Navigate to="/resources" replace />
  }

  const relatedArticles = getRelatedArticles(article.slug, article.category, 3)

  return (
    <PageShell>
      {/* Article Header */}
      <section className="border-b border-border-teal bg-brand-deep-teal py-12 text-[#F5F8F6] sm:py-16">
        <Container className="max-w-4xl space-y-6">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-brand-mint transition-colors hover:text-brand-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Resources</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone="dark">{article.category}</Badge>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#17382B] bg-[#0B2119] px-3 py-1 text-xs font-medium text-brand-mint">
              <BookOpen className="h-3.5 w-3.5 text-brand-turquoise" aria-hidden="true" />
              {article.guideLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A7B5AE]">
              <Clock className="h-3.5 w-3.5 text-brand-turquoise" aria-hidden="true" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F8F6] sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            {article.title}
          </h1>

          <p className="text-base leading-relaxed text-[#A7B5AE] sm:text-lg">
            {article.shortDescription}
          </p>
        </Container>
      </section>

      {/* Article Body */}
      <article className="bg-white py-12 sm:py-16">
        <Container className="max-w-3xl space-y-10">
          <div className="overflow-hidden rounded-2xl border border-border-subtle shadow-[var(--shadow-card)]">
            <ResourcePreviewArtwork
              variant={article.artwork}
              title={article.title}
              className="aspect-[16/8]"
            />
          </div>

          <p className="border-l-4 border-brand-emerald pl-5 text-lg leading-relaxed font-medium text-brand-deep-teal">
            {article.introduction}
          </p>

          <div className="space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-brand-deep-teal">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-slate-700"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="space-y-2.5 rounded-2xl border border-border-subtle bg-surface-subtle p-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-emerald"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          {/* Key Takeaways */}
          <aside className="rounded-2xl border border-brand-turquoise/45 bg-gradient-to-br from-[#F2FBF7] to-[#F5F8F6] p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold text-brand-deep-teal">
              Key Takeaways
            </h2>
            <ul className="mt-4 space-y-3">
              {article.keyTakeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="flex items-start gap-3 text-sm leading-relaxed font-medium text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                    aria-hidden="true"
                  />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="border-t border-border-subtle pt-6">
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep-teal transition-colors hover:text-brand-emerald"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all Resources</span>
            </Link>
          </div>
        </Container>
      </article>

      {/* Related Articles */}
      <section className="border-t border-border-subtle bg-[#F5F8F6] py-14 sm:py-16">
        <Container className="space-y-8">
          <h2 className="text-2xl font-bold tracking-tight text-brand-deep-teal">
            Related Technical Guides
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedArticles.map((related) => (
              <article
                key={related.slug}
                className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-turquoise/75"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="mint">{related.category}</Badge>
                    <span className="text-xs font-medium text-slate-500">
                      {related.readingTime}
                    </span>
                  </div>
                  <h3 className="text-base font-bold leading-snug text-brand-deep-teal group-hover:text-brand-emerald">
                    {related.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {related.shortDescription}
                  </p>
                </div>

                <div className="mt-5 border-t border-border-subtle pt-4">
                  <Link
                    to={`/resources/${related.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep-teal hover:text-brand-emerald"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        headline="Have a Technology Challenge?"
        description="Let's explore how the right technology can help move your business forward."
        ctaLabel="Talk to Our Team"
      />
    </PageShell>
  )
}
