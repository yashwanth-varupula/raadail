import type { ReactNode } from 'react'

type BadgeTone = 'mint' | 'teal' | 'emerald' | 'dark' | 'darkEmerald'

interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  mint: 'bg-brand-mint/70 text-brand-deep-teal border border-brand-turquoise/40',
  teal: 'bg-brand-deep-teal text-brand-mint border border-border-teal',
  emerald: 'bg-brand-emerald/12 text-brand-deep-teal border border-brand-emerald/30',
  dark: 'bg-[#0B2119] text-[#C1F6ED] border border-[#08DF9C]/30',
  darkEmerald: 'bg-[#0B2119] text-[#C1F6ED] border border-[#08DF9C]/30',
}

/**
 * Compact pill badge for section eyebrows, technology tags, and status labels.
 */
export function Badge({ children, tone = 'mint', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
