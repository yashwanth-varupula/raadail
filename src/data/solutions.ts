import type {
  DeliveryPhaseData,
  SolutionBlueprintData,
  TechFoundationCategory,
} from '../types/solutions'

export const SOLUTIONS_HERO_CONTENT = {
  eyebrow: 'RAADAIL Business & Enterprise Solutions • Visakhapatnam, Andhra Pradesh',
  headline: 'Solutions That Turn Technology Into Business Value',
  description:
    'From enterprise platforms and business process automation to system integrations and digital transformation, we deliver practical IT and business solutions that improve operational efficiency.',
  primaryCta: { label: 'Explore Business Solutions', targetId: 'solutions-explorer' },
  secondaryCta: { label: 'Discuss Your Project', to: '/contact' },
} as const

export const SOLUTIONS_CATALOG: SolutionBlueprintData[] = [
  {
    id: 'enterprise-software',
    index: '01',
    title: 'Enterprise Software Solutions',
    shortLabel: 'Enterprise Software',
    shortDescription:
      'Tailored core business platforms built around your organizational structure, permissions, and reporting workflows.',
    cardBenefits: [
      'Unified operational data & auditability',
      'Role-based access across departments',
      'Built for long-term code ownership',
    ],
    challenges: [
      'Growing teams outgrowing spreadsheets and disconnected point tools',
      'Rigid off-the-shelf software requiring costly manual workarounds',
      'Lack of unified visibility across approvals, finance, and operations',
    ],
    technologyApproach: [
      'Domain-driven data modeling backed by relational schemas and strict validation',
      'Modular TypeScript web applications paired with clean, documented REST APIs',
      'Granular role-based access control and structured activity logging',
    ],
    keyCapabilities: [
      'Multi-department dashboards and approval pipelines',
      'Structured reporting, CSV/PDF exports, and audit trails',
      'Configurable master data and permission hierarchies',
      'Incremental rollout modules aligned to team adoption',
    ],
    potentialApplications: [
      'Internal Operations Platforms',
      'Resource & Vendor Management Suites',
      'Compliance & Approval Dashboards',
    ],
    businessBenefits: [
      'Consolidates fragmented operational workflows into one dependable platform',
      'Reduces manual errors through schema-enforced validation and clear ownership',
      'Scales smoothly as departments, regions, and user counts expand',
    ],
    icon: 'building',
  },
  {
    id: 'process-automation',
    index: '02',
    title: 'Business Process Automation',
    shortLabel: 'Process Automation',
    shortDescription:
      'Replace repetitive manual handoffs, data re-entry, and email-driven approvals with reliable automated workflows.',
    cardBenefits: [
      'Fewer manual handoff bottlenecks',
      'Consistent rule-based execution',
      'Clear status & exception tracking',
    ],
    challenges: [
      'Staff spending hours copying information between forms, emails, and sheets',
      'Delayed task handoffs and missed follow-ups across operational steps',
      'Limited visibility into where requests or approvals are stalled',
    ],
    technologyApproach: [
      'Event-driven workflow engines and queue workers handling background tasks cleanly',
      'Automated validation, scheduled jobs, and exception notification routing',
      'API and webhook bridges connecting existing email, CRM, and billing tools',
    ],
    keyCapabilities: [
      'Multi-step approval routing with SLA reminders',
      'Automated invoice, form, and notification generation',
      'Real-time workflow status queues and retry handling',
      'Exception alerts for human review when edge cases occur',
    ],
    potentialApplications: [
      'Automated Onboarding & Intake Pipelines',
      'Billing & Purchase Approval Engines',
      'Scheduled Operational Reporting',
    ],
    businessBenefits: [
      'Frees operational teams from repetitive copy-paste administrative work',
      'Improves turnaround consistency across customer and internal requests',
      'Creates a transparent, trackable log of every automated action',
    ],
    icon: 'workflow',
  },
  {
    id: 'ai-solutions',
    index: '03',
    title: 'AI-Powered Solutions',
    shortLabel: 'AI-Powered Solutions',
    shortDescription:
      'Practical AI assistants, document intelligence, and smart triage integrated safely with human-in-the-loop oversight.',
    cardBenefits: [
      'Faster document & inquiry triage',
      'Grounded in verified company data',
      'Human-reviewable outputs',
    ],
    challenges: [
      'High volumes of unstructured PDFs, tickets, or inquiries slowing down teams',
      'Employees struggling to locate answers across scattered internal documents',
      'Concerns around accuracy, hallucinations, and data boundaries in AI tools',
    ],
    technologyApproach: [
      'Retrieval-augmented generation (RAG) anchored strictly to approved internal sources',
      'Structured extraction pipelines turning unstructured text into validated JSON schemas',
      'Confidence thresholds and review queues before triggering downstream actions',
    ],
    keyCapabilities: [
      'Document classification and structured field extraction',
      'Internal knowledge search assistants with source citations',
      'Smart support ticket categorization and draft responses',
      'Role-scoped access controls over indexed knowledge bases',
    ],
    potentialApplications: [
      'Document & Invoice Extraction Pipelines',
      'Internal Knowledge Copilots',
      'Automated Support Triage Assistants',
    ],
    businessBenefits: [
      'Accelerates document-heavy operations without sacrificing verification',
      'Helps teams find accurate answers across internal SOPs and manuals faster',
      'Keeps people in control of final approvals and customer responses',
    ],
    icon: 'sparkles',
  },
  {
    id: 'cloud-modernization',
    index: '04',
    title: 'Cloud Modernization',
    shortLabel: 'Cloud Modernization',
    shortDescription:
      'Transition fragile servers and legacy applications to resilient, automated cloud architectures built for predictability.',
    cardBenefits: [
      'Repeatable CI/CD deployments',
      'Separated staging & production',
      'Improved uptime & observability',
    ],
    challenges: [
      'Manual server deployments causing downtime or environment mismatches',
      'Legacy applications constrained by single-server setups and brittle scripts',
      'Limited visibility into application health, logs, and resource utilization',
    ],
    technologyApproach: [
      'Containerized application packaging paired with automated CI/CD release pipelines',
      'Environment parity across development, staging, and production configurations',
      'Centralized logging, health checks, and automated database backup routines',
    ],
    keyCapabilities: [
      'Cloud architecture setup and incremental migration planning',
      'Automated lint, build, and test gates on every release',
      'Secure secrets management and network boundary configuration',
      'Structured telemetry, alerting, and recovery checklists',
    ],
    potentialApplications: [
      'Legacy Web & API Cloud Migration',
      'Automated CI/CD Release Platforms',
      'Containerized Microservice Foundations',
    ],
    businessBenefits: [
      'Reduces deployment risk with repeatable, tested release pipelines',
      'Makes infrastructure capacity easier to scale alongside business demand',
      'Improves maintainability for both current and future engineering teams',
    ],
    icon: 'cloud',
  },
  {
    id: 'transform-business',
    index: '05',
    title: 'Digital Transformation',
    shortLabel: 'Digital Transformation',
    shortDescription:
      'Modernize operations end to end—uniting custom software, cloud workflows, and user-centric interfaces in phased steps.',
    cardBenefits: [
      'Phased modernization, low disruption',
      'Unified customer & staff experience',
      'Clear ROI-focused milestones',
    ],
    challenges: [
      'Paper-heavy or siloed processes slowing down customer service and leadership insight',
      'Fear of operational disruption during large all-at-once system replacements',
      'Disconnected customer portals and back-office management tools',
    ],
    technologyApproach: [
      'Phased roadmap prioritizing high-friction workflows first with zero big-bang disruption',
      'Cohesive web, mobile, and backend architecture connecting customer touchpoints to ops',
      'Clean UI/UX modernization built around real employee and customer feedback',
    ],
    keyCapabilities: [
      'Operational workflow audit and digital roadmap planning',
      'Phased replacement of manual processes with integrated software',
      'Unified reporting across customer interactions and internal teams',
      'Training documentation and smooth post-launch iteration',
    ],
    potentialApplications: [
      'End-to-End Service Operations Platforms',
      'Paper-to-Digital Field & Office Suites',
      'Unified Customer & Ops Ecosystems',
    ],
    businessBenefits: [
      'Delivers visible operational improvements early through phased milestones',
      'Elevates both customer-facing experiences and internal team productivity',
      'Creates a clean digital foundation ready for automation and analytics',
    ],
    icon: 'refreshCw',
  },
  {
    id: 'portals',
    index: '06',
    title: 'Customer & Employee Portals',
    shortLabel: 'Customer & Staff Portals',
    shortDescription:
      'Self-service web and mobile portals empowering customers, partners, and employees with clarity and instant access.',
    cardBenefits: [
      '24/7 self-service request tracking',
      'Reduced support & email volume',
      'Clean role-based UX across devices',
    ],
    challenges: [
      'Customers and partners repeatedly calling or emailing for status updates and documents',
      'Employees navigating clunky internal tools for leave, onboarding, or task updates',
      'Inconsistent user experience between public websites and logged-in portals',
    ],
    technologyApproach: [
      'Fast, responsive React portals with clear navigation and accessible UI components',
      'Secure token-based authentication, role scoping, and real-time status feeds',
      'Direct integration with core operational databases and notification services',
    ],
    keyCapabilities: [
      'Self-service ticket, order, and document management',
      'Partner/vendor onboarding and submission workspaces',
      'Employee directories, request workflows, and internal knowledge hubs',
      'Mobile-responsive layouts designed for on-the-go access',
    ],
    potentialApplications: [
      'Client Service & Document Portals',
      'Vendor & Partner Collaboration Hubs',
      'Internal Employee Workspaces',
    ],
    businessBenefits: [
      'Cuts routine status-check inquiries so staff can focus on higher-value work',
      'Gives customers, partners, and employees immediate transparency',
      'Strengthens brand trust through a polished, responsive portal experience',
    ],
    icon: 'users',
  },
  {
    id: 'api-integration',
    index: '07',
    title: 'API & System Integration',
    shortLabel: 'API & Integrations',
    shortDescription:
      'Connect payment gateways, CRMs, accounting tools, and custom backends with dependable, well-documented API layers.',
    cardBenefits: [
      'Eliminates duplicate data entry',
      'Reliable webhook & sync pipelines',
      'Clean, documented API contracts',
    ],
    challenges: [
      'Critical business tools operating in silos without sharing customer or order updates',
      'Fragile manual CSV imports/exports causing stale or conflicting data',
      'Third-party integrations failing silently without retries or error visibility',
    ],
    technologyApproach: [
      'Typed REST/GraphQL integration services with schema validation and idempotent retries',
      'Structured webhook handlers and dead-letter monitoring for external events',
      'Clear API gateway boundaries decoupling internal apps from third-party changes',
    ],
    keyCapabilities: [
      'Payment, CRM, ERP, and messaging API integrations',
      'Two-way data synchronization and conflict handling',
      'Custom REST API development for web, mobile, and partner apps',
      'Request logging, rate-limit handling, and error alerting',
    ],
    potentialApplications: [
      'Payment & Accounting Sync Bridges',
      'Unified Customer & Order Data Hubs',
      'Partner & Mobile Backend APIs',
    ],
    businessBenefits: [
      'Keeps customer, order, and billing data consistent across every tool',
      'Removes manual CSV uploads and reconciliation delays',
      'Simplifies adding or swapping third-party tools in the future',
    ],
    icon: 'plug',
  },
  {
    id: 'build-product',
    index: '08',
    title: 'SaaS Product Development',
    shortLabel: 'SaaS Product Build',
    shortDescription:
      'From initial product discovery to multi-tenant SaaS launch—build a scalable digital product on clean foundations.',
    cardBenefits: [
      'Structured MVP-to-scale architecture',
      'Multi-tenant & subscription ready',
      'Clean TypeScript & cloud foundations',
    ],
    challenges: [
      'Translating a product concept into a focused MVP without bloated scope',
      'Ensuring early architecture supports multi-tenancy, billing, and future scale',
      'Maintaining UI polish and code quality while iterating rapidly with early users',
    ],
    technologyApproach: [
      'Iterative product discovery, interactive wireframing, and scoped milestone delivery',
      'Multi-tenant data isolation, authentication, and subscription billing architecture',
      'Modular React/TypeScript frontend paired with scalable cloud-ready backend APIs',
    ],
    keyCapabilities: [
      'MVP product scoping, UI/UX design systems, and clickable prototypes',
      'Tenant-aware authentication, onboarding, and role permissions',
      'Subscription billing, usage tracking, and admin consoles',
      'Automated CI/CD pipelines ready for continuous post-launch releases',
    ],
    potentialApplications: [
      'B2B Vertical SaaS Platforms',
      'Subscription Analytics & Workflow Tools',
      'Multi-Organization Collaboration Products',
    ],
    businessBenefits: [
      'Brings a polished, reliable product to early adopters faster',
      'Avoids costly early rewrites through clean architectural boundaries',
      'Positions your product team for smooth ongoing feature velocity',
    ],
    icon: 'layers',
  },
]

export const SOLUTION_DELIVERY_PROCESS: DeliveryPhaseData[] = [
  {
    step: '01',
    title: 'Understand',
    summary:
      'Align on business challenges, user workflows, technical constraints, and desired operational outcomes.',
    output: 'Solution brief & goals alignment',
  },
  {
    step: '02',
    title: 'Architect',
    summary:
      'Define system boundaries, data schemas, integration contracts, and pragmatic technology choices.',
    output: 'Technical architecture blueprint',
  },
  {
    step: '03',
    title: 'Design',
    summary:
      'Map information architecture, interactive prototypes, and clean UI systems validated with stakeholders.',
    output: 'Interactive UI/UX prototypes',
  },
  {
    step: '04',
    title: 'Develop',
    summary:
      'Implement modular frontend, backend, API, and automation layers through structured, reviewable increments.',
    output: 'Incremental working builds',
  },
  {
    step: '05',
    title: 'Validate',
    summary:
      'Verify functional flows, edge cases, responsive layouts, type safety, and security baselines.',
    output: 'Verified release candidate',
  },
  {
    step: '06',
    title: 'Deploy',
    summary:
      'Release cleanly onto structured cloud environments backed by automated CI/CD and observability.',
    output: 'Production launch & handover docs',
  },
  {
    step: '07',
    title: 'Evolve',
    summary:
      'Support continuous improvements, new feature iterations, and scaling adjustments as your business grows.',
    output: 'Ongoing optimization & roadmap support',
  },
]

export const TECHNOLOGY_FOUNDATION_CATEGORIES: TechFoundationCategory[] = [
  {
    id: 'frontend-portals',
    category: 'Web & Portal Interfaces',
    summary:
      'Accessible, fast single-page and server-rendered interfaces engineered with strict component architecture.',
    stack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'mobile-apps',
    category: 'Mobile & Cross-Platform',
    summary:
      'Consistent iOS and Android experiences built for smooth interactions and field reliability.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Offline Sync Patterns'],
  },
  {
    id: 'backend-apis',
    category: 'Backend & API Services',
    summary:
      'Maintainable server logic, typed endpoints, background queues, and third-party integration bridges.',
    stack: ['Node.js', 'Python', 'REST APIs', 'GraphQL', 'Webhooks'],
  },
  {
    id: 'data-storage',
    category: 'Data & Persistence',
    summary:
      'Structured relational storage, caching layers, and indexed document retrieval for high-integrity workflows.',
    stack: ['PostgreSQL', 'Redis', 'Vector Indexing', 'Schema Migrations'],
  },
  {
    id: 'ai-automation-stack',
    category: 'AI & Workflow Automation',
    summary:
      'Grounded document processing, intelligent triage, and structured orchestration pipelines.',
    stack: ['LLM Integrations', 'RAG Pipelines', 'Structured Extraction', 'Queue Workers'],
  },
  {
    id: 'cloud-devops-stack',
    category: 'Cloud & Delivery Hygiene',
    summary:
      'Automated build verification, containerized environments, and clear operational monitoring.',
    stack: ['Cloud Infrastructure', 'Docker', 'GitHub Actions', 'CI/CD', 'Structured Logging'],
  },
]
