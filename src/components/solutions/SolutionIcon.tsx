import {
  Building2,
  Cloud,
  Layers,
  Plug,
  RefreshCw,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react'
import type { SolutionIconName } from '../../types/solutions'

interface SolutionIconProps {
  icon: SolutionIconName
  className?: string
}

/**
 * Shared icon mapper for RAADAIL Solutions sections and cards.
 */
export function SolutionIcon({ icon, className = 'h-5 w-5' }: SolutionIconProps) {
  switch (icon) {
    case 'building':
      return <Building2 className={className} aria-hidden="true" />
    case 'workflow':
      return <Workflow className={className} aria-hidden="true" />
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />
    case 'cloud':
      return <Cloud className={className} aria-hidden="true" />
    case 'refreshCw':
      return <RefreshCw className={className} aria-hidden="true" />
    case 'users':
      return <Users className={className} aria-hidden="true" />
    case 'plug':
      return <Plug className={className} aria-hidden="true" />
    case 'layers':
      return <Layers className={className} aria-hidden="true" />
  }
}
