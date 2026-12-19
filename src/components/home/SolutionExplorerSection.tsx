import { ArrowRight, Check } from 'lucide-react'
import { RAADAIL_VISUALS } from '../../assets/visuals'
import {
  SOLUTION_EXPLORER_DATA,
  SOLUTION_SECTION_HEADER,
} from '../../data/home'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * Vibrant gradient split banner pairing clean white product strategy with Deep Teal operations transformation.
 */
export function SolutionExplorerSection() {
  return (
    <section
      id="partner-options"
      className="scroll-mt-20 bg-gradient-to-b from-white via-[#F0FBF8] to-[#E5F8F3] py-12 sm:py-16"
    >
      <Container>
        <AnimatedReveal>
          <div className="overflow-hidden rounded-2xl border border-[#BCEBE1] bg-gradient-to-br from-[#D8F7F0] via-[#EEFBF8] to-white shadow-[0_18px_48px_-14px_rgba(2,53,60,0.14)]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="flex min-w-0 flex-col justify-between space-y-6 p-5 sm:p-8 lg:col-span-6 lg:p-12">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.14em] text-[#0B6E4F] uppercase">
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#2EAF7D] to-[#3FD0C9]" />
                    {SOLUTION_SECTION_HEADER.eyebrow}
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight text-[#02353C] sm:text-3xl">
                    {SOLUTION_SECTION_HEADER.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {SOLUTION_SECTION_HEADER.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {SOLUTION_EXPLORER_DATA.map((path) => {
                    const isDarkCard = path.accent === 'mint'
                    return (
                      <div
                        key={path.id}
                        className={`flex min-w-0 flex-col justify-between rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                          isDarkCard
                            ? 'border-[#125C65] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] text-white shadow-[0_12px_28px_-10px_rgba(2,53,60,0.45)]'
                            : 'border-[#BCEBE1] bg-white text-[#02353C] shadow-sm'
                        }`}
                      >
                        <div className="space-y-2.5">
                          <span
                            className={`inline-block max-w-full rounded-xl px-2.5 py-0.5 text-[10px] leading-snug font-bold tracking-wider uppercase sm:rounded-full ${
                              isDarkCard
                                ? 'bg-[#3FD0C9]/20 text-[#C1F6ED]'
                                : 'bg-[#E7F9F4] text-[#0B6E4F]'
                            }`}
                          >
                            {path.badge}
                          </span>
                          <h3
                            className={`text-base font-bold ${
                              isDarkCard ? 'text-white' : 'text-[#02353C]'
                            }`}
                          >
                            {path.title}
                          </h3>
                          <p
                            className={`text-xs leading-relaxed ${
                              isDarkCard ? 'text-[#D5F3ED]' : 'text-slate-600'
                            }`}
                          >
                            {path.description}
                          </p>
                          <ul className="space-y-1.5 pt-1">
                            {path.benefits.slice(0, 3).map((benefit) => (
                              <li
                                key={benefit}
                                className={`flex items-start gap-2 text-xs ${
                                  isDarkCard ? 'text-[#EBF9F6]' : 'text-[#02353C]'
                                }`}
                              >
                                <Check
                                  className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                    isDarkCard ? 'text-[#3FD0C9]' : 'text-[#449342]'
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-4">
                          <Button
                            to={path.ctaTo}
                            variant={isDarkCard ? 'onDark' : 'green'}
                            size="sm"
                          >
                            {path.ctaLabel}
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="relative min-w-0 bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] p-4 sm:p-7 lg:col-span-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#3FD0C9]/25 blur-3xl"
                />
                <div className="relative h-full overflow-hidden rounded-xl border border-[#3FD0C9]/35 bg-white/10 p-1.5 shadow-xl">
                  <img
                    src={RAADAIL_VISUALS.bannerSolutions}
                    alt="Connected enterprise web portals and operational automation visual"
                    width={1200}
                    height={675}
                    className="h-full min-h-[260px] w-full rounded-[10px] object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  )
}
