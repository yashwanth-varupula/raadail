import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface AnimatedRevealProps {
  children: ReactNode
  delay?: number
  immediate?: boolean
  className?: string
}

/**
 * Subtle viewport-triggered or immediate reveal aligned with enterprise motion standards.
 */
export function AnimatedReveal({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: AnimatedRevealProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        className={className}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.25, delay: Math.min(delay, 0.12), ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
