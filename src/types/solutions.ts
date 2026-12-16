export type SolutionIconName =
  | 'building'
  | 'workflow'
  | 'sparkles'
  | 'cloud'
  | 'refreshCw'
  | 'users'
  | 'plug'
  | 'layers'

export interface SolutionBlueprintData {
  id: string
  index: string
  title: string
  shortLabel: string
  shortDescription: string
  cardBenefits: string[]
  challenges: string[]
  technologyApproach: string[]
  keyCapabilities: string[]
  potentialApplications: string[]
  businessBenefits: string[]
  icon: SolutionIconName
}

export interface DeliveryPhaseData {
  step: string
  title: string
  summary: string
  output: string
}

export interface TechFoundationCategory {
  id: string
  category: string
  summary: string
  stack: string[]
}
