import {
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  Rocket,
  Store,
  Truck,
} from 'lucide-react'
import type { ExtendedIndustryIcon } from '../../types/industries'

interface IndustryIconProps {
  icon: ExtendedIndustryIcon
  className?: string
}

/**
 * Shared sector icon mapper for the Industries page.
 */
export function IndustryIcon({ icon, className = 'h-5 w-5' }: IndustryIconProps) {
  switch (icon) {
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />
    case 'heartPulse':
      return <HeartPulse className={className} aria-hidden="true" />
    case 'graduationCap':
      return <GraduationCap className={className} aria-hidden="true" />
    case 'store':
      return <Store className={className} aria-hidden="true" />
    case 'factory':
      return <Factory className={className} aria-hidden="true" />
    case 'building2':
      return <Building2 className={className} aria-hidden="true" />
    case 'truck':
      return <Truck className={className} aria-hidden="true" />
    case 'plane':
      return <Plane className={className} aria-hidden="true" />
    case 'rocket':
      return <Rocket className={className} aria-hidden="true" />
  }
}
