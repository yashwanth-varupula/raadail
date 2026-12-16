import { ArrowRight, MapPin } from 'lucide-react'
import { ABOUT_HERO_CONTENT } from '../../data/about'
import { COMPANY_INFO } from '../../data/site'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * Corporate Deep Teal hero for RAADAIL's About Us page.
 */
export function AboutHero() {
  return (
    <section className="relative overflow-hidden border-b border-border-teal bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(8,223,156,0.16),transparent_48%),radial-gradient(circle_at_12%_86%,rgba(11,33,25,0.9),transparent_45%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <AnimatedReveal className="space-y-6 lg:col-span-7">
            <Badge tone="dark">{ABOUT_HERO_CONTENT.eyebrow}</Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#F5F8F6] sm:text-5xl lg:leading-[1.12]">
              {ABOUT_HERO_CONTENT.headline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#A7B5AE] sm:text-lg">
              {ABOUT_HERO_CONTENT.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button to={ABOUT_HERO_CONTENT.primaryCta.to} variant="onDark" size="lg">
                {ABOUT_HERO_CONTENT.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to={ABOUT_HERO_CONTENT.secondaryCta.to}
                variant="outlineOnDark"
                size="lg"
              >
                {ABOUT_HERO_CONTENT.secondaryCta.label}
              </Button>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.12} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-border-teal bg-surface-teal-elevated/90 p-6 shadow-2xl backdrop-blur-sm sm:p-7">
              <svg
                aria-hidden="true"
                viewBox="0 0 360 190"
                fill="none"
                className="mb-5 w-full rounded-xl border border-border-teal bg-brand-deep-teal/80"
              >
                <defs>
                  <linearGradient id="about-arc" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#08DF9C" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#0B6E4F" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                <circle
                  cx="180"
                  cy="95"
                  r="64"
                  stroke="url(#about-arc)"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="180"
                  cy="95"
                  r="36"
                  stroke="#08DF9C"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <circle cx="180" cy="95" r="9" fill="#08DF9C" />
                <circle cx="116" cy="95" r="5" fill="#0B6E4F" />
                <circle cx="244" cy="95" r="5" fill="#C1F6ED" />
                <circle cx="180" cy="31" r="4" fill="#C1F6ED" />
                <circle cx="180" cy="159" r="4" fill="#0B6E4F" />
              </svg>

              <div className="space-y-2">
                <div className="font-display text-sm font-bold text-[#F5F8F6]">
                  {COMPANY_INFO.fullName}
                </div>
                <p className="text-xs leading-relaxed text-[#A7B5AE]">
                  Transforming Ideas Into Impact through practical software, cloud,
                  automation, and digital business solutions.
                </p>
                <div className="flex items-center gap-2 pt-2 text-xs font-medium text-brand-turquoise">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.location}</span>
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  )
}
