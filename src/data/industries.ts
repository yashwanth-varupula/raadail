import type {
  IndustryProfileData,
  TechnologyCapabilityItem,
} from '../types/industries'

export const INDUSTRIES_HERO_CONTENT = {
  eyebrow: 'RAADAIL Industries • Visakhapatnam, Andhra Pradesh',
  headline: 'Technology Solutions for Every Industry',
  description:
    'Every industry faces unique challenges. We develop digital solutions that help businesses modernize operations, improve experiences and grow through technology.',
  primaryCta: { label: 'Explore Industries', targetId: 'industry-explorer' },
  secondaryCta: { label: 'Discuss Your Requirements', to: '/contact' },
} as const

export const INDUSTRIES_CATALOG: IndustryProfileData[] = [
  {
    id: 'finance',
    index: '01',
    name: 'Banking & Finance',
    shortLabel: 'Banking & Finance',
    shortDescription:
      'High-integrity client portals, reconciliation tools, and automated financial workflows built with security and auditability at the core.',
    opportunities: [
      'Automated reconciliation & reporting',
      'Secure client onboarding portals',
      'API-driven payment & ledger sync',
    ],
    challenges: [
      'Manual spreadsheet reconciliations and fragmented reporting across teams',
      'Complex multi-step customer onboarding and document verification flows',
      'Strict expectations around data validation, access control, and audit trails',
    ],
    digitalSolutions: [
      'Role-based financial dashboards with structured approval workflows',
      'Automated document intake, validation, and exception routing',
      'Encrypted API integrations unifying accounting, billing, and reporting systems',
    ],
    softwareApplications: [
      'Client Portfolio & Advisory Portals',
      'Automated Invoicing & Reconciliation Dashboards',
      'KYC & Document Verification Workflows',
    ],
    businessOpportunities: [
      'Faster onboarding cycles with fewer manual entry errors',
      'Clear real-time visibility into receivables, payouts, and operational metrics',
      'Scalable digital self-service experiences for modern financial clients',
    ],
    icon: 'landmark',
  },
  {
    id: 'healthcare',
    index: '02',
    name: 'Healthcare & Life Sciences',
    shortLabel: 'Healthcare',
    shortDescription:
      'Privacy-conscious scheduling, patient engagement portals, and clinical operations software designed for clarity and reliability.',
    opportunities: [
      'Digital patient intake & scheduling',
      'Care team coordination dashboards',
      'Structured record & lab integrations',
    ],
    challenges: [
      'Phone-heavy appointment scheduling and repetitive paper intake forms',
      'Disconnected communication between front-desk staff, clinicians, and labs',
      'Need for clear role permissions and dependable uptime in daily clinic workflows',
    ],
    digitalSolutions: [
      'Mobile-friendly patient booking, pre-visit forms, and reminder systems',
      'Unified staff coordination portals with role-scoped clinical views',
      'Structured backend workflows for lab reports, prescriptions, and follow-ups',
    ],
    softwareApplications: [
      'Patient Scheduling & Intake Portals',
      'Clinic Operations & Staff Dashboards',
      'Telehealth & Follow-Up Coordination Apps',
    ],
    businessOpportunities: [
      'Reduced administrative bottlenecks at reception and care desks',
      'Smoother patient journeys before, during, and after appointments',
      'Consistent digital records that support coordinated care delivery',
    ],
    icon: 'heartPulse',
  },
  {
    id: 'education',
    index: '03',
    name: 'Education',
    shortLabel: 'Education',
    shortDescription:
      'Connected learning portals, admissions workflows, and campus administration tools built for students, educators, and institutions.',
    opportunities: [
      'Interactive learning & assessment portals',
      'Streamlined admissions & fee workflows',
      'Parent, student & faculty dashboards',
    ],
    challenges: [
      'Disjointed tools for admissions, attendance, course materials, and fee tracking',
      'Clunky legacy portals that struggle on mobile devices for students and parents',
      'Time-consuming manual grading summaries and administrative reporting',
    ],
    digitalSolutions: [
      'Responsive learning management platforms with structured content delivery',
      'End-to-end digital admissions, document upload, and fee payment portals',
      'Unified attendance, assessment, and communication hubs for faculty and families',
    ],
    softwareApplications: [
      'Learning Management Systems (LMS)',
      'Student Admissions & Fee Portals',
      'Campus Attendance & Progress Apps',
    ],
    businessOpportunities: [
      'Accessible mobile-first learning experiences across urban and regional campuses',
      'Less administrative paperwork for educators and institutional staff',
      'Centralized academic visibility across cohorts, batches, and departments',
    ],
    icon: 'graduationCap',
  },
  {
    id: 'retail',
    index: '04',
    name: 'Retail & E-commerce',
    shortLabel: 'Retail & E-commerce',
    shortDescription:
      'Conversion-focused digital storefronts, catalog systems, and inventory synchronization connecting online and physical retail.',
    opportunities: [
      'Custom web & mobile storefronts',
      'Real-time inventory & order sync',
      'AI-assisted product discovery',
    ],
    challenges: [
      'Rigid storefront templates that limit brand differentiation and checkout speed',
      'Out-of-sync stock counts across warehouses, stores, and online channels',
      'Manual order updates, return handling, and customer support inquiries',
    ],
    digitalSolutions: [
      'Custom React/Next.js storefronts engineered for fast browsing and mobile checkout',
      'Centralized inventory, pricing, and fulfillment APIs across channels',
      'Automated order notifications, return workflows, and catalog search enhancements',
    ],
    softwareApplications: [
      'Custom D2C Storefronts & Mobile Shopping Apps',
      'B2B Wholesale Ordering Portals',
      'Omnichannel Inventory & Order Dashboards',
    ],
    businessOpportunities: [
      'Higher checkout completion through fast, friction-free mobile buying flows',
      'Accurate stock visibility that minimizes overselling and fulfillment delays',
      'Direct digital customer relationships without marketplace dependency',
    ],
    icon: 'store',
  },
  {
    id: 'manufacturing',
    index: '05',
    name: 'Manufacturing',
    shortLabel: 'Manufacturing',
    shortDescription:
      'Operational visibility software connecting raw material tracking, production workflows, quality checks, and supplier coordination.',
    opportunities: [
      'Production & shop-floor tracking',
      'Quality inspection checklists',
      'Vendor & dispatch management portals',
    ],
    challenges: [
      'Paper logs and delayed shift reporting obscuring real-time plant status',
      'Fragmented supplier communication, purchase tracking, and material inward logs',
      'Inconsistent quality assurance documentation across production batches',
    ],
    digitalSolutions: [
      'Tablet-friendly shop-floor work order and batch status dashboards',
      'Digital quality inspection forms with photo capture and sign-off trails',
      'Integrated supplier portals tracking purchase orders, deliveries, and dispatch',
    ],
    softwareApplications: [
      'Production & Batch Tracking Portals',
      'Digital Quality Control & Audit Apps',
      'Supplier & Raw Material Coordination Systems',
    ],
    businessOpportunities: [
      'Immediate visibility into bottlenecks, material levels, and order status',
      'Traceable quality records across production runs and shipments',
      'Tighter coordination between procurement, plant floors, and dispatch teams',
    ],
    icon: 'factory',
  },
  {
    id: 'real-estate',
    index: '06',
    name: 'Real Estate & Construction',
    shortLabel: 'Real Estate',
    shortDescription:
      'Property discovery platforms, site-visit pipelines, project progress trackers, and tenant management portals.',
    opportunities: [
      'Interactive property & project portals',
      'Lead & site-visit CRM workflows',
      'Tenant, lease & site progress tracking',
    ],
    challenges: [
      'Leads scattered across spreadsheets, messaging apps, and listing portals',
      'Manual coordination of site visits, project milestones, and buyer documentation',
      'Disconnected maintenance requests and lease renewal tracking for property teams',
    ],
    digitalSolutions: [
      'Interactive property search platforms with floor plans, filters, and inquiry routing',
      'Field-ready construction milestone, snag-list, and vendor reporting apps',
      'Self-service tenant and buyer portals for documents, payments, and service tickets',
    ],
    softwareApplications: [
      'Property Discovery & Listing Platforms',
      'Site Progress & Contractor Tracking Apps',
      'Broker CRM & Tenant Service Portals',
    ],
    businessOpportunities: [
      'Faster response to qualified buyer and tenant inquiries',
      'Transparent milestone reporting across active construction projects',
      'Organized digital document and maintenance management at scale',
    ],
    icon: 'building2',
  },
  {
    id: 'logistics-transportation',
    index: '07',
    name: 'Logistics & Transportation',
    shortLabel: 'Logistics',
    shortDescription:
      'Dispatch coordination, shipment visibility, and fleet workflow platforms suited for regional hubs, ports, and distribution networks.',
    opportunities: [
      'Dispatch & route coordination tools',
      'Digital proof-of-delivery apps',
      'Warehouse & freight visibility portals',
    ],
    challenges: [
      'Manual phone check-ins and delayed paperwork for consignment status updates',
      'Fragmented coordination between warehouses, fleet operators, and clients',
      'Slow invoicing caused by paper bills of lading and proof-of-delivery slips',
    ],
    digitalSolutions: [
      'Mobile driver apps for trip checklists, status updates, and digital proof of delivery',
      'Centralized dispatch boards linking load assignments, hubs, and client tracking',
      'Automated document capture and billing triggers integrated with operations',
    ],
    softwareApplications: [
      'Fleet Dispatch & Shipment Tracking Portals',
      'Mobile Driver & Proof-of-Delivery Apps',
      'Warehouse Dock & Consignment Dashboards',
    ],
    businessOpportunities: [
      'Real-time consignment visibility for shippers and operations managers',
      'Faster billing turnaround through instant digital delivery confirmation',
      'Lower coordination overhead across port, warehouse, and last-mile routes',
    ],
    icon: 'truck',
  },
  {
    id: 'travel-hospitality',
    index: '08',
    name: 'Travel & Hospitality',
    shortLabel: 'Travel & Hospitality',
    shortDescription:
      'Modern direct-booking journeys, itinerary planners, and guest operations software built for travelers and hospitality teams.',
    opportunities: [
      'Direct booking & itinerary engines',
      'Mobile guest check-in & concierge',
      'Property & partner operations portals',
    ],
    challenges: [
      'Heavy reliance on third-party aggregators due to dated direct booking sites',
      'Manual guest inquiries, room/package availability updates, and itinerary edits',
      'Disconnected housekeeping, front-desk, and local partner coordination',
    ],
    digitalSolutions: [
      'Fast, mobile-first reservation and custom package booking web applications',
      'Automated booking confirmations, pre-arrival check-in, and guest messaging',
      'Unified staff operations dashboards for availability, requests, and partners',
    ],
    softwareApplications: [
      'Direct Booking & Package Platforms',
      'Digital Guest Concierge & Check-In Apps',
      'Property & Tour Operations Dashboards',
    ],
    businessOpportunities: [
      'Increased direct bookings through seamless mobile discovery and checkout',
      'More responsive guest communication before and during stays',
      'Centralized visibility across seasonal pricing, inventory, and partner bookings',
    ],
    icon: 'plane',
  },
  {
    id: 'startups-technology',
    index: '09',
    name: 'Startups & Technology',
    shortLabel: 'Startups & Tech',
    shortDescription:
      'Dedicated product engineering from MVP architecture to scalable SaaS platforms, AI features, and cloud-ready releases.',
    opportunities: [
      'MVP scoping & rapid product launch',
      'Multi-tenant SaaS architecture',
      'AI feature & API ecosystem design',
    ],
    challenges: [
      'Turning an early product vision into a reliable v1 without over-engineering',
      'Balancing fast iteration with clean architecture that will not require an early rewrite',
      'Integrating AI capabilities, billing, authentication, and cloud CI/CD cleanly',
    ],
    digitalSolutions: [
      'Pragmatic MVP scoping, interactive UX prototypes, and iterative milestone releases',
      'Strict TypeScript full-stack foundations with clean API and database schemas',
      'Cloud-native deployments, automated testing gates, and modular feature growth',
    ],
    softwareApplications: [
      'Multi-Tenant SaaS Web Platforms',
      'Customer-Facing Mobile Companions',
      'AI Copilots & Developer API Portals',
    ],
    businessOpportunities: [
      'Faster path from concept validation to production-ready customer onboarding',
      'Maintainable codebase ready for future internal engineering hires',
      'Flexible product foundation built to adapt as user feedback arrives',
    ],
    icon: 'rocket',
  },
]

export const INDUSTRY_TECH_CAPABILITIES: TechnologyCapabilityItem[] = [
  {
    id: 'custom-software',
    title: 'Custom Software',
    description:
      'Bespoke business applications engineered around your exact operational rules, approval flows, and security requirements.',
    examples: 'Internal portals, role-based dashboards, workflow engines',
    icon: 'code',
  },
  {
    id: 'web-mobile',
    title: 'Web and Mobile Applications',
    description:
      'Responsive web platforms and cross-platform iOS/Android apps delivering consistent experiences for customers and field teams.',
    examples: 'React portals, customer apps, offline-aware field tools',
    icon: 'smartphone',
  },
  {
    id: 'ai-automation',
    title: 'AI and Automation',
    description:
      'Practical workflow automation, document triage, and knowledge assistants integrated cleanly with human-in-the-loop oversight.',
    examples: 'Document extraction, inquiry routing, smart assistants',
    icon: 'sparkles',
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud Infrastructure',
    description:
      'Structured cloud environments, CI/CD pipelines, and observability baselines designed for predictable scaling and uptime.',
    examples: 'Azure / AWS setup, containerized workloads, automated CI/CD',
    icon: 'cloud',
  },
  {
    id: 'data-integration',
    title: 'Data Integration',
    description:
      'Reliable API bridges and synchronized data pipelines connecting billing, CRM, inventory, and reporting systems.',
    examples: 'REST / GraphQL APIs, webhook orchestration, ETL sync',
    icon: 'database',
  },
  {
    id: 'digital-platforms',
    title: 'Digital Platforms',
    description:
      'End-to-end multi-user ecosystems uniting portals, partner workflows, analytics, and commerce in one cohesive platform.',
    examples: 'Multi-tenant SaaS, B2B marketplaces, partner ecosystems',
    icon: 'layers',
  },
]
