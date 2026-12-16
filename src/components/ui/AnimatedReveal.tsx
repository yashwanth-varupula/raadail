import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface AnimatedRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

/**
 * Subtle viewport-triggered reveal aligned with enterprise motion standards.
 */
export function AnimatedReveal({
  children,
  delay = 0,
  className = '',
}: AnimatedRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
