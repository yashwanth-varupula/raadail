export type ServiceIconName =
  | 'globe'
  | 'smartphone'
  | 'code'
  | 'sparkles'
  | 'cloud'
  | 'workflow'
  | 'palette'
  | 'shoppingBag'
  | 'compass'

export type IndustryIconName =
  | 'graduationCap'
  | 'heartPulse'
  | 'store'
  | 'landmark'
  | 'factory'
  | 'building2'
  | 'plane'

export interface SolutionCardData {
  id: string
  badge: string
  title: string
  description: string
  benefits: string[]
  ctaLabel: string
  ctaTo: string
  accent: 'light' | 'mint'
}

export interface ServiceCardData {
  id: string
  category: 'Development' | 'Cloud & Automation' | 'Consulting & Design'
  title: string
  summary: string
  capabilityTag: string
  icon: ServiceIconName
  to: string
}

export interface WhyPartnerItem {
  id: string
  title: string
  highlight: string
  description: string
}

export interface IndustryData {
  id: string
  name: string
  headline: string
  summary: string
  focusAreas: string[]
  icon: IndustryIconName
}

export interface SampleResourceData {
  id: string
  category: string
  statusBadge: string
  title: string
  excerpt: string
  topics: string[]
  to: string
}
