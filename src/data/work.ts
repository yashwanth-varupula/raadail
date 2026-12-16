import type {
  ConceptProjectData,
  WorkCapabilityItem,
  WorkCategory,
  WorkProcessStage,
} from '../types/work'

export const WORK_HERO_CONTENT = {
  eyebrow: 'Our Work • Transforming Ideas Into Impact.',
  headline: 'Turning Ideas Into Digital Solutions.',
  description:
    'Explore reference blueprints and concept demonstrations illustrating how RAADAIL – IT Services & Business Solutions designs dependable web, mobile, automation, cloud, and business software platforms from Visakhapatnam, Andhra Pradesh.',
  primaryCta: { label: 'Discuss Your Project', to: '/contact' },
  secondaryCta: { label: 'View Concept Showcase', targetId: 'project-showcase' },
} as const

export const WORK_FILTER_CATEGORIES: WorkCategory[] = [
  'All',
  'Web Applications',
  'Mobile Applications',
  'Business Automation',
  'AI-Powered Solutions',
  'Enterprise Software',
  'E-commerce Platforms',
]

export const CONCEPT_PROJECTS: ConceptProjectData[] = [
  {
    id: 'concept-dispatch-portal',
    label: 'Concept Demonstration',
    category: 'Enterprise Software',
    title: 'Multi-Role Operations & Dispatch Portal',
    description:
      'Concept web platform demonstrating centralized consignment assignment, role-scoped permissions, and real-time operational status tracking.',
    architectureHighlight: 'Modular RBAC dashboard + typed REST APIs',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    previewVariant: 'dispatch',
  },
  {
    id: 'concept-field-mobile',
    label: 'Concept Demonstration',
    category: 'Mobile Applications',
    title: 'Field Workforce & Delivery Companion App',
    description:
      'Concept cross-platform mobile workflow engineered for offline-tolerant checklists, photo verification, and instant backend sync.',
    architectureHighlight: 'Offline-first queue + background synchronization',
    technologies: ['React Native', 'TypeScript', 'Expo', 'REST APIs'],
    previewVariant: 'mobile',
  },
  {
    id: 'concept-ai-triage',
    label: 'Concept Demonstration',
    category: 'AI-Powered Solutions',
    title: 'Grounded Document Triage & Knowledge Copilot',
    description:
      'Concept AI assistant demonstrating source-cited internal SOP search and structured data extraction with human-in-the-loop review.',
    architectureHighlight: 'Retrieval pipeline + schema-validated extraction',
    technologies: ['Python', 'TypeScript', 'LLM APIs', 'Vector Search'],
    previewVariant: 'ai-triage',
  },
  {
    id: 'concept-client-portal',
    label: 'Concept Demonstration',
    category: 'Web Applications',
    title: 'Self-Service Appointment & Client Portal',
    description:
      'Concept customer web application featuring streamlined booking flows, digital intake forms, and automated status notifications.',
    architectureHighlight: 'Accessible multi-step UI + calendar API sync',
    technologies: ['React', 'Next.js', 'TypeScript', 'PostgreSQL'],
    previewVariant: 'portal',
  },
  {
    id: 'concept-ecommerce-store',
    label: 'Concept Demonstration',
    category: 'E-commerce Platforms',
    title: 'Modular D2C Storefront & Inventory Sync',
    description:
      'Concept digital commerce platform pairing fast faceted product filtering with unified cart, checkout, and warehouse stock synchronization.',
    architectureHighlight: 'Headless catalog + payment & inventory webhooks',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Payment APIs'],
    previewVariant: 'ecommerce',
  },
  {
    id: 'concept-automation-pipeline',
    label: 'Concept Demonstration',
    category: 'Business Automation',
    title: 'Automated Vendor Onboarding & Approval Flow',
    description:
      'Concept automation engine replacing spreadsheet and email handoffs with structured intake, validation checks, and approval routing.',
    architectureHighlight: 'Event-driven workflow queues + audit trail',
    technologies: ['Node.js', 'TypeScript', 'Queue Workers', 'Webhooks'],
    previewVariant: 'automation',
  },
]

export const WORK_CAPABILITIES: WorkCapabilityItem[] = [
  {
    id: 'cap-web',
    title: 'Web Applications',
    description:
      'Responsive portals, SaaS dashboards, and customer-facing web platforms engineered for clarity and speed.',
    serviceHref: '/services#web-development',
    icon: 'globe',
  },
  {
    id: 'cap-mobile',
    title: 'Mobile Applications',
    description:
      'Cross-platform iOS and Android apps built for reliable everyday customer and field-team workflows.',
    serviceHref: '/services#mobile-development',
    icon: 'smartphone',
  },
  {
    id: 'cap-automation',
    title: 'Business Automation',
    description:
      'Automated intake, approval routing, and API bridges that eliminate manual copy-paste work.',
    serviceHref: '/services#ai-automation',
    icon: 'workflow',
  },
  {
    id: 'cap-ai',
    title: 'AI-Powered Solutions',
    description:
      'Document extraction and grounded internal knowledge assistants built with human oversight.',
    serviceHref: '/services#ai-automation',
    icon: 'sparkles',
  },
  {
    id: 'cap-enterprise',
    title: 'Enterprise Software',
    description:
      'Bespoke internal platforms tailored to complex business rules, permissions, and reporting needs.',
    serviceHref: '/services#custom-software',
    icon: 'building',
  },
  {
    id: 'cap-ecommerce',
    title: 'E-commerce Platforms',
    description:
      'Fast digital storefronts, catalog systems, and streamlined checkout flows connected to inventory.',
    serviceHref: '/services#ecommerce',
    icon: 'shoppingBag',
  },
]

export const WORK_PROCESS_STAGES: WorkProcessStage[] = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Clarify business challenges, operational workflows, and user needs before committing code.',
  },
  {
    step: '02',
    title: 'Plan',
    description:
      'Define system architecture, data schemas, integration boundaries, and realistic milestones.',
  },
  {
    step: '03',
    title: 'Design',
    description:
      'Craft high-clarity wireframes, design systems, and responsive layouts validated with stakeholders.',
  },
  {
    step: '04',
    title: 'Develop',
    description:
      'Deliver web, mobile, software, cloud, and automation layers incrementally with clean architecture.',
  },
  {
    step: '05',
    title: 'Test',
    description:
      'Verify functional flows, edge cases, mobile responsiveness, and security hygiene.',
  },
  {
    step: '06',
    title: 'Deliver',
    description:
      'Deploy reliably to cloud infrastructure with clear documentation and ongoing support readiness.',
  },
]
