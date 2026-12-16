import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Layers, RefreshCw } from 'lucide-react'
import {
  SOLUTION_EXPLORER_DATA,
  SOLUTION_SECTION_HEADER,
} from '../../data/home'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const FEATURE_LIST_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.08,
    },
  },
}

const FEATURE_ITEM_VARIANTS = {
  hidden: { opacity: 0, x: -6 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
  },
}

/**
 * Azure-inspired two-card partner comparison section with progressive scroll reveal.
 */
export function SolutionExplorerSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="partner-options"
      className="scroll-mt-24 bg-[#F5F8F6] py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            align="center"
            eyebrow={SOLUTION_SECTION_HEADER.eyebrow}
            title={SOLUTION_SECTION_HEADER.title}
            description={SOLUTION_SECTION_HEADER.description}
          />
        </motion.div>

        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {SOLUTION_EXPLORER_DATA.map((solution, index) => {
            const isMint = solution.accent === 'mint'
            const Icon = index === 0 ? Layers : RefreshCw

            return (
              <motion.div
                key={solution.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.52,
                  delay: 0.1 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <div
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-8 transition-all duration-200 hover:-translate-y-0.5 sm:p-10 ${
                    isMint
                      ? 'border-brand-turquoise/45 bg-gradient-to-br from-[#F2FBF7] via-[#E6F8F1] to-[#F5F8F6] shadow-[var(--shadow-card)] hover:border-brand-emerald/60 hover:shadow-[var(--shadow-card-hover)]'
                      : 'border-border-subtle bg-white shadow-[var(--shadow-card)] hover:border-brand-turquoise/70 hover:shadow-[var(--shadow-card-hover)]'
                  }`}
                >
                  {/* Subtle Geometric Gradient Background Decoration */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-64 w-64"
                  >
                    <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
                      <defs>
                        <linearGradient
                          id={`card-geo-${solution.id}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            stopColor={isMint ? '#08DF9C' : '#0B6E4F'}
                            stopOpacity={isMint ? '0.2' : '0.12'}
                          />
                          <stop offset="100%" stopColor="#C1F6ED" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="145"
                        cy="95"
                        r="88"
                        fill={`url(#card-geo-${solution.id})`}
                      />
                      <path
                        d="M72 28L212 108L132 212Z"
                        stroke={isMint ? '#08DF9C' : '#0B6E4F'}
                        strokeOpacity={isMint ? '0.22' : '0.14'}
                        strokeWidth="1.25"
                      />
                    </svg>
                  </div>

                  <div className="relative space-y-6">
                    <div className="flex items-center justify-between gap-4">
                      <Badge tone={isMint ? 'emerald' : 'mint'}>
                        {solution.badge}
                      </Badge>
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${
                          isMint
                            ? 'border-brand-emerald/25 bg-white/90 text-brand-deep-teal shadow-xs'
                            : 'border-brand-turquoise/35 bg-brand-mint/45 text-brand-deep-teal'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-2xl font-extrabold tracking-tight text-brand-deep-teal sm:text-[1.75rem]">
                        {solution.title}
                      </h3>
                      <p className="min-h-[3.25rem] text-base leading-relaxed text-slate-600">
                        {solution.description}
                      </p>
                    </div>

                    <div
                      className={`border-t pt-6 ${
                        isMint ? 'border-brand-turquoise/30' : 'border-border-subtle'
                      }`}
                    >
                      <p className="text-xs font-semibold tracking-wider text-brand-deep-teal/75 uppercase">
                        Key Capabilities
                      </p>
                      <motion.ul
                        variants={FEATURE_LIST_VARIANTS}
                        initial={prefersReducedMotion ? false : 'hidden'}
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="mt-4 space-y-3.5"
                      >
                        {solution.benefits.map((benefit) => (
                          <motion.li
                            key={benefit}
                            variants={
                              prefersReducedMotion ? undefined : FEATURE_ITEM_VARIANTS
                            }
                            className="flex items-start gap-3 text-sm font-medium text-brand-deep-teal sm:text-[15px]"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-mint/80 text-brand-emerald">
                              <Check
                                className="h-3.5 w-3.5 stroke-[2.5]"
                                aria-hidden="true"
                              />
                            </span>
                            <span>{benefit}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </div>
                  </div>

                  <div className="relative mt-9 pt-2">
                    <Button
                      to={solution.ctaTo}
                      variant="green"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      {solution.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
