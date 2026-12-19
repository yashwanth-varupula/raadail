import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'green'
  | 'outline'
  | 'outlineOnDark'
  | 'outlineDarkEmerald'
  | 'onDark'
  | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  to?: string
}

type ButtonProps = BaseButtonProps & ButtonHTMLAttributes<HTMLButtonElement>

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#02353C] via-[#044952] to-[#0B6E4F] text-white hover:from-[#034750] hover:via-[#075C66] hover:to-[#2EAF7D] focus-visible:ring-[#3FD0C9] shadow-[0_6px_18px_-4px_rgba(2,53,60,0.38)] font-semibold',
  secondary:
    'bg-[#E7F9F4] text-[#02353C] border border-[#3FD0C9]/55 hover:border-[#02353C] hover:bg-[#C1F6ED] focus-visible:ring-[#2EAF7D] font-semibold',
  green:
    'bg-gradient-to-r from-[#449342] to-[#2EAF7D] text-white hover:from-[#377D36] hover:to-[#229568] focus-visible:ring-[#3FD0C9] shadow-[0_6px_18px_-4px_rgba(46,175,125,0.4)] font-semibold',
  outline:
    'border border-[#02353C]/30 bg-white text-[#02353C] hover:border-[#2EAF7D] hover:bg-[#EBF9F6] focus-visible:ring-[#3FD0C9] font-semibold',
  outlineOnDark:
    'border border-[#C1F6ED]/65 bg-white/8 text-white backdrop-blur-xs hover:border-[#3FD0C9] hover:bg-[#3FD0C9]/18 focus-visible:ring-[#3FD0C9] font-semibold',
  outlineDarkEmerald:
    'border border-[#3FD0C9]/55 bg-[#034750]/65 text-[#C1F6ED] hover:border-[#C1F6ED] hover:bg-[#2EAF7D]/25 hover:text-white focus-visible:ring-[#3FD0C9] font-semibold',
  onDark:
    'bg-gradient-to-r from-[#3FD0C9] to-[#2EAF7D] text-[#02353C] hover:from-[#C1F6ED] hover:to-[#3FD0C9] focus-visible:ring-[#C1F6ED] shadow-[0_8px_22px_-4px_rgba(63,208,201,0.45)] font-bold',
  ghost:
    'text-[#02353C] hover:bg-[#E7F9F4] focus-visible:ring-[#3FD0C9] font-semibold',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 py-2 text-xs',
  md: 'min-h-[42px] px-5 py-2.5 text-sm',
  lg: 'min-h-[44px] px-5 py-3 text-sm sm:px-6 sm:text-[15px]',
}

/**
 * Corporate RAADAIL action button with gradient brand accents supporting React Router links.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  to,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = `inline-flex max-w-full items-center justify-center gap-2 rounded-[6px] text-center leading-snug transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
