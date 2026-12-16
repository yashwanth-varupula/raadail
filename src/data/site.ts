import type {
  FooterColumn,
  PrimaryNavItem,
  SocialLinkItem,
} from '../types/navigation'

export const BRAND_COLORS = {
  deepTeal: '#050B09',
  deepGreen: '#0B2119',
  mint: '#C1F6ED',
  green: '#08DF9C',
  emerald: '#0B6E4F',
  turquoise: '#08DF9C',
  lightSurface: '#F5F8F6',
  mutedText: '#A7B5AE',
  darkBorder: '#17382B',
} as const

export const COMPANY_INFO = {
  name: 'RAADAIL',
  fullName: 'RAADAIL – IT Services & Business Solutions',
  officialTagline: 'Transforming Ideas Into Impact.',
  tagline:
    'Delivering software, web and mobile development, cloud computing, DevOps & automation, UI/UX design, e-commerce, and IT consulting from Visakhapatnam.',
  locationShort: 'Visakhapatnam, Andhra Pradesh',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  email: 'contact@raadail.com',
} as const

export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  { label: 'Home', path: '/' },
  {
    label: 'Services',
    path: '/services',
    children: [
      {
        category: 'Development',
        label: 'Software Development',
        path: '/services#custom-software',
        description: 'Custom enterprise systems & business applications.',
      },
      {
        category: 'Development',
        label: 'Web Development',
        path: '/services#web-development',
        description: 'Business websites, web portals & applications.',
      },
      {
        category: 'Development',
        label: 'Mobile App Development',
        path: '/services#mobile-development',
        description: 'Customer and workforce iOS & Android apps.',
      },
      {
        category: 'Development',
        label: 'E-commerce Solutions',
        path: '/services#ecommerce',
        description: 'Digital storefronts & B2B ordering platforms.',
      },
      {
        category: 'Cloud & Automation',
        label: 'Cloud Computing',
        path: '/services#cloud-computing',
        description: 'Cloud migration, architecture & scalable environments.',
      },
      {
        category: 'Cloud & Automation',
        label: 'DevOps & Automation',
        path: '/services#devops-automation',
        description: 'Automated release pipelines & delivery reliability.',
      },
      {
        category: 'Cloud & Automation',
        label: 'AI & Business Automation',
        path: '/services#ai-automation',
        description: 'Workflow automation & grounded AI assistants.',
      },
      {
        category: 'Consulting & Design',
        label: 'IT Consulting',
        path: '/services#it-consulting',
        description: 'Technology strategy, audits & digital roadmaps.',
      },
      {
        category: 'Consulting & Design',
        label: 'UI/UX Design',
        path: '/services#ui-ux-design',
        description: 'Intuitive user experiences & design systems.',
      },
    ],
  },
  {
    label: 'Industries',
    path: '/industries',
    children: [
      { label: 'Banking & Finance', path: '/industries#finance' },
      { label: 'Healthcare & Life Sciences', path: '/industries#healthcare' },
      { label: 'Education', path: '/industries#education' },
      { label: 'Retail & E-commerce', path: '/industries#retail' },
      { label: 'Manufacturing', path: '/industries#manufacturing' },
      { label: 'Real Estate & Construction', path: '/industries#real-estate' },
      { label: 'Logistics & Transportation', path: '/industries#logistics-transportation' },
      { label: 'Travel & Hospitality', path: '/industries#travel-hospitality' },
      { label: 'Startups & Technology', path: '/industries#startups-technology' },
    ],
  },
  {
    label: 'Solutions',
    path: '/solutions',
    children: [
      {
        category: 'Business Operations',
        label: 'Enterprise Business Software',
        path: '/solutions#enterprise-software',
        description: 'Unified internal platforms and operational control.',
      },
      {
        category: 'Business Operations',
        label: 'Business Process Automation',
        path: '/solutions#process-automation',
        description: 'Eliminate repetitive manual handoffs & bottlenecks.',
      },
      {
        category: 'Business Operations',
        label: 'AI-Powered Business Solutions',
        path: '/solutions#ai-solutions',
        description: 'Grounded document processing & knowledge assistants.',
      },
      {
        category: 'Platforms & Integration',
        label: 'Customer & Employee Portals',
        path: '/solutions#portals',
        description: '24/7 self-service experiences across web & mobile.',
      },
      {
        category: 'Platforms & Integration',
        label: 'API & System Integration',
        path: '/solutions#api-integration',
        description: 'Connect billing, CRM, ERP & operational systems.',
      },
      {
        category: 'Modernization & Growth',
        label: 'Cloud Modernization',
        path: '/solutions#cloud-modernization',
        description: 'Move from brittle setups to resilient cloud operations.',
      },
      {
        category: 'Modernization & Growth',
        label: 'Digital Transformation',
        path: '/solutions#transform-business',
        description: 'Phased business modernization aligned to ROI.',
      },
      {
        category: 'Modernization & Growth',
        label: 'SaaS Product Development',
        path: '/solutions#build-product',
        description: 'Launch scalable digital products from MVP onward.',
      },
    ],
  },
  { label: 'Our Work', path: '/our-work' },
  { label: 'About', path: '/about' },
  {
    label: 'Resources',
    path: '/resources',
    children: [
      {
        label: 'How Digital Transformation Helps Businesses Grow',
        path: '/resources/how-digital-transformation-helps-businesses-grow',
        description: 'Featured guide on removing daily operational friction.',
      },
      {
        label: 'Practical Uses of AI in Business Operations',
        path: '/resources/practical-uses-of-ai-in-business-operations',
        description: 'Grounded document triage & internal knowledge search.',
      },
      {
        label: 'Automating Repetitive Business Processes',
        path: '/resources/automating-repetitive-business-processes',
        description: 'Connecting business tools with reliable automation.',
      },
      {
        label: 'Understanding Cloud Computing for Businesses',
        path: '/resources/understanding-cloud-computing-for-growing-businesses',
        description: 'Right-sized cloud environments, backups & reliability.',
      },
    ],
  },
  { label: 'Contact Us', path: '/contact' },
]

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Navigation',
    links: [
      { label: 'Home', path: '/' },
      { label: 'Business Solutions', path: '/solutions' },
      { label: 'Our Work', path: '/our-work' },
      { label: 'About', path: '/about' },
      { label: 'Resources', path: '/resources' },
      { label: 'Contact Us', path: '/contact' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Software Development', path: '/services#custom-software' },
      { label: 'Web Development', path: '/services#web-development' },
      { label: 'Mobile App Development', path: '/services#mobile-development' },
      { label: 'Cloud Computing', path: '/services#cloud-computing' },
      { label: 'DevOps & Automation', path: '/services#devops-automation' },
      { label: 'AI & Business Automation', path: '/services#ai-automation' },
      { label: 'IT Consulting', path: '/services#it-consulting' },
      { label: 'UI/UX Design', path: '/services#ui-ux-design' },
      { label: 'E-commerce Solutions', path: '/services#ecommerce' },
    ],
  },
  {
    heading: 'Industries',
    links: [
      { label: 'Banking & Finance', path: '/industries#finance' },
      { label: 'Healthcare & Life Sciences', path: '/industries#healthcare' },
      { label: 'Education', path: '/industries#education' },
      { label: 'Retail & E-commerce', path: '/industries#retail' },
      { label: 'Manufacturing', path: '/industries#manufacturing' },
      { label: 'Real Estate & Construction', path: '/industries#real-estate' },
      { label: 'Logistics & Transportation', path: '/industries#logistics-transportation' },
      { label: 'Travel & Hospitality', path: '/industries#travel-hospitality' },
      { label: 'Startups & Technology', path: '/industries#startups-technology' },
    ],
  },
]

// Add official RAADAIL social URLs once verified accounts are live.
export const SOCIAL_LINKS: SocialLinkItem[] = []
