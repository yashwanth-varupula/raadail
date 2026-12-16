export type WorkCategory =
  | 'All'
  | 'Web Applications'
  | 'Mobile Applications'
  | 'Business Automation'
  | 'AI-Powered Solutions'
  | 'Enterprise Software'
  | 'E-commerce Platforms'

export type PreviewVisualVariant =
  | 'dispatch'
  | 'mobile'
  | 'ai-triage'
  | 'portal'
  | 'ecommerce'
  | 'automation'

export interface ConceptProjectData {
  id: string
  label: string
  category: Exclude<WorkCategory, 'All'>
  title: string
  description: string
  architectureHighlight: string
  technologies: string[]
  previewVariant: PreviewVisualVariant
}

export interface WorkCapabilityItem {
  id: string
  title: Exclude<WorkCategory, 'All'>
  description: string
  serviceHref: string
  icon: 'globe' | 'smartphone' | 'workflow' | 'sparkles' | 'building' | 'shoppingBag'
}

export interface WorkProcessStage {
  step: string
  title: string
  description: string
}
