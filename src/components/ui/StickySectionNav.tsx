import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export interface SectionNavItem {
  id: string
  label: string
}

interface StickySectionNavProps {
  items: readonly SectionNavItem[]
  cta?: { label: string; to: string }
  ariaLabel?: string
}

// Top threshold (24px). Because the home navbar scrolls naturally out of view,
// the floating pill appears at top-4 only after the hero has exited the viewport.
const HERO_EXIT_THRESHOLD_PX = 24

/**
 * Scroll-triggered floating pill navigation that stays hidden at the top of the page
 * and animates smoothly into view only after scrolling past the hero section.
 */
export function StickySectionNav({
  items,
  cta,
  ariaLabel = 'Page Section Navigation',
}: StickySectionNavProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [activeId, setActiveId] = useState(items[0]?.id ?? '')

  const sentinelRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  // Show floating pill only after the sentinel right below the hero passes the top threshold.
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) {
      return
    }

    const syncVisibility = () => {
      const nextVisible =
        sentinel.getBoundingClientRect().top <= HERO_EXIT_THRESHOLD_PX
      setIsVisible((prev) => (prev === nextVisible ? prev : nextVisible))
      if (!nextVisible && items[0]?.id) {
        setActiveId(items[0].id)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextVisible =
          entry.boundingClientRect.top <= HERO_EXIT_THRESHOLD_PX
        setIsVisible((prev) => (prev === nextVisible ? prev : nextVisible))
        if (!nextVisible && items[0]?.id) {
          setActiveId(items[0].id)
        }
      },
      {
        rootMargin: `-${HERO_EXIT_THRESHOLD_PX}px 0px 0px 0px`,
        threshold: [0, 1],
      },
    )

    observer.observe(sentinel)
    window.addEventListener('scroll', syncVisibility, { passive: true })
    window.addEventListener('resize', syncVisibility, { passive: true })

    syncVisibility()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', syncVisibility)
      window.removeEventListener('resize', syncVisibility)
    }
  }, [items])

  // Track which section is currently active while scrolling through content.
  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (!elements.length) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.4],
      },
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [items])

  function handleScrollTo(id: string) {
    setActiveId(id)
    const target = document.getElementById(id)
    if (!target) {
      return
    }
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <>
      {/* Zero-footprint sentinel directly below the Hero */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none h-0 w-full"
      />

      <AnimatePresence>
        {isVisible ? (
          <motion.div
            data-secondary-nav="floating"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -20, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -16, scale: 0.97 }
            }
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed top-4 right-0 left-0 z-50 flex justify-center px-3 sm:px-6"
          >
            <div className="pointer-events-auto w-fit max-w-full rounded-full border border-brand-deep-teal/18 bg-[#F5F8F6]/95 p-1.5 shadow-[0_14px_34px_-6px_rgba(5,11,9,0.22),0_4px_12px_-2px_rgba(5,11,9,0.10)] ring-1 ring-brand-deep-teal/6 backdrop-blur-xl">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <nav
                  aria-label={ariaLabel}
                  className="no-scrollbar flex min-w-0 items-center gap-1 overflow-x-auto"
                >
                  {items.map((item) => {
                    const isActive = activeId === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-current={isActive ? 'location' : undefined}
                        onClick={() => handleScrollTo(item.id)}
                        className={`relative shrink-0 rounded-full px-3.5 py-1.5 font-display text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise sm:text-sm ${
                          isActive
                            ? 'text-white'
                            : 'text-slate-600 hover:bg-brand-mint/35 hover:text-brand-deep-teal'
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="floating-pill-active-indicator"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 34 }
                            }
                            className="absolute inset-0 rounded-full bg-brand-deep-teal shadow-xs"
                          />
                        ) : null}
                        <span className="relative z-10">{item.label}</span>
                      </button>
                    )
                  })}
                </nav>

                {cta ? (
                  <Link
                    to={cta.to}
                    className="hidden shrink-0 items-center gap-1.5 rounded-full bg-brand-green px-4 py-1.5 text-xs font-semibold text-[var(--color-on-brand-green)] shadow-xs transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald md:inline-flex"
                  >
                    <span>{cta.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
