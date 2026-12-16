import type {
  AboutApproachStep,
  CoreValueItem,
  PhilosophyPrinciple,
  WhoWeAreFocusItem,
} from '../types/about'

export const ABOUT_HERO_CONTENT = {
  eyebrow: 'About RAADAIL • Visakhapatnam, Andhra Pradesh, India',
  headline: 'Technology With Purpose. Innovation With Direction.',
  description:
    'RAADAIL – IT Services & Business Solutions is a newly established technology company based in Visakhapatnam, focused on helping businesses grow through software development, cloud computing, automation, design, and IT consulting.',
  primaryCta: { label: 'Contact Our Team', to: '/contact' },
  secondaryCta: { label: 'Explore Services', to: '/services' },
} as const

export const WHO_WE_ARE_ITEMS: WhoWeAreFocusItem[] = [
  {
    id: 'software-development',
    title: 'Software, Web & Mobile',
    description:
      'Custom business software, corporate web platforms, customer portals, and iOS/Android mobile apps tailored around operational workflows.',
    icon: 'code',
  },
  {
    id: 'digital-products',
    title: 'Digital Commerce & Design',
    description:
      'Intuitive UI/UX design systems and conversion-ready e-commerce solutions crafted for clear customer adoption and everyday usability.',
    icon: 'layers',
  },
  {
    id: 'automation',
    title: 'Cloud, DevOps & AI Automation',
    description:
      'Reliable cloud foundations, automated release pipelines, and practical AI workflows that reduce manual work and improve uptime.',
    icon: 'sparkles',
  },
  {
    id: 'technology-solutions',
    title: 'IT Consulting & Business Solutions',
    description:
      'Strategic technology planning, system integrations, and digital transformation roadmaps aligned with long-term commercial growth.',
    icon: 'compass',
  },
]

export const OUR_STORY_CONTENT = {
  eyebrow: 'Our Story • Founding Purpose',
  title: 'Built to connect practical technology with real business outcomes',
  paragraphs: [
    'RAADAIL – IT Services & Business Solutions was established in Visakhapatnam around a straightforward observation: many growing organizations struggle not from a lack of ambition, but from disconnected tools, manual processes, and software that fails to fit how their teams actually work.',
    'As a newly starting IT services and business solutions company, we do not claim decades of legacy history. Instead, we bring fresh focus, modern technology practices, and direct accountability to every business engagement we undertake.',
    'Our founding purpose is to earn lasting trust through transparent communication, practical IT consulting, and digital solutions designed to create measurable business impact over time.',
  ],
  note: 'Honest company profile reflecting RAADAIL’s current stage and founding direction in Visakhapatnam.',
} as const

export const MISSION_VISION_CONTENT = {
  mission: {
    eyebrow: 'Our Mission',
    statement:
      'To help businesses solve meaningful challenges through thoughtful technology, reliable software, and practical business solutions.',
  },
  vision: {
    eyebrow: 'Our Vision',
    statement:
      'To become a trusted IT services and business technology partner for organizations building their future through digital innovation.',
  },
} as const

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'innovation',
    title: 'Innovation',
    description:
      'Applying modern software, cloud, and automation approaches that deliver measurable operational value—never complexity for its own sake.',
    icon: 'lightbulb',
  },
  {
    id: 'integrity',
    title: 'Integrity',
    description:
      'Honest technical assessments, transparent timelines, and straightforward communication at every stage of an engagement.',
    icon: 'shield',
  },
  {
    id: 'quality',
    title: 'Quality',
    description:
      'Disciplined verification, responsive usability, security hygiene, and clear documentation before any solution goes live.',
    icon: 'award',
  },
  {
    id: 'collaboration',
    title: 'Collaboration',
    description:
      'Working closely alongside business leaders, operations managers, and product owners as an accountable partner.',
    icon: 'users',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    description:
      'Staying disciplined and curious as cloud platforms, digital commerce, and business AI capabilities evolve.',
    icon: 'bookOpen',
  },
  {
    id: 'customer-focus',
    title: 'Customer Focus',
    description:
      'Designing every portal, workflow, and IT solution around the real customers and employees who depend on it daily.',
    icon: 'heartHandshake',
  },
]

export const ABOUT_APPROACH_STEPS: AboutApproachStep[] = [
  {
    step: '01',
    title: 'Understand',
    description:
      'Listen carefully to your business goals, operational bottlenecks, and customer expectations before proposing solutions.',
  },
  {
    step: '02',
    title: 'Plan',
    description:
      'Define clear scope boundaries, system integrations, cloud foundations, and realistic milestone deliverables.',
  },
  {
    step: '03',
    title: 'Design',
    description:
      'Create accessible user experiences, workflows, and interactive prototypes validated with stakeholders before building.',
  },
  {
    step: '04',
    title: 'Develop',
    description:
      'Deliver web, mobile, software, cloud, and automation capabilities through structured, reviewable increments.',
  },
  {
    step: '05',
    title: 'Test',
    description:
      'Validate functional logic, mobile responsiveness, edge cases, and security hygiene prior to production release.',
  },
  {
    step: '06',
    title: 'Deliver',
    description:
      'Deploy cleanly to reliable cloud infrastructure with clear handover documentation and ongoing support readiness.',
  },
]

export const TECH_PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    id: 'modern',
    title: 'Modern & Reliable',
    summary:
      'We adopt proven, actively maintained web, mobile, cloud, and automation technologies that protect long-term reliability and team productivity.',
  },
  {
    id: 'maintainable',
    title: 'Maintainable',
    summary:
      'Clean architecture, modular systems, and clear documentation ensure your business can evolve capabilities smoothly over time.',
  },
  {
    id: 'scalable',
    title: 'Scalable',
    summary:
      'Well-structured integrations, cloud foundations, and data models allow platforms to grow with customers and departments without early rework.',
  },
  {
    id: 'appropriate',
    title: 'Business-Appropriate',
    summary:
      'We match technology complexity directly to the business need—choosing practical, cost-conscious solutions over unnecessary overhead.',
  },
]
