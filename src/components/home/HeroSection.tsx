import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, MessageSquare } from 'lucide-react'
import { useRef } from 'react'
import { HERO_CONTENT } from '../../data/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { HeroArchitectureGraphic } from './HeroArchitectureGraphic'

/**
 * Azure-inspired enterprise hero section with smooth scroll-linked exit transition.
 */
export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const exitOpacity = useTransform(scrollYProgress, [0.45, 1], [1, 0.45])
  const exitScale = useTransform(scrollYProgress, [0.45, 1], [1, 0.99])

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-[#17382B] bg-[#050B09] py-16 text-[#F5F8F6] sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(8,223,156,0.14),transparent_48%),radial-gradient(circle_at_82%_45%,rgba(11,33,25,0.95),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(8,223,156,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,223,156,0.055)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { opacity: exitOpacity, scale: exitScale }
        }
        className="relative will-change-transform"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <AnimatedReveal className="space-y-6 lg:col-span-6">
              <Badge tone="darkEmerald">{HERO_CONTENT.eyebrow}</Badge>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#F5F8F6] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                Technology That{' '}
                <span className="text-[#08DF9C]">Moves Your Business Forward</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#F5F8F6]/85 sm:text-lg">
                {HERO_CONTENT.description}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button
                  to={HERO_CONTENT.primaryCta.to}
                  variant="green"
                  size="lg"
                  className="shadow-[0_0_24px_-6px_rgba(8,223,156,0.55)]"
                >
                  {HERO_CONTENT.primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to={HERO_CONTENT.secondaryCta.to}
                  variant="outlineDarkEmerald"
                  size="lg"
                >
                  <MessageSquare
                    className="h-4 w-4 text-[#08DF9C]"
                    aria-hidden="true"
                  />
                  {HERO_CONTENT.secondaryCta.label}
                </Button>
              </div>
            </AnimatedReveal>

            <div className="lg:col-span-6">
              <HeroArchitectureGraphic />
            </div>
          </div>
        </Container>
      </motion.div>
    </section>
  )
}
