import type {
  IndustryData,
  SampleResourceData,
  ServiceCardData,
  SolutionCardData,
  WhyPartnerItem,
} from '../types/home'

export const HERO_CONTENT = {
  eyebrow: 'IT Services & Business Solutions • Transforming Ideas Into Impact.',
  headline: 'Technology That Moves Your Business Forward',
  description:
    'We partner with businesses to deliver software development, web and mobile applications, cloud computing, DevOps & automation, UI/UX design, e-commerce, and IT consulting that solve real operational challenges and drive growth.',
  primaryCta: { label: 'Explore Services', to: '/services' },
  secondaryCta: { label: 'Talk to Our Team', to: '/contact' },
} as const

export const HOME_SECTION_NAV = [
  { id: 'partner-options', label: 'Solutions' },
  { id: 'services', label: 'Services' },
  { id: 'why-partner', label: 'Why RAADAIL' },
  { id: 'industries', label: 'Industries' },
  { id: 'resources', label: 'Resources' },
  { id: 'contact-cta', label: 'Get Started' },
] as const

export const SOLUTION_SECTION_HEADER = {
  eyebrow: 'Business & Technology Solutions',
  title: 'Find the Right Technology Partner for Your Business',
  description:
    'Choose the engagement path built around your business priorities—whether launching a new digital product or modernizing daily company operations.',
} as const

export const SOLUTION_EXPLORER_DATA: SolutionCardData[] = [
  {
    id: 'build-digital-product',
    badge: 'Product & Platform Delivery',
    title: 'Build Digital Products',
    description:
      'Turn your business concept into a reliable, user-friendly digital product ready for growth.',
    benefits: [
      'Custom web and mobile applications',
      'Tailored software and customer portals',
      'User-centered UI/UX design systems',
      'E-commerce and SaaS product delivery',
    ],
    ctaLabel: 'Start a Project',
    ctaTo: '/contact',
    accent: 'light',
  },
  {
    id: 'transform-business',
    badge: 'Operations Modernization',
    title: 'Transform Business Operations',
    description:
      'Use integrated IT systems, cloud infrastructure, and automation to streamline operations and scale faster.',
    benefits: [
      'Cloud computing and system modernization',
      'DevOps & workflow automation pipelines',
      'AI & business process automation',
      'IT consulting and architecture advisory',
    ],
    ctaLabel: 'Explore Solutions',
    ctaTo: '/solutions#transform-business',
    accent: 'mint',
  },
]

export const SERVICES_DATA: ServiceCardData[] = [
  {
    id: 'custom-software',
    category: 'Development',
    title: 'Software Development',
    summary:
      'Bespoke business platforms, operational dashboards, and internal tools structured around your exact company workflows and security needs.',
    capabilityTag: 'Business Systems • Workflows • Scale',
    icon: 'code',
    to: '/services#custom-software',
  },
  {
    id: 'web-development',
    category: 'Development',
    title: 'Web Development',
    summary:
      'Fast, accessible corporate websites, customer self-service portals, and web platforms built for conversion and long-term reliability.',
    capabilityTag: 'Business Websites • Portals • Speed',
    icon: 'globe',
    to: '/services#web-development',
  },
  {
    id: 'mobile-development',
    category: 'Development',
    title: 'Mobile App Development',
    summary:
      'Intuitive iOS and Android applications enabling seamless customer engagement and field-team productivity across devices.',
    capabilityTag: 'iOS • Android • Field Mobility',
    icon: 'smartphone',
    to: '/services#mobile-development',
  },
  {
    id: 'ecommerce',
    category: 'Development',
    title: 'E-commerce Solutions',
    summary:
      'Digital storefronts, B2B ordering portals, and integrated payment and inventory flows designed to grow online revenue.',
    capabilityTag: 'Storefronts • Payments • Inventory',
    icon: 'shoppingBag',
    to: '/services#ecommerce',
  },
  {
    id: 'cloud-computing',
    category: 'Cloud & Automation',
    title: 'Cloud Computing',
    summary:
      'Dependable cloud architecture, environment setup, migration planning, and resource governance for predictable availability and growth.',
    capabilityTag: 'Migration • Reliability • Governance',
    icon: 'cloud',
    to: '/services#cloud-computing',
  },
  {
    id: 'devops-automation',
    category: 'Cloud & Automation',
    title: 'DevOps & Automation',
    summary:
      'Automated release pipelines, environment parity, and operational monitoring that reduce downtime and keep teams shipping confidently.',
    capabilityTag: 'Release Pipelines • Monitoring',
    icon: 'workflow',
    to: '/services#devops-automation',
  },
  {
    id: 'ai-automation',
    category: 'Cloud & Automation',
    title: 'AI & Business Automation',
    summary:
      'Practical workflow automation, document extraction, and grounded AI assistants that eliminate repetitive manual tasks across departments.',
    capabilityTag: 'Process Automation • Smart Triage',
    icon: 'sparkles',
    to: '/services#ai-automation',
  },
  {
    id: 'it-consulting',
    category: 'Consulting & Design',
    title: 'IT Consulting',
    summary:
      'Clear technology roadmaps, system audits, and build-vs-buy guidance helping leaders invest wisely before implementation begins.',
    capabilityTag: 'Strategy • Roadmaps • Advisory',
    icon: 'compass',
    to: '/services#it-consulting',
  },
  {
    id: 'ui-ux-design',
    category: 'Consulting & Design',
    title: 'UI/UX Design',
    summary:
      'Intuitive customer journeys, interactive prototypes, and accessible design systems that make business software effortless to use.',
    capabilityTag: 'User Flows • Prototypes • Systems',
    icon: 'palette',
    to: '/services#ui-ux-design',
  },
]

export const WHY_PARTNER_ITEMS: WhyPartnerItem[] = [
  {
    id: 'business-outcomes',
    title: 'Business-Aligned Delivery',
    highlight: 'Outcome Focus',
    description:
      'Every solution starts with your operational bottlenecks, customer experience, and budget priorities—never unnecessary complexity.',
  },
  {
    id: 'end-to-end',
    title: 'Unified IT & Digital Partner',
    highlight: 'Full Lifecycle',
    description:
      'From IT consulting and UI/UX design to software, cloud, and automation, work with one accountable partner rather than fragmented vendors.',
  },
  {
    id: 'maintainable',
    title: 'Built for Growth & Ownership',
    highlight: 'Scalable Foundations',
    description:
      'Clean architecture, documented handovers, and reliable cloud foundations ensure your systems stay adaptable as business needs evolve.',
  },
  {
    id: 'transparent',
    title: 'Direct, Honest Collaboration',
    highlight: 'Direct Partnership',
    description:
      'Work directly with our engineering and advisory team through structured milestones, clear communication, and realistic delivery expectations.',
  },
]

export const INDUSTRIES_DATA: IndustryData[] = [
  {
    id: 'education',
    name: 'Education',
    headline: 'Connected learning portals and academic administration platforms',
    summary:
      'Structured digital classrooms, student onboarding workflows, assessment portals, and institutional reporting tools designed for clarity.',
    focusAreas: [
      'Learning management & student portals',
      'Admissions & fee workflow automation',
      'Accessible mobile-first campus experiences',
    ],
    icon: 'graduationCap',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    headline: 'Privacy-conscious scheduling, patient intake, and clinical coordination tools',
    summary:
      'Dependable web and mobile systems that streamline appointment workflows, digital records access, and clinic operations.',
    focusAreas: [
      'Patient scheduling & intake portals',
      'Role-based staff coordination dashboards',
      'Structured audit-ready data architecture',
    ],
    icon: 'heartPulse',
  },
  {
    id: 'retail',
    name: 'Retail',
    headline: 'Unified omnichannel storefronts and inventory visibility',
    summary:
      'Fast digital commerce experiences paired with backend stock synchronization, order tracking, and customer engagement tools.',
    focusAreas: [
      'Custom e-commerce storefronts & catalogs',
      'Order management & fulfillment integrations',
      'POS & inventory reporting workflows',
    ],
    icon: 'store',
  },
  {
    id: 'finance',
    name: 'Finance',
    headline: 'Reliable client portals, reconciliation workflows, and analytical dashboards',
    summary:
      'High-integrity software systems built with strict validation, clear audit trails, and responsive financial reporting.',
    focusAreas: [
      'Automated invoice & reconciliation tools',
      'Secure role-based client dashboards',
      'Structured API integrations & validation',
    ],
    icon: 'landmark',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    headline: 'Production tracking, vendor coordination, and plant operations software',
    summary:
      'Custom operational tools connecting procurement, shop-floor status updates, quality checklists, and dispatch visibility.',
    focusAreas: [
      'Inventory & raw material tracking',
      'Quality inspection & compliance logs',
      'Supplier & dispatch coordination portals',
    ],
    icon: 'factory',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    headline: 'Property discovery platforms, lead pipelines, and tenant management',
    summary:
      'Interactive property showcases, site-visit scheduling, document workflows, and broker/owner dashboards.',
    focusAreas: [
      'Interactive property listing & search portals',
      'Lead tracking & inquiry automation',
      'Lease & maintenance request workflows',
    ],
    icon: 'building2',
  },
  {
    id: 'travel-hospitality',
    name: 'Travel & Hospitality',
    headline: 'Frictionless booking journeys and guest experience platforms',
    summary:
      'Modern reservation interfaces, itinerary builders, and property operations tools built for mobile travelers and hospitality teams.',
    focusAreas: [
      'Direct booking & itinerary engines',
      'Guest communication & check-in flows',
      'Partner & availability management',
    ],
    icon: 'plane',
  },
]

export const SAMPLE_RESOURCES_DATA: SampleResourceData[] = [
  {
    id: 'digital-transformation-growth',
    category: 'Digital Transformation',
    statusBadge: 'Featured Guide',
    title: 'How Digital Transformation Helps Businesses Grow',
    excerpt:
      'A practical guide on replacing fragmented spreadsheets and manual handoffs with connected software that improves visibility and scale.',
    topics: ['Operations Clarity', 'Self-Service Portals', 'Phased Rollout'],
    to: '/resources/how-digital-transformation-helps-businesses-grow',
  },
  {
    id: 'practical-ai-automation',
    category: 'Artificial Intelligence',
    statusBadge: 'Operational Guide',
    title: 'Practical Uses of AI in Business Operations',
    excerpt:
      'Where grounded AI assistants—such as document triage, inquiry routing, and internal knowledge search—deliver dependable day-to-day value.',
    topics: ['Document Triage', 'Human-in-the-Loop', 'Knowledge Search'],
    to: '/resources/practical-uses-of-ai-in-business-operations',
  },
  {
    id: 'cloud-computing-growth',
    category: 'Cloud Computing',
    statusBadge: 'Cloud Guide',
    title: 'Understanding Cloud Computing for Growing Businesses',
    excerpt:
      'Demystifying cloud environments, automated backups, staging separation, and right-sized infrastructure without unnecessary complexity.',
    topics: ['Cloud Readiness', 'Release Reliability', 'Security'],
    to: '/resources/understanding-cloud-computing-for-growing-businesses',
  },
]
