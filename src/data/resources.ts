import type { ResourceArticle, ResourceCategory } from '../types/resources'

export const RESOURCES_HERO_CONTENT = {
  eyebrow: 'RAADAIL Resources • Transforming Ideas Into Impact.',
  headline: 'Insights That Move Technology Forward.',
  description:
    'Explore practical perspectives, development guides and technology insights to help businesses make smarter digital decisions.',
  ctaLabel: 'Explore Resources',
  ctaTargetId: 'featured-resource',
} as const

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'All Resources',
  'Web Development',
  'Mobile App Development',
  'Artificial Intelligence',
  'Business Automation',
  'Cloud Computing',
  'Digital Transformation',
  'Software Engineering',
]

export const FEATURED_ARTICLE: ResourceArticle = {
  slug: 'how-digital-transformation-helps-businesses-grow',
  title: 'How Digital Transformation Helps Businesses Grow',
  category: 'Digital Transformation',
  shortDescription:
    'A practical look at how replacing fragmented spreadsheets and manual handoffs with connected software creates operational clarity and room to scale.',
  readingTime: '6 min read',
  guideLabel: 'Featured Guide',
  artwork: 'transformation',
  isFeatured: true,
  introduction:
    'Digital transformation is often discussed as an abstract enterprise buzzword, yet for growing organizations its real value is concrete: removing daily operational friction so teams can serve customers faster, make clearer decisions, and scale without proportional administrative overhead.',
  sections: [
    {
      heading: 'Moving Beyond Fragmented Spreadsheets and Email Chains',
      paragraphs: [
        'Many capable businesses run critical workflows across disconnected spreadsheets, messaging threads, and manual email approvals. While that setup works early on, it breaks down as customer volume, staff count, or compliance expectations grow—leading to duplicate data entry, version confusion, and slow reporting.',
        'Replacing fragmented tracking with a purpose-built web portal or operational database establishes a single source of truth. Teams spend less time reconciling files and more time acting on accurate, up-to-date information.',
      ],
    },
    {
      heading: 'Improving Both Customer Experience and Internal Velocity',
      paragraphs: [
        'Digital transformation delivers the strongest return when customer-facing convenience and back-office clarity are designed together. When a customer submits an onboarding request, booking, or support ticket through a responsive self-service portal, structured data flows directly into internal team queues.',
      ],
      bullets: [
        'Customers gain transparent status visibility instead of waiting on phone or email follow-ups',
        'Internal staff work from prioritized queues with validated inputs rather than incomplete forms',
        'Leadership gains real-time operational visibility without manual end-of-week spreadsheet compilation',
      ],
    },
    {
      heading: 'Taking a Phased, Low-Disruption Approach',
      paragraphs: [
        'Successful modernization rarely requires replacing every tool overnight. Starting with one high-friction bottleneck—such as intake workflows, invoicing handoffs, or field reporting—allows teams to adopt better software incrementally while protecting day-to-day continuity.',
      ],
    },
  ],
  keyTakeaways: [
    'Focus transformation on concrete workflow bottlenecks rather than technology for its own sake.',
    'Connect customer portals directly to internal operational systems to eliminate duplicate entry.',
    'Roll out improvements in focused phases so teams adopt new tools with minimal disruption.',
  ],
}

export const RESOURCE_LIBRARY_ARTICLES: ResourceArticle[] = [
  {
    slug: 'understanding-modern-web-application-architecture',
    anchorId: 'scalable-web',
    title: 'Understanding Modern Web Application Architecture',
    category: 'Web Development',
    shortDescription:
      'How modular component boundaries, typed API contracts, and structured state management keep growing web platforms fast and maintainable.',
    readingTime: '7 min read',
    guideLabel: 'Technical Guide',
    artwork: 'web-arch',
    introduction:
      'A web application can look polished on launch day and still become painfully slow to modify six months later if its underlying architecture blurs UI presentation, business rules, and data fetching together.',
    sections: [
      {
        heading: 'Separating UI Components, Domain Data, and API Layers',
        paragraphs: [
          'Maintainable web architectures divide responsibilities cleanly. Reusable UI primitives handle typography, layout, and accessibility; feature sections compose those primitives around domain workflows; and dedicated data/service layers manage network requests and validation.',
          'When each layer has clear boundaries, updating a visual layout or swapping a backend endpoint does not trigger cascading regressions across unrelated pages.',
        ],
      },
      {
        heading: 'Why Strict Type Contracts Matter End to End',
        paragraphs: [
          'Using TypeScript across frontend interfaces and API response shapes catches mismatched field names and missing null checks at build time rather than in front of live users. Combined with schema validation at API boundaries, teams gain confidence when refactoring or adding new workflows.',
        ],
      },
      {
        heading: 'Designing for Core Performance and Accessibility',
        paragraphs: [
          'Modern architecture is not only about developer ergonomics—it directly affects user experience through bundle splitting, semantic HTML landmarks, keyboard navigation, and predictable loading states.',
        ],
        bullets: [
          'Keep shared primitives small, composable, and free of business-specific coupling',
          'Code-split heavy routes when application footprints expand',
          'Enforce accessible contrast, focus rings, and responsive spacing in the design system',
        ],
      },
    ],
    keyTakeaways: [
      'Separate reusable UI primitives from domain data and network fetching.',
      'Strict TypeScript contracts reduce runtime surprises during feature expansion.',
      'Accessibility and performance belong in foundational architecture, not post-launch patches.',
    ],
  },
  {
    slug: 'choose-between-native-and-cross-platform-mobile-apps',
    title: 'How to Choose Between Native and Cross-Platform Mobile Apps',
    category: 'Mobile App Development',
    shortDescription:
      'A practical decision framework comparing native iOS/Android development with cross-platform React Native architectures.',
    readingTime: '6 min read',
    guideLabel: 'Architecture Guide',
    artwork: 'mobile-choice',
    introduction:
      'When planning a mobile application, one of the earliest architectural decisions is whether to build separate native iOS and Android codebases or adopt a cross-platform framework. The right choice depends on product requirements, hardware depth, and maintenance capacity.',
    sections: [
      {
        heading: 'When Cross-Platform Delivers Clear Advantages',
        paragraphs: [
          'For most business applications—such as customer portals, booking companions, field service checklists, and commerce apps—cross-platform frameworks like React Native allow a single TypeScript engineering team to ship consistent experiences to both iOS and Android from a shared codebase.',
          'Shared business logic, API integrations, and validation rules translate directly into faster feature parity between platforms and lower ongoing maintenance effort.',
        ],
      },
      {
        heading: 'When Native Development Makes More Sense',
        paragraphs: [
          'Dedicated Swift and Kotlin codebases remain valuable when an application relies heavily on low-level device hardware, custom 3D rendering, intensive background audio/video processing, or immediate day-one adoption of brand-new OS capabilities.',
        ],
        bullets: [
          'Choose cross-platform when speed to both stores, shared web/TypeScript talent, and unified workflows matter most',
          'Choose native when hardware-level tuning, complex media pipelines, or platform-exclusive APIs dominate the roadmap',
          'Remember that cross-platform apps can still bridge to custom native modules for isolated device features',
        ],
      },
    ],
    keyTakeaways: [
      'Cross-platform frameworks fit most business, portal, and field-workflow mobile apps cleanly.',
      'Reserve separate native codebases for hardware-intensive or specialized platform workloads.',
      'Factor long-term maintenance and release parity into the initial stack decision.',
    ],
  },
  {
    slug: 'practical-uses-of-ai-in-business-operations',
    anchorId: 'ai-workflows',
    title: 'Practical Uses of AI in Business Operations',
    category: 'Artificial Intelligence',
    shortDescription:
      'Where grounded AI—such as document triage, internal knowledge search, and structured extraction—delivers dependable operational value.',
    readingTime: '6 min read',
    guideLabel: 'Operational Guide',
    artwork: 'ai-ops',
    introduction:
      'Artificial intelligence creates the most reliable business value not as an autonomous replacement for judgment, but as an assistant that structures messy inputs, surfaces verified internal knowledge, and accelerates routine review work.',
    sections: [
      {
        heading: 'High-Signal Use Cases Over Speculative Hype',
        paragraphs: [
          'Teams often see immediate benefits when applying language models to bounded operational bottlenecks: categorizing incoming support requests, summarizing long email threads into structured fields, or extracting line items from vendor PDFs.',
          'Because these workflows operate on concrete inputs and produce structured schemas, engineers can validate outputs automatically before saving records.',
        ],
      },
      {
        heading: 'Grounding Assistants in Verified Internal Knowledge',
        paragraphs: [
          'Retrieval-augmented generation (RAG) pairs search over approved internal manuals, SOPs, and policy documents with natural-language synthesis. By citing exact source passages and scoping retrieval to user permissions, internal assistants stay grounded and auditable.',
        ],
        bullets: [
          'Constrain AI outputs to validated schemas when integrating with databases',
          'Keep human review checkpoints on customer-facing or financial decisions',
          'Log prompts, retrieved sources, and confidence signals for continuous quality monitoring',
        ],
      },
    ],
    keyTakeaways: [
      'Target bounded, high-volume tasks like triage, summarization, and document extraction first.',
      'Ground internal AI assistants strictly in approved, permission-scoped knowledge sources.',
      'Combine automated schema validation with human-in-the-loop review for critical actions.',
    ],
  },
  {
    slug: 'automating-repetitive-business-processes',
    title: 'Automating Repetitive Business Processes',
    category: 'Business Automation',
    shortDescription:
      'A step-by-step approach to identifying manual workflow bottlenecks, connecting tools via APIs, and building reliable automated pipelines.',
    readingTime: '5 min read',
    guideLabel: 'Workflow Guide',
    artwork: 'automation',
    introduction:
      'Every growing organization accumulates repetitive glue work: copying form submissions into CRMs, chasing multi-step approvals over chat, or compiling weekly status exports across tools. Structured workflow automation turns those fragile manual handoffs into dependable background processes.',
    sections: [
      {
        heading: 'Mapping the Process Before Writing Automation Code',
        paragraphs: [
          'Automating a confusing manual process only accelerates confusion. Effective automation starts by documenting triggers, required validations, decision branches, exception cases, and who owns an issue if an external API temporarily fails.',
        ],
      },
      {
        heading: 'Building Resilient Event and Queue Pipelines',
        paragraphs: [
          'Reliable business automation uses idempotent API handlers, background job queues, and automatic retries with alerting. If a downstream accounting or email provider experiences a brief outage, queued tasks wait and retry cleanly instead of silently dropping customer records.',
        ],
        bullets: [
          'Start with workflows that occur frequently and follow consistent business rules',
          'Design clear audit logs so teams can trace every automated update or notification',
          'Provide simple manual override screens for unusual edge cases',
        ],
      },
    ],
    keyTakeaways: [
      'Clarify triggers, rules, and exception handling before automating any workflow.',
      'Use queues and idempotent retries so transient network failures never lose data.',
      'Maintain transparent activity logs for every automated step.',
    ],
  },
  {
    slug: 'understanding-cloud-computing-for-growing-businesses',
    anchorId: 'cloud-readiness',
    title: 'Understanding Cloud Computing for Growing Businesses',
    category: 'Cloud Computing',
    shortDescription:
      'Demystifying cloud environments, CI/CD pipelines, environment separation, and right-sized infrastructure without unnecessary complexity.',
    readingTime: '6 min read',
    guideLabel: 'Cloud Guide',
    artwork: 'cloud',
    introduction:
      'Cloud computing is often misunderstood as either an expensive enterprise luxury or a magical fix for application issues. In practice, thoughtful cloud adoption gives growing businesses predictable environments, automated backups, and capacity that scales alongside actual demand.',
    sections: [
      {
        heading: 'Environment Parity: Development, Staging, and Production',
        paragraphs: [
          'One of the highest-value practices in cloud engineering is separating staging from production. Teams validate new features, database migrations, and integrations in an isolated staging environment that mirrors production before customers ever interact with changes.',
        ],
      },
      {
        heading: 'Right-Sizing Infrastructure and Automating Releases',
        paragraphs: [
          'Growing applications rarely need complex multi-cluster orchestration on day one. Managed databases, containerized services, automated CI/CD checks, and structured logging provide strong reliability while keeping operational overhead and monthly cloud spend easy to understand.',
        ],
        bullets: [
          'Automate lint, type checks, and builds before any code reaches production',
          'Keep secrets and credentials in managed environment vaults, never source code',
          'Configure automated database backups and test recovery steps periodically',
        ],
      },
    ],
    keyTakeaways: [
      'Separate staging and production environments to eliminate risky live guesswork.',
      'Choose managed, right-sized cloud services before introducing complex orchestration.',
      'Pair automated CI/CD pipelines with tested backup and monitoring routines.',
    ],
  },
  {
    slug: 'why-every-business-needs-a-strong-digital-presence',
    title: 'Why Every Business Needs a Strong Digital Presence',
    category: 'Digital Transformation',
    shortDescription:
      'Why fast, clear, mobile-ready web platforms and self-service touchpoints form the foundation of modern customer trust and lead conversion.',
    readingTime: '5 min read',
    guideLabel: 'Strategy Guide',
    artwork: 'digital-presence',
    introduction:
      'Before a prospective customer ever schedules a call or visits an office, they evaluate your credibility online. A slow, outdated, or confusing digital presence quietly undermines trust—while a structured, responsive web platform communicates clarity and competence immediately.',
    sections: [
      {
        heading: 'Clarity, Speed, and Mobile Usability Drive First Impressions',
        paragraphs: [
          'Most initial discovery happens on mobile devices or compact laptop screens. Visitors look for clear explanations of what your business offers, who you help, and how to take the next step within seconds.',
          'Clean typography, fast page loads, accessible contrast, and intuitive navigation turn passive visitors into informed inquiries.',
        ],
      },
      {
        heading: 'Connecting Your Public Site to Real Workflows',
        paragraphs: [
          'A strong digital presence goes beyond static brochure pages. Connecting contact inquiries, service selectors, or client portals directly to structured internal workflows ensures every prospect receives a timely, organized response.',
        ],
        bullets: [
          'State services, capabilities, and contact channels transparently without clutter',
          'Design mobile layouts with the same care as desktop views',
          'Provide clear, low-friction paths from exploration to direct conversation',
        ],
      },
    ],
    keyTakeaways: [
      'Fast, mobile-friendly design and clear messaging build immediate buyer confidence.',
      'Treat your website as an active operational entry point, not a static flyer.',
      'Honest, transparent communication outperforms generic marketing claims.',
    ],
  },
  {
    slug: 'software-development-lifecycle-explained',
    title: 'Software Development Lifecycle Explained',
    category: 'Software Engineering',
    shortDescription:
      'An accessible breakdown of how professional software moves from discovery and planning through design, engineering, testing, and support.',
    readingTime: '7 min read',
    guideLabel: 'Engineering Guide',
    artwork: 'sdlc',
    introduction:
      'Understanding the Software Development Lifecycle (SDLC) helps business stakeholders and engineering teams collaborate effectively. Rather than treating software as a black box, a structured lifecycle makes scope, trade-offs, and progress visible at every stage.',
    sections: [
      {
        heading: 'Discovery, Architecture, and Design Come First',
        paragraphs: [
          'Skipping discovery to start coding immediately is one of the most common sources of rework. Clarifying user roles, edge cases, data structures, and interactive wireframes early resolves expensive misunderstandings while changes are still inexpensive.',
        ],
      },
      {
        heading: 'Iterative Development, Testing, and Post-Launch Support',
        paragraphs: [
          'During development, breaking work into incremental milestones allows stakeholders to review working software early and often. Automated linting, type checks, responsive browser testing, and clean deployment pipelines turn launch day from a stressful event into a routine milestone.',
        ],
        bullets: [
          'Discover & Plan: align business objectives with technical boundaries',
          'Design & Develop: validate UX flows and build modular, reviewed code',
          'Test, Deploy & Support: verify quality before release and iterate continuously afterward',
        ],
      },
    ],
    keyTakeaways: [
      'Early discovery and design validation prevent costly mid-project rewrites.',
      'Incremental working milestones keep business and engineering teams aligned.',
      'Software delivery continues after launch through monitoring, support, and thoughtful iteration.',
    ],
  },
  {
    slug: 'building-secure-and-scalable-software-applications',
    title: 'Building Secure and Scalable Software Applications',
    category: 'Software Engineering',
    shortDescription:
      'Essential architectural habits—input validation, least-privilege access, clean data indexing, and observability—that protect growing systems.',
    readingTime: '8 min read',
    guideLabel: 'Architecture Guide',
    artwork: 'security-scale',
    introduction:
      'Security and scalability are difficult to bolt onto an application as an afterthought. Building dependable software means weaving sound access control, input validation, and clean performance patterns into the codebase from the first pull request.',
    sections: [
      {
        heading: 'Security Fundamentals at Every Boundary',
        paragraphs: [
          'Every API endpoint, form submission, and file upload is a trust boundary. Enforcing strict server-side input validation, parameterized database queries, least-privilege role permissions, and secure session handling prevents common vulnerabilities before they reach production.',
        ],
      },
      {
        heading: 'Scalability Through Simplicity and Clean Data Modeling',
        paragraphs: [
          'Scalability begins with well-indexed relational queries, bounded pagination, and stateless application services rather than premature distributed complexity. Keeping hot paths lean and adding structured logging ensures bottlenecks are easy to diagnose as traffic grows.',
        ],
        bullets: [
          'Validate all client inputs on the server regardless of frontend form checks',
          'Enforce role-based authorization on every protected API route and query',
          'Index query-critical database columns and monitor slow requests early',
        ],
      },
    ],
    keyTakeaways: [
      'Treat every API and form endpoint as a strict server-validated trust boundary.',
      'Clean indexing, pagination, and stateless APIs cover most early-to-mid scaling needs.',
      'Observability and structured error logging make growing systems far easier to operate.',
    ],
  },
]

export const ALL_RESOURCE_ARTICLES: ResourceArticle[] = [
  FEATURED_ARTICLE,
  ...RESOURCE_LIBRARY_ARTICLES,
]

export function getArticleBySlug(slug: string): ResourceArticle | undefined {
  return ALL_RESOURCE_ARTICLES.find((article) => article.slug === slug)
}

export function getRelatedArticles(
  currentSlug: string,
  category: ResourceArticle['category'],
  limit = 3,
): ResourceArticle[] {
  const others = ALL_RESOURCE_ARTICLES.filter((a) => a.slug !== currentSlug)
  const sameCategory = others.filter((a) => a.category === category)
  const differentCategory = others.filter((a) => a.category !== category)
  return [...sameCategory, ...differentCategory].slice(0, limit)
}
