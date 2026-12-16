export type ResourceCategory =
  | 'All Resources'
  | 'Web Development'
  | 'Mobile App Development'
  | 'Artificial Intelligence'
  | 'Business Automation'
  | 'Cloud Computing'
  | 'Digital Transformation'
  | 'Software Engineering'

export type ResourceArtworkVariant =
  | 'transformation'
  | 'web-arch'
  | 'mobile-choice'
  | 'ai-ops'
  | 'automation'
  | 'cloud'
  | 'digital-presence'
  | 'sdlc'
  | 'security-scale'

export interface ArticleSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface ResourceArticle {
  slug: string
  anchorId?: string
  title: string
  category: Exclude<ResourceCategory, 'All Resources'>
  shortDescription: string
  readingTime: string
  guideLabel: string
  artwork: ResourceArtworkVariant
  isFeatured?: boolean
  introduction: string
  sections: ArticleSection[]
  keyTakeaways: string[]
}
