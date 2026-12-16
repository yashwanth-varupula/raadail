import { ArrowRight, MapPin } from 'lucide-react'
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
 * Reusable Deep Teal conversion CTA band for inner RAADAIL pages.
 */
export function CtaBand({
  headline,
  description,
  ctaLabel,
  ctaTo = '/contact',
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-[#17382B] bg-[#0B2119] py-16 text-[#F5F8F6] sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(8,223,156,0.2),transparent_48%),radial-gradient(circle_at_bottom_right,rgba(193,246,237,0.14),transparent_48%)]"
      />

      <Container className="relative">
        <AnimatedReveal className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#17382B] bg-[#050B09]/90 p-8 shadow-2xl backdrop-blur-sm sm:p-10 lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-2xl space-y-3.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-turquoise uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{COMPANY_INFO.location}</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#F5F8F6] sm:text-4xl">
              {headline}
            </h2>
            <p className="text-base leading-relaxed text-[#A7B5AE]">
              {description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Button to={ctaTo} variant="onDark" size="lg">
              {ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  )
}
