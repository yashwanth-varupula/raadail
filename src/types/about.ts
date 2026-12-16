export interface WhoWeAreFocusItem {
  id: string
  title: string
  description: string
  icon: 'code' | 'layers' | 'sparkles' | 'compass'
}

export interface CoreValueItem {
  id: string
  title: string
  description: string
  icon: 'lightbulb' | 'shield' | 'award' | 'users' | 'bookOpen' | 'heartHandshake'
}

export interface AboutApproachStep {
  step: string
  title: string
  description: string
}

export interface PhilosophyPrinciple {
  id: string
  title: string
  summary: string
}
