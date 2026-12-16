export type ServiceOption =
  | 'Software Development'
  | 'Web Development'
  | 'Mobile App Development'
  | 'E-commerce Solutions'
  | 'Cloud Computing'
  | 'DevOps & Automation'
  | 'AI & Business Automation'
  | 'IT Consulting'
  | 'UI/UX Design'
  | 'Other'

export type BudgetOption =
  | 'Under ₹25,000'
  | '₹25,000–₹50,000'
  | '₹50,000–₹1,00,000'
  | '₹1,00,000–₹5,00,000'
  | 'Above ₹5,00,000'
  | 'Not decided'

export type PreferredContactMethod = 'Email' | 'Phone Call' | 'Either'

export interface ProjectEnquiryPayload {
  fullName: string
  email: string
  phone: string
  service: ServiceOption | ''
  description: string
  companyName?: string
  budget?: BudgetOption | ''
  preferredContactMethod?: PreferredContactMethod | ''
  honeypot?: string
}

export interface EnquirySubmissionResult {
  status: 'submitted' | 'demo'
  enquiryId?: string
  message: string
  emailDelivery?: {
    customerAckSent?: boolean
    teamAlertSent?: boolean
  }
  mailtoHref: string
}

export interface NextStepItem {
  step: string
  title: string
  description: string
}

export interface ContactFaqItem {
  id: string
  question: string
  answer: string
}
