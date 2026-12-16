import { ContactCtaSection } from '../components/home/ContactCtaSection'
import { HeroSection } from '../components/home/HeroSection'
import { IndustriesSection } from '../components/home/IndustriesSection'
import { ResourcesSection } from '../components/home/ResourcesSection'
import { ServicesSection } from '../components/home/ServicesSection'
import { SolutionExplorerSection } from '../components/home/SolutionExplorerSection'
import { WhyPartnerSection } from '../components/home/WhyPartnerSection'
import { PageShell } from '../components/layout/PageShell'
import { StickySectionNav } from '../components/ui/StickySectionNav'
import { HOME_SECTION_NAV } from '../data/home'
import { COMPANY_INFO } from '../data/site'
import { usePageMetadata } from '../hooks/usePageMetadata'

const HOME_ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY_INFO.fullName,
  slogan: COMPANY_INFO.officialTagline,
  email: COMPANY_INFO.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Visakhapatnam',
    addressRegion: 'Andhra Pradesh',
    addressCountry: 'IN',
  },
} as const

export function HomePage() {
  usePageMetadata(
    'RAADAIL — IT Services & Business Solutions | Transforming Ideas Into Impact.',
    'RAADAIL delivers custom software, web and mobile development, cloud computing, DevOps & automation, UI/UX design, e-commerce, and IT consulting from Visakhapatnam, Andhra Pradesh, India.',
    {
      ogType: 'website',
      structuredData: HOME_ORGANIZATION_SCHEMA,
    },
  )

  return (
    <PageShell stickyNavbar={false} navbarTheme="dark">
      <HeroSection />
      <StickySectionNav
        items={HOME_SECTION_NAV}
        cta={{ label: 'Start a Project', to: '/contact' }}
      />
      <SolutionExplorerSection />
      <ServicesSection />
      <WhyPartnerSection />
      <IndustriesSection />
      <ResourcesSection />
      <ContactCtaSection />
    </PageShell>
  )
}
