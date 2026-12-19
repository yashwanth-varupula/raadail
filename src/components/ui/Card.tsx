import type { ReactNode } from 'react'

type CardSurface = 'light' | 'subtle' | 'teal' | 'mint'

interface CardProps {
  children: ReactNode
  surface?: CardSurface
  interactive?: boolean
  className?: string
}

const SURFACE_CLASSES: Record<CardSurface, string> = {
  light: 'bg-white border border-[#DCE8E5] shadow-[var(--shadow-card)]',
  subtle:
    'bg-gradient-to-br from-[#F4FBF9] to-[#EBF9F6] border border-[#CBEBE4] shadow-[var(--shadow-card)]',
  mint:
    'bg-gradient-to-br from-[#E7F9F4] via-[#F2FBF9] to-white border border-[#9FE8DC] shadow-[var(--shadow-card)]',
  teal:
    'bg-gradient-to-br from-[#02353C] via-[#044750] to-[#085D64] border border-[#145C66] text-white shadow-[0_14px_34px_-10px_rgba(2,53,60,0.45)]',
}

/**
 * Elevated corporate card container with RAADAIL subtle gradient surfaces and hover lift.
 */
export function Card({
  children,
  surface = 'light',
  interactive = false,
  className = '',
}: CardProps) {
  const interactiveClasses = interactive
    ? 'transition-all duration-200 hover:-translate-y-1 hover:border-[#2EAF7D]/65 hover:shadow-[var(--shadow-card-hover)]'
    : ''

  return (
    <div
      className={`rounded-2xl p-6 ${SURFACE_CLASSES[surface]} ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  )
}
