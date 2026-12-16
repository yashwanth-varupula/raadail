import type { ReactNode } from 'react'
import { Badge } from './Badge'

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
 * Standardized heading block for enterprise page sections.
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
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'mx-auto max-w-3xl items-center text-center'
          : 'max-w-3xl items-start'
      } ${className}`}
    >
      {eyebrow ? <Badge tone={isDark ? 'dark' : 'mint'}>{eyebrow}</Badge> : null}
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-brand-deep-teal'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-[var(--color-section-dark-muted)]' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      ) : null}
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  )
}
