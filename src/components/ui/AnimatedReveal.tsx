import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'

interface AnimatedRevealProps {
  children: ReactNode
  delay?: number
  immediate?: boolean
  className?: string
}

/**
 * Reliable viewport-aware reveal that guarantees above-fold and anchor-jumped sections
 * are never left hidden at opacity 0 on any mobile or desktop viewport.
 */
export function AnimatedReveal({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: AnimatedRevealProps) {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement | null>(null)
  const [revealed, setRevealed] = useState(
    () => immediate || Boolean(prefersReducedMotion),
  )

  useEffect(() => {
    if (immediate || prefersReducedMotion || revealed) {
      return
    }

    const el = ref.current
    if (!el) {
      setRevealed(true)
      return
    }

    const revealIfInOrAboveViewport = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight + 120) {
        setRevealed(true)
        return true
      }
      return false
    }

    if (revealIfInOrAboveViewport()) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight + 120
          ) {
            setRevealed(true)
            observer.disconnect()
            break
          }
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 },
    )

    observer.observe(el)
    window.addEventListener('scroll', revealIfInOrAboveViewport, { passive: true })
    window.addEventListener('hashchange', revealIfInOrAboveViewport)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', revealIfInOrAboveViewport)
      window.removeEventListener('hashchange', revealIfInOrAboveViewport)
    }
  }, [immediate, prefersReducedMotion, revealed])

  if (immediate || prefersReducedMotion) {
    return <div className={`min-w-0 ${className}`}>{children}</div>
  }

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: revealed ? `${Math.min(delay, 0.12)}s` : '0s',
      }}
      className={`min-w-0 transition-all duration-300 ease-out ${
        revealed ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}
