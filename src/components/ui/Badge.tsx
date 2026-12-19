import type { ReactNode } from 'react'

type BadgeTone = 'mint' | 'teal' | 'emerald' | 'dark' | 'darkEmerald' | 'turquoise'

interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  mint: 'bg-gradient-to-r from-[#D5FBF4] to-[#E8FBF7] text-[#02353C] border border-[#3FD0C9]/55',
  teal: 'bg-gradient-to-r from-[#02353C] to-[#065A63] text-[#C1F6ED] border border-[#114D55]',
  emerald: 'bg-[#2EAF7D]/14 text-[#0B6E4F] border border-[#2EAF7D]/45',
  turquoise: 'bg-[#3FD0C9]/18 text-[#02353C] border border-[#3FD0C9]/60',
  dark: 'bg-white/12 text-[#C1F6ED] border border-[#3FD0C9]/50 backdrop-blur-xs',
  darkEmerald: 'bg-[#044E58] text-[#C1F6ED] border border-[#3FD0C9]/45',
}

/**
 * Compact highlight badge using coordinated RAADAIL Deep Teal, Mint, Emerald, and Turquoise shades.
 */
export function Badge({ children, tone = 'mint', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-xl px-3 py-1 text-xs leading-snug font-semibold tracking-wide sm:rounded-full ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
