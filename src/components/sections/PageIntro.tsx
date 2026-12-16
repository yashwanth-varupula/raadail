import { ArrowRight } from 'lucide-react'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

interface PageIntroProps {
  eyebrow: string
  title: string
  description: string
  primaryCtaLabel?: string
  primaryCtaTo?: string
}

/**
 * Reusable inner-page hero header following RAADAIL's Azure-inspired grid rhythm.
 */
export function PageIntro({
  eyebrow,
  title,
  description,
  primaryCtaLabel = 'Contact Us',
  primaryCtaTo = '/contact',
}: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border-teal bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(8,223,156,0.18),transparent_48%)]"
      />
      <Container className="relative">
        <AnimatedReveal className="max-w-3xl space-y-5">
          <Badge tone="dark">{eyebrow}</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F8F6] sm:text-5xl">
            {title}
          </h1>
          <p className="text-base leading-relaxed text-[#A7B5AE] sm:text-lg">
            {description}
          </p>
          <div className="pt-2">
            <Button to={primaryCtaTo} variant="onDark">
              {primaryCtaLabel}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  )
}
