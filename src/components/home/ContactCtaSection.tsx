import { ArrowRight, MapPin } from 'lucide-react'
import { COMPANY_INFO } from '../../data/site'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * Conversion-focused enterprise CTA band anchored to RAADAIL's Visakhapatnam team.
 */
export function ContactCtaSection() {
  return (
    <section
      id="contact-cta"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#17382B] bg-[#0B2119] py-16 text-[#F5F8F6] sm:py-20"
    >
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
              Have a Project in Mind?
            </h2>
            <p className="text-base leading-relaxed text-[#A7B5AE]">
              Share your business goals or technology requirements with our team
              in Visakhapatnam. We will schedule a focused discovery conversation
              to map out solutions, timelines, and practical next steps.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Button to="/contact" variant="green" size="lg">
              Contact Our Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  )
}
