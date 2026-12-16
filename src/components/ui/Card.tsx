import type { ReactNode } from 'react'

type CardSurface = 'light' | 'subtle' | 'teal'

interface CardProps {
  children: ReactNode
  surface?: CardSurface
  interactive?: boolean
  className?: string
}

const SURFACE_CLASSES: Record<CardSurface, string> = {
  light: 'bg-white border border-border-subtle shadow-[var(--shadow-card)]',
  subtle: 'bg-surface-subtle border border-border-subtle',
  teal: 'bg-surface-teal-elevated border border-border-teal text-[#F5F8F6]',
}

/**
 * Modular surface container with subtle Azure-inspired borders and elevation.
 */
export function Card({
  children,
  surface = 'light',
  interactive = false,
  className = '',
}: CardProps) {
  const interactiveClasses = interactive
    ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-turquoise/70 hover:shadow-[var(--shadow-card-hover)]'
    : ''

  return (
    <div
      className={`rounded-xl p-6 ${SURFACE_CLASSES[surface]} ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  )
}
