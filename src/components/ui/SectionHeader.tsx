import type { ReactNode } from 'react'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  action?: ReactNode
  className?: string
}

/**
 * Corporate editorial heading block with vibrant RAADAIL accent bar and clear visual hierarchy.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  action,
  className = '',
}: SectionHeaderProps) {
  const isCentered = align === 'center'
  const isDark = tone === 'dark'

  return (
    <div
      className={`flex flex-col gap-3 ${
        isCentered
          ? 'mx-auto max-w-3xl items-center text-center'
          : 'max-w-3xl items-start'
      } ${className}`}
    >
      {eyebrow ? (
        <span
          className={`inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.14em] uppercase ${
            isDark ? 'text-[#3FD0C9]' : 'text-[#0B6E4F]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${
              isDark
                ? 'bg-gradient-to-r from-[#3FD0C9] to-[#C1F6ED]'
                : 'bg-gradient-to-r from-[#2EAF7D] to-[#3FD0C9]'
            }`}
          />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-[#02353C]'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`text-base leading-relaxed sm:text-[17px] ${
            isDark ? 'text-[#D5F3ED]' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      ) : null}
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  )
}
