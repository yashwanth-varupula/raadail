import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls smoothly to a hash target once lazy route content mounts, or resets scroll to top on route changes.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return undefined
    }

    const targetId = hash.slice(1)
    let frameId = 0
    let attempts = 0
    const maxAttempts = 30

    function tryScrollToTarget() {
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      if (attempts < maxAttempts) {
        attempts += 1
        frameId = window.requestAnimationFrame(tryScrollToTarget)
      }
    }

    frameId = window.requestAnimationFrame(tryScrollToTarget)
    return () => window.cancelAnimationFrame(frameId)
  }, [pathname, hash])

  return null
}
