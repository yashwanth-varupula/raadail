import type {
  ServiceDetailData,
  WhyRaadailPillar,
  WorkflowStageData,
} from '../types/services'

export const SERVICES_HERO_CONTENT = {
  eyebrow: 'RAADAIL Services • IT Services & Business Solutions',
  headline: 'Technology Solutions Built Around Your Business',
  description:
    'RAADAIL – IT Services & Business Solutions partners with organizations to build dependable software, modernize operations on the cloud, automate manual workflows, and design digital experiences aligned with real commercial goals.',
  primaryCta: { label: 'Discuss Your Project', to: '/contact' },
  secondaryCta: { label: 'Explore Our Services', targetId: 'services-overview' },
} as const

export const SERVICES_CATALOG: ServiceDetailData[] = [
  {
    id: 'custom-software',
    index: '01',
    category: 'Development',
    title: 'Software Development',
    shortLabel: 'Software Development',
    tagline: 'Purpose-built business software shaped around your exact operations.',
    description:
      'When off-the-shelf software forces costly workarounds or disconnected spreadsheets, we design and build tailored business systems aligned with your approval flows, team roles, and reporting standards.',
    capabilities: [
      'Bespoke business operations platforms, billing modules, and management tools',
      'Role-based access permissions and clear audit trails across departments',
      'Legacy system modernization and connecting existing company databases',
      'Automated operational reporting, approvals, and document workflows',
    ],
    technologies: [
      'Custom Web & Desktop Portals',
      'Enterprise Databases',
      'Role-Based Security',
      'API & ERP Integrations',
    ],
    benefits: [
      'Eliminates manual spreadsheet reconciliation and duplicate data entry',
      'Fits your actual company process instead of forcing staff into rigid templates',
      'Gives leadership clear ownership of core operational workflows and data',
    ],
    ctaLabel: 'Scope Software Development',
    icon: 'code',
  },
  {
    id: 'web-development',
    index: '02',
    category: 'Development',
    title: 'Web Development',
    shortLabel: 'Web Development',
    tagline: 'Business websites, customer portals, and web platforms built for conversion.',
    description:
      'We deliver fast, accessible company websites, client self-service portals, and web applications designed to strengthen digital credibility, simplify customer onboarding, and support day-to-day operations.',
    capabilities: [
      'Corporate websites, service portals, and conversion-focused landing platforms',
      'Customer and partner self-service portals with real-time request tracking',
      'Internal admin dashboards connecting inquiries directly to operational queues',
      'Mobile responsiveness, accessibility standards, and search engine visibility',
    ],
    technologies: [
      'Responsive Web Portals',
      'Modern Frontend & APIs',
      'SEO & Accessibility',
      'Structured Content Systems',
    ],
    benefits: [
      'Presents your business credibly across desktop, tablet, and mobile devices',
      'Reduces phone and email support load through clear customer self-service',
      'Provides a flexible web foundation that grows easily with new offerings',
    ],
    ctaLabel: 'Discuss Web Development',
    icon: 'globe',
  },
  {
    id: 'mobile-development',
    index: '03',
    category: 'Development',
    title: 'Mobile App Development',
    shortLabel: 'Mobile App Development',
    tagline: 'Dependable iOS and Android apps connecting customers and field teams.',
    description:
      'We create intuitive iOS and Android mobile applications tailored for customer engagement, service bookings, and field-workforce coordination—keeping teams connected wherever operations take place.',
    capabilities: [
      'Customer-facing iOS and Android applications for bookings, orders, and updates',
      'Field-service and delivery companion apps with offline-tolerant sync',
      'Secure login, push notifications, and real-time operational updates',
      'Store release preparation and ongoing platform updates',
    ],
    technologies: [
      'iOS & Android Delivery',
      'Cross-Platform Architecture',
      'Offline-Ready Sync',
      'Push & Real-Time Feeds',
    ],
    benefits: [
      'Reaches customers directly on mobile with fast, consistent usability',
      'Improves field-team accuracy by replacing paper checklists with mobile workflows',
      'Synchronizes mobile activity seamlessly with central office dashboards',
    ],
    ctaLabel: 'Plan a Mobile App',
    icon: 'smartphone',
  },
  {
    id: 'ecommerce',
    index: '04',
    category: 'Development',
    title: 'E-commerce Solutions',
    shortLabel: 'E-commerce Solutions',
    tagline: 'Digital storefronts, B2B ordering portals, and streamlined checkout flows.',
    description:
      'We build reliable online stores and B2B ordering platforms with intuitive product discovery, integrated payment gateways, and unified order and inventory workflows for retail and wholesale teams.',
    capabilities: [
      'Custom digital storefronts optimized for fast mobile browsing and checkout',
      'B2B wholesale ordering portals with tier pricing and account history',
      'Payment gateway integration, invoicing, and order-status notifications',
      'Merchant inventory, catalog, and fulfillment management dashboards',
    ],
    technologies: [
      'Storefronts & B2B Portals',
      'Payment Gateways',
      'Catalog & Search',
      'Order & Inventory Sync',
    ],
    benefits: [
      'Increases checkout completion with smooth desktop and mobile buying journeys',
      'Keeps product stock and order statuses synchronized across channels',
      'Supports both direct consumers and repeat wholesale accounts cleanly',
    ],
    ctaLabel: 'Plan E-commerce Solutions',
    icon: 'shoppingBag',
  },
  {
    id: 'cloud-computing',
    index: '05',
    category: 'Cloud & Automation',
    title: 'Cloud Computing',
    shortLabel: 'Cloud Computing',
    tagline: 'Reliable cloud environments, migration planning, and scalable capacity.',
    description:
      'We help businesses transition from fragile single-server setups to structured cloud infrastructure—improving availability, data protection, and capacity predictability without unnecessary cloud waste.',
    capabilities: [
      'Cloud architecture setup and workload migration on Azure or AWS',
      'Separated development, staging, and production business environments',
      'Automated backup policies, access governance, and disaster readiness',
      'Cost-conscious resource sizing aligned with actual business usage',
    ],
    technologies: [
      'Microsoft Azure',
      'AWS',
      'Managed Databases',
      'Cloud Storage & Backups',
    ],
    benefits: [
      'Protects business continuity with dependable uptime and tested backups',
      'Allows computing capacity to scale cleanly alongside seasonal or customer growth',
      'Eliminates costly manual infrastructure guesswork and over-provisioning',
    ],
    ctaLabel: 'Discuss Cloud Computing',
    icon: 'cloud',
  },
  {
    id: 'devops-automation',
    index: '06',
    category: 'Cloud & Automation',
    title: 'DevOps & Automation',
    shortLabel: 'DevOps & Automation',
    tagline: 'Automated release workflows, environment consistency, and observability.',
    description:
      'We streamline how business software is built, verified, and released into production—replacing risky manual deployments with repeatable pipelines, automated health monitoring, and clear operational alerts.',
    capabilities: [
      'Automated build, verification, and zero-downtime deployment pipelines',
      'Containerized workloads ensuring consistent behavior across environments',
      'Operational health monitoring, error tracking, and structured logs',
      'Automated environment provisioning and configuration governance',
    ],
    technologies: [
      'CI/CD Release Pipelines',
      'Containerization',
      'Health Monitoring',
      'Infrastructure Automation',
    ],
    benefits: [
      'Delivers updates to customers faster with significantly lower release risk',
      'Detects operational issues early through proactive logging and alerts',
      'Reduces downtime caused by environment mismatches or manual mistakes',
    ],
    ctaLabel: 'Discuss DevOps & Automation',
    icon: 'workflow',
  },
  {
    id: 'ai-automation',
    index: '07',
    category: 'Cloud & Automation',
    title: 'AI & Business Automation',
    shortLabel: 'AI & Automation',
    tagline: 'Practical intelligent workflows that eliminate repetitive operational work.',
    description:
      'We embed AI and workflow automation into everyday business processes—helping teams route inquiries, extract document data, search internal knowledge, and connect tools with clear human oversight.',
    capabilities: [
      'Automated document extraction, classification, and validation routing',
      'Internal knowledge assistants grounded in verified company policies and SOPs',
      'Automated inquiry triage, approval notifications, and task escalation',
      'Cross-system workflow integration connecting email, CRM, billing, and sheets',
    ],
    technologies: [
      'Workflow Orchestration',
      'Grounded AI Assistants',
      'Document Processing',
      'System Integrations',
    ],
    benefits: [
      'Saves hours of repetitive manual copying and document sorting every week',
      'Improves response consistency across sales, support, and back-office teams',
      'Maintains accountability with human review checkpoints on key decisions',
    ],
    ctaLabel: 'Explore AI & Automation',
    icon: 'sparkles',
  },
  {
    id: 'it-consulting',
    index: '08',
    category: 'Consulting & Design',
    title: 'IT Consulting',
    shortLabel: 'IT Consulting',
    tagline: 'Pragmatic technology strategy, system audits, and clear roadmaps.',
    description:
      'Before committing major budget or disrupting daily operations, we advise business leaders on technology selection, build-vs-buy decisions, system consolidation, and phased modernization priorities.',
    capabilities: [
      'Business requirement discovery and operational workflow assessments',
      'Build-vs-buy evaluations and vendor/tool consolidation guidance',
      'Existing software, security, and scalability readiness reviews',
      'Phased digital transformation and MVP delivery roadmaps',
    ],
    technologies: [
      'Technology Roadmaps',
      'System & Vendor Advisory',
      'Architecture Reviews',
      'Digital Strategy',
    ],
    benefits: [
      'Prevents expensive technology missteps before development begins',
      'Aligns IT investments directly with measurable business priorities and budget',
      'Gives stakeholders a clear, phased execution plan with transparent milestones',
    ],
    ctaLabel: 'Book IT Consulting',
    icon: 'compass',
  },
  {
    id: 'ui-ux-design',
    index: '09',
    category: 'Consulting & Design',
    title: 'UI/UX Design',
    shortLabel: 'UI/UX Design',
    tagline: 'High-clarity interfaces and intuitive journeys that users adopt quickly.',
    description:
      'Software only delivers business value when customers and employees find it easy to use. We map user journeys, validate clickable prototypes early, and create accessible interfaces tailored to real workflows.',
    capabilities: [
      'Customer journey mapping, information architecture, and wireframing',
      'Interactive prototypes for stakeholder validation before implementation',
      'Accessible component libraries and consistent visual design systems',
      'Usability optimization across desktop, tablet, and mobile screens',
    ],
    technologies: [
      'Interactive Prototyping',
      'Design Systems',
      'User Journey Mapping',
      'WCAG Accessibility',
    ],
    benefits: [
      'Validates business workflows visually before investing in full development',
      'Boosts user adoption and lowers training time for internal teams',
      'Reduces support confusion through clear hierarchy and responsive design',
    ],
    ctaLabel: 'Discuss UI/UX Design',
    icon: 'palette',
  },
]

export const SERVICE_CATEGORIES = [
  'Development',
  'Cloud & Automation',
  'Consulting & Design',
] as const

export const DEVELOPMENT_APPROACH: WorkflowStageData[] = [
  {
    step: '01',
    title: 'Discover',
    summary:
      'Understand your business objectives, operational bottlenecks, customer journeys, and practical constraints.',
    deliverable: 'Requirements brief & scope alignment',
  },
  {
    step: '02',
    title: 'Plan',
    summary:
      'Define solution architecture, milestone priorities, integration boundaries, and realistic timelines.',
    deliverable: 'Solution roadmap & delivery plan',
  },
  {
    step: '03',
    title: 'Design',
    summary:
      'Create wireframes, user flows, and responsive interface prototypes validated with stakeholders before building.',
    deliverable: 'UI/UX prototypes & design system',
  },
  {
    step: '04',
    title: 'Develop',
    summary:
      'Deliver software, portals, cloud setups, and automated workflows in transparent, reviewable increments.',
    deliverable: 'Incremental working releases',
  },
  {
    step: '05',
    title: 'Verify',
    summary:
      'Validate business workflows, edge cases, mobile usability, security hygiene, and release readiness.',
    deliverable: 'Verified production candidate',
  },
  {
    step: '06',
    title: 'Deploy',
    summary:
      'Launch reliably onto structured cloud environments with monitoring, documentation, and smooth handover.',
    deliverable: 'Live rollout & documentation',
  },
  {
    step: '07',
    title: 'Support',
    summary:
      'Provide continuous maintenance, operational monitoring, and iterative enhancements as your business grows.',
    deliverable: 'Ongoing reliability & evolution',
  },
]

export const WHY_RAADAIL_PILLARS: WhyRaadailPillar[] = [
  {
    title: 'Business-Focused Solutions',
    description:
      'Every recommendation starts from your operational workflow, customer experience, and commercial priorities—never unnecessary complexity.',
    highlight: 'Aligned to goals',
  },
  {
    title: 'Scalable Foundations',
    description:
      'Modular systems, clear integrations, and structured data layers designed to expand smoothly as your organization grows.',
    highlight: 'Built to evolve',
  },
  {
    title: 'Proven Modern Technology',
    description:
      'We select reliable, well-supported platforms across web, mobile, cloud, and practical AI to protect long-term maintainability.',
    highlight: 'Dependable stack',
  },
  {
    title: 'Quality-Driven Delivery',
    description:
      'Structured verification, responsive testing, security hygiene, and clear documentation are built into every project milestone.',
    highlight: 'Consistent standards',
  },
  {
    title: 'Transparent Collaboration',
    description:
      'Direct communication with our engineering team, honest technical advice, and predictable milestone visibility throughout delivery.',
    highlight: 'Accountable partner',
  },
]
