import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

interface HeroSlide {
  id: string
  badge: string
  headlineLead: string
  headlineAccent: string
  description: string
  primaryCta: { label: string; to: string }
  secondaryCta: { label: string; to: string }
  image: string
  imageAlt: string
  surfaceClass: string
  highlights: readonly string[]
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'business-technology',
    badge: 'IT Services & Business Solutions',
    headlineLead: 'Technology That Moves ',
    headlineAccent: 'Your Business Forward',
    description:
      'We partner with growing organizations to deliver custom software, web and mobile applications, UI/UX design, e-commerce, and IT consulting tailored to real business outcomes.',
    primaryCta: { label: 'Explore Services', to: '/services' },
    secondaryCta: { label: 'Talk to Our Team', to: '/contact' },
    image: RAADAIL_VISUALS.heroPlatform,
    imageAlt:
      'RAADAIL enterprise web and tablet dashboard visual on a luminous mint and white backdrop',
    surfaceClass:
      'bg-gradient-to-br from-[#02353C] via-[#054E58] to-[#0B6E4F]',
    highlights: ['Software & Web', 'Mobile & E-commerce', 'UI/UX & Consulting'],
  },
  {
    id: 'cloud-automation',
    badge: 'Transforming Ideas Into Impact.',
    headlineLead: 'Cloud Computing, DevOps & ',
    headlineAccent: 'Practical AI Automation',
    description:
      'Modernize operations end to end with dependable cloud foundations, automated release pipelines, system integrations, and grounded AI workflows built for daily reliability.',
    primaryCta: { label: 'Explore Solutions', to: '/solutions' },
    secondaryCta: { label: 'Discuss Your Project', to: '/contact' },
    image: RAADAIL_VISUALS.heroCloudAi,
    imageAlt:
      'RAADAIL cloud infrastructure, automation workflow nodes, and enterprise interface visual',
    surfaceClass:
      'bg-gradient-to-br from-[#022E35] via-[#065A63] to-[#1A7A5E]',
    highlights: ['Cloud Architecture', 'CI/CD & DevOps', 'AI Workflows'],
  },
]

/**
 * Vibrant Deep-Teal to Lagoon-Emerald hero carousel with geometric overlays and high-contrast controls.
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      return
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [isPaused, prefersReducedMotion])

  const slide = HERO_SLIDES[activeIndex]

  function handlePrev() {
    setIsPaused(true)
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    )
  }

  function handleNext() {
    setIsPaused(true)
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
  }

  return (
    <section
      aria-label="Featured Highlights"
      className="relative border-b border-[#CBEBE4] bg-[#EBF9F6]"
    >
      <div className={`relative overflow-hidden transition-colors duration-500 ${slide.surfaceClass}`}>
        {/* Geometric Pattern & Ambient Brand Blooms */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(63,208,201,0.34),transparent_46%),radial-gradient(circle_at_12%_86%,rgba(46,175,125,0.28),transparent_45%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(193, 246, 237, 0.75) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <Container className="relative py-10 sm:py-16 lg:py-20">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="min-w-0 space-y-5 lg:col-span-5">
                <span className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-[#3FD0C9]/50 bg-white/10 px-3 py-1.5 text-xs leading-snug font-semibold tracking-wide text-[#C1F6ED] backdrop-blur-xs sm:rounded-full sm:px-3.5 sm:py-1">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#3FD0C9]" aria-hidden="true" />
                  <span>{slide.badge}</span>
                </span>

                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
                  {slide.headlineLead}
                  <span className="bg-gradient-to-r from-[#C1F6ED] via-[#3FD0C9] to-[#6EE7B7] bg-clip-text text-transparent">
                    {slide.headlineAccent}
                  </span>
                </h1>

                <p className="max-w-lg text-[15px] leading-relaxed text-[#D8F3EE] sm:text-base">
                  {slide.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {slide.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#3FD0C9]/30 bg-[#02353C]/55 px-2.5 py-1 text-xs font-medium text-[#C1F6ED]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button to={slide.primaryCta.to} variant="onDark" size="lg">
                    {slide.primaryCta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    to={slide.secondaryCta.to}
                    variant="outlineOnDark"
                    size="lg"
                  >
                    <MessageSquare
                      className="h-4 w-4 text-[#3FD0C9]"
                      aria-hidden="true"
                    />
                    {slide.secondaryCta.label}
                  </Button>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <div className="relative rounded-2xl bg-gradient-to-tr from-[#3FD0C9]/65 via-[#2EAF7D]/45 to-[#C1F6ED]/70 p-1.5 shadow-[0_26px_65px_-16px_rgba(1,22,26,0.65)]">
                  <div className="overflow-hidden rounded-[13px] bg-white">
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      width={1280}
                      height={720}
                      className="aspect-[16/9] w-full object-cover"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </div>

      {/* Coordinated Mint Carousel Controls Bar */}
      <div className="bg-gradient-to-r from-[#E7F9F4] via-[#F2FBF9] to-[#E7F9F4] py-3.5">
        <Container className="flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous highlight"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2EAF7D]/45 bg-white text-[#02353C] shadow-2xs transition-colors hover:border-[#02353C] hover:bg-[#C1F6ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            role="tablist"
            aria-label="Hero slide selector"
            className="flex items-center gap-2.5"
          >
            {HERO_SLIDES.map((item, idx) => {
              const selected = idx === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show slide ${idx + 1}: ${item.headlineLead}${item.headlineAccent}`}
                  onClick={() => {
                    setIsPaused(true)
                    setActiveIndex(idx)
                  }}
                  className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9] ${
                    selected
                      ? 'w-8 bg-gradient-to-r from-[#02353C] via-[#2EAF7D] to-[#3FD0C9]'
                      : 'w-4 bg-[#9ED9CE] hover:bg-[#2EAF7D]'
                  }`}
                />
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#2EAF7D]/45 bg-white text-[#02353C] shadow-2xs transition-colors hover:border-[#02353C] hover:bg-[#C1F6ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next highlight"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2EAF7D]/45 bg-white text-[#02353C] shadow-2xs transition-colors hover:border-[#02353C] hover:bg-[#C1F6ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </Container>
      </div>
    </section>
  )
}
