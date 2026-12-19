import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const MAX_HASH_WAIT_MS = 3000
const MAX_RESTORE_WAIT_MS = 1800

/**
 * Manages SPA scroll behavior on React Router navigation:
 * - Resets scroll to top on PUSH/REPLACE routes (even same-route re-clicks via location.key)
 * - Waits up to 3s for lazy-loaded routes before scrolling smoothly to hash targets
 * - Restores prior scroll positions on browser Back/Forward (POP) when no hash is present
 */
export function ScrollToTop() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const scrollPositionsRef = useRef<Map<string, number>>(new Map())
  const activeKeyRef = useRef<string>(key)
  const prevPathnameRef = useRef<string>(pathname)

  useEffect(() => {
    activeKeyRef.current = key

    function handleScroll() {
      scrollPositionsRef.current.set(activeKeyRef.current, window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [key])

  useEffect(() => {
    const didPathnameChange = prevPathnameRef.current !== pathname
    prevPathnameRef.current = pathname

    if (hash) {
      if (didPathnameChange) {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }

      const targetId = hash.slice(1)
      let frameId = 0
      const startTime = performance.now()

      function tryScrollToTarget() {
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
        if (performance.now() - startTime < MAX_HASH_WAIT_MS) {
          frameId = window.requestAnimationFrame(tryScrollToTarget)
        }
      }

      frameId = window.requestAnimationFrame(tryScrollToTarget)
      return () => window.cancelAnimationFrame(frameId)
    }

    if (navigationType === 'POP') {
      const savedY = scrollPositionsRef.current.get(key)
      if (typeof savedY === 'number' && savedY > 0) {
        const targetY = savedY
        let frameId = 0
        const startTime = performance.now()

        function tryRestoreScroll() {
          const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight
          if (maxScroll >= targetY || performance.now() - startTime >= MAX_RESTORE_WAIT_MS) {
            window.scrollTo({ top: targetY, behavior: 'auto' })
            return
          }
          frameId = window.requestAnimationFrame(tryRestoreScroll)
        }

        frameId = window.requestAnimationFrame(tryRestoreScroll)
        return () => window.cancelAnimationFrame(frameId)
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash, key, navigationType])

  return null
}
