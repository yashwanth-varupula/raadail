import { ArrowRight, Sparkles } from 'lucide-react'
import { COMPANY_INFO } from '../../data/site'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

interface CtaBandProps {
  headline: string
  description: string
  ctaLabel: string
  ctaTo?: string
}

/**
 * Vibrant Deep-Teal to Lagoon-Emerald executive CTA banner nested above the footer.
 */
export function CtaBand({
  headline,
  description,
  ctaLabel,
  ctaTo = '/contact',
}: CtaBandProps) {
  return (
    <section className="bg-gradient-to-b from-white to-[#EEF9F6] py-14 sm:py-16">
      <Container>
        <AnimatedReveal className="relative overflow-hidden rounded-2xl border border-[#14656F] bg-gradient-to-r from-[#02353C] via-[#065761] to-[#0B6E4F] p-5 text-white shadow-[0_20px_50px_-14px_rgba(2,53,60,0.42)] sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#3FD0C9]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#2EAF7D]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(193,246,237,0.16),transparent_52%)]"
          />

          <div className="relative flex flex-col items-start justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center">
            <div className="min-w-0 max-w-2xl space-y-3">
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-[#3FD0C9]/40 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#C1F6ED] uppercase sm:rounded-full">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#3FD0C9]" aria-hidden="true" />
                <span>{COMPANY_INFO.officialTagline}</span>
              </div>
              <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {headline}
              </h2>
              <p className="text-base leading-relaxed text-[#D8F3EE]">
                {description}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Button to={ctaTo} variant="onDark" size="lg">
                {ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  )
}
