import type {
  BudgetOption,
  ContactFaqItem,
  NextStepItem,
  PreferredContactMethod,
  ServiceOption,
} from '../types/contact'

export const CONTACT_HERO_CONTENT = {
  eyebrow: 'RAADAIL – IT Services & Business Solutions • Transforming Ideas Into Impact.',
  headline: "Let's Build Something Great Together.",
  description:
    "Have an idea, an operational challenge, or a business technology project in mind? Let's start a conversation.",
  ctaLabel: 'Send an Enquiry',
  ctaTargetId: 'project-enquiry-form',
} as const

export const SERVICE_OPTIONS: ServiceOption[] = [
  'Software Development',
  'Web Development',
  'Mobile App Development',
  'E-commerce Solutions',
  'Cloud Computing',
  'DevOps & Automation',
  'AI & Business Automation',
  'IT Consulting',
  'UI/UX Design',
  'Other',
]

export const BUDGET_OPTIONS: BudgetOption[] = [
  'Under ₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  '₹1,00,000–₹5,00,000',
  'Above ₹5,00,000',
  'Not decided',
]

export const PREFERRED_CONTACT_METHODS: PreferredContactMethod[] = [
  'Email',
  'Phone Call',
  'Either',
]

export const WHAT_HAPPENS_NEXT_STEPS: NextStepItem[] = [
  {
    step: '01',
    title: 'Initial Review',
    description:
      'Our solutions team reviews your requirements, operational goals, and business context to prepare focused questions.',
  },
  {
    step: '02',
    title: 'Discovery Conversation',
    description:
      'We schedule a direct discussion to clarify workflows, priorities, timeline expectations, and practical solution options.',
  },
  {
    step: '03',
    title: 'Structured Proposal',
    description:
      'You receive a clear scope breakdown, recommended technology approach, milestone plan, and transparent next steps.',
  },
]

export const CONTACT_FAQS: ContactFaqItem[] = [
  {
    id: 'faq-share-details',
    question: 'What details help most when submitting a project enquiry?',
    answer:
      'Sharing the core problem you want to solve, who will use the software, your target platform (web, mobile, or internal operations), and any rough timeline or budget range helps us prepare a productive first conversation.',
  },
  {
    id: 'faq-early-stage',
    question: 'Can we reach out if our requirements are still at an early concept stage?',
    answer:
      'Yes. Through IT Consulting and discovery scoping, we regularly help founders and teams refine an initial idea into clear user workflows, technical architecture, and a realistic MVP plan.',
  },
  {
    id: 'faq-services-scope',
    question: 'What core services and business solutions does RAADAIL deliver?',
    answer:
      'We deliver Software Development, Web Development, Mobile App Development, E-commerce Solutions, Cloud Computing, DevOps & Automation, AI & Business Automation, IT Consulting, and UI/UX Design.',
  },
  {
    id: 'faq-location-remote',
    question: 'Do you work only with businesses in Visakhapatnam or also remotely?',
    answer:
      'While RAADAIL – IT Services & Business Solutions is based in Visakhapatnam, Andhra Pradesh, India, we collaborate smoothly with organizations across India and internationally through structured remote communication.',
  },
  {
    id: 'faq-engagement-process',
    question: 'How does an engagement proceed once we agree on scope?',
    answer:
      'Every project follows a transparent sequence—Discover, Plan, Design, Develop, Test, and Deliver—with incremental working builds and clear communication throughout.',
  },
]
