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
 * Reusable inner-page hero header with vibrant Deep Teal to Ocean-Emerald gradient backdrop.
 */
export function PageIntro({
  eyebrow,
  title,
  description,
  primaryCtaLabel = 'Contact Us',
  primaryCtaTo = '/contact',
}: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#0F525C] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(63,208,201,0.28),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(46,175,125,0.22),transparent_45%)]"
      />
      <Container className="relative">
        <AnimatedReveal immediate className="max-w-3xl space-y-5">
          <Badge tone="dark">{eyebrow}</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="text-base leading-relaxed text-[#D5F3ED] sm:text-lg">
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
