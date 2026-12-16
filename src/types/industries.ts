export type ExtendedIndustryIcon =
  | 'landmark'
  | 'heartPulse'
  | 'graduationCap'
  | 'store'
  | 'factory'
  | 'building2'
  | 'truck'
  | 'plane'
  | 'rocket'

export interface IndustryProfileData {
  id: string
  index: string
  name: string
  shortLabel: string
  shortDescription: string
  opportunities: string[]
  challenges: string[]
  digitalSolutions: string[]
  softwareApplications: string[]
  businessOpportunities: string[]
  icon: ExtendedIndustryIcon
}

export interface TechnologyCapabilityItem {
  id: string
  title: string
  description: string
  examples: string
  icon: 'code' | 'smartphone' | 'sparkles' | 'cloud' | 'database' | 'layers'
}
