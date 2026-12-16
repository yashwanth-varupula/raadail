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
    'bg-[#08DF9C] text-[#050B09] hover:bg-[#35F0B5] focus-visible:ring-[#08DF9C] shadow-sm font-semibold',
  secondary:
    'bg-[#0B2119] text-[#F5F8F6] border border-[#17382B] hover:border-[#08DF9C] hover:bg-[#0F2D22] focus-visible:ring-[#08DF9C] shadow-sm',
  green:
    'bg-[#08DF9C] text-[#050B09] hover:bg-[#35F0B5] focus-visible:ring-[#0B6E4F] shadow-sm font-semibold',
  outline:
    'border border-[#17382B]/25 bg-white text-[#050B09] hover:border-[#0B6E4F] hover:bg-[#EDF4F0] focus-visible:ring-[#08DF9C]',
  outlineOnDark:
    'border border-[#C1F6ED]/40 bg-[#0B2119]/50 text-[#F5F8F6] hover:border-[#08DF9C] hover:bg-[#0B2119] focus-visible:ring-[#08DF9C]',
  outlineDarkEmerald:
    'border border-[#C1F6ED]/40 bg-[#0B2119]/50 text-[#F5F8F6] hover:border-[#08DF9C] hover:bg-[#0B2119] focus-visible:ring-[#08DF9C]',
  onDark:
    'bg-[#08DF9C] text-[#050B09] hover:bg-[#35F0B5] focus-visible:ring-[#C1F6ED] shadow-[0_0_24px_-6px_rgba(8,223,156,0.4)] font-semibold',
  ghost:
    'text-[#050B09] hover:bg-[#C1F6ED]/35 focus-visible:ring-[#08DF9C]',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

/**
 * Enterprise action button supporting standard button elements and React Router links.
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
  const classes = `inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`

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
