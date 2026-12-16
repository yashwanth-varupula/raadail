import type { ServiceIconName } from './home'

export type ServiceCategoryName =
  | 'Development'
  | 'Cloud & Automation'
  | 'Consulting & Design'

export interface ServiceDetailData {
  id: string
  index: string
  category: ServiceCategoryName
  title: string
  shortLabel: string
  tagline: string
  description: string
  capabilities: string[]
  technologies: string[]
  benefits: string[]
  ctaLabel: string
  icon: ServiceIconName
}

export interface WorkflowStageData {
  step: string
  title: string
  summary: string
  deliverable: string
}

export interface WhyRaadailPillar {
  title: string
  description: string
  highlight: string
}
