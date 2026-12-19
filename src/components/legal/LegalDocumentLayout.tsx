import { motion } from 'framer-motion'
import { ArrowRight, FileText, Info, Mail, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { LegalPageContent } from '../../data/legal'
import { COMPANY_INFO } from '../../data/site'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'

interface LegalDocumentLayoutProps {
  content: LegalPageContent
  crossLink: { label: string; to: string }
}

/**
 * Azure-inspired legal documentation layout preserving RAADAIL's dark green, emerald, and light surface system.
 */
export function LegalDocumentLayout({
  content,
  crossLink,
}: LegalDocumentLayoutProps) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#0F525C] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] py-14 text-white sm:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_18%,rgba(63,208,201,0.28),transparent_48%)]"
        />
        <Container className="relative space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-4"
          >
            <Badge tone="dark">{content.eyebrow}</Badge>
            <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-5xl">
              {content.title}
            </h1>
            <p className="text-base leading-relaxed text-[#D8F3EE] sm:text-lg">
              {content.subtitle}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3FD0C9]/45 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#C1F6ED] backdrop-blur-xs">
              <ShieldCheck
                className="h-3.5 w-3.5 text-[#3FD0C9]"
                aria-hidden="true"
              />
              <span>{content.statusBadge}</span>
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="bg-[#F5F8F6] py-14 sm:py-18">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Sidebar Navigation & Contact Box */}
            <aside className="min-w-0 space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <Card className="p-6">
                <div className="flex items-center gap-2 font-display text-xs font-semibold tracking-wider text-brand-emerald uppercase">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Contents</span>
                </div>
                <nav
                  aria-label={`${content.title} Sections`}
                  className="mt-4 flex flex-col gap-1.5"
                >
                  {content.sections.map((section) => (
                    <Link
                      key={section.id}
                      to={`#${section.id}`}
                      className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-mint/45 hover:text-brand-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                    >
                      {section.heading}
                    </Link>
                  ))}
                </nav>
              </Card>

              <Card surface="subtle" className="space-y-3 p-6">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-deep-teal uppercase">
                  <Info className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                  <span>Review Notice</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  {content.reviewNotice}
                </p>
              </Card>

              <Card className="space-y-3 border-brand-turquoise/40 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-brand-deep-teal">
                  <Mail className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                  <span>Direct Contact</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  {content.contactPrompt}
                </p>
                <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-brand-emerald underline-offset-2 hover:text-brand-deep-teal hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <span aria-hidden="true" className="text-slate-300">
                    |
                  </span>
                  <Link
                    to={crossLink.to}
                    className="text-brand-deep-teal underline-offset-2 hover:text-brand-emerald hover:underline"
                  >
                    {crossLink.label}
                  </Link>
                </div>
              </Card>
            </aside>

            {/* Legal Clauses */}
            <div className="min-w-0 space-y-6 lg:col-span-8">
              {content.sections.map((section, index) =>
                index === 0 ? (
                  <div key={section.id} id={section.id} className="scroll-mt-24">
                    <Card className="space-y-4 p-6 sm:p-8">
                      <h2 className="text-xl font-bold tracking-tight text-brand-deep-teal sm:text-2xl">
                        {section.heading}
                      </h2>

                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-sm leading-relaxed text-slate-700 sm:text-base"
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

                      {section.notice ? (
                        <p className="rounded-xl border border-brand-turquoise/35 bg-brand-mint/25 px-4 py-3 text-xs leading-relaxed text-brand-deep-teal sm:text-sm">
                          {section.notice}
                        </p>
                      ) : null}
                    </Card>
                  </div>
                ) : (
                  <AnimatedReveal
                    key={section.id}
                    delay={Math.min(index * 0.03, 0.2)}
                  >
                    <div id={section.id} className="scroll-mt-24">
                      <Card className="space-y-4 p-6 sm:p-8">
                        <h2 className="text-xl font-bold tracking-tight text-brand-deep-teal sm:text-2xl">
                          {section.heading}
                        </h2>

                        {section.paragraphs.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="text-sm leading-relaxed text-slate-700 sm:text-base"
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

                        {section.notice ? (
                          <p className="rounded-xl border border-brand-turquoise/35 bg-brand-mint/25 px-4 py-3 text-xs leading-relaxed text-brand-deep-teal sm:text-sm">
                            {section.notice}
                          </p>
                        ) : null}
                      </Card>
                    </div>
                  </AnimatedReveal>
                ),
              )}

              <Card
                surface="teal"
                className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8"
              >
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-white">
                    Manage Preferences or Reach Our Team
                  </h2>
                  <p className="text-sm text-[#C1F6ED]/85">
                    Need to opt out of newsletter communications or discuss a
                    question directly?
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button to="/unsubscribe" variant="outlineDarkEmerald" size="sm">
                    Unsubscribe
                  </Button>
                  <Button to="/contact" variant="onDark" size="sm">
                    Contact Us
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
