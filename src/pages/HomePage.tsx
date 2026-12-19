import { BusinessCapabilitiesSection } from '../components/home/BusinessCapabilitiesSection'
import { ContactCtaSection } from '../components/home/ContactCtaSection'
import { FeaturedWorkSection } from '../components/home/FeaturedWorkSection'
import { HeroSection } from '../components/home/HeroSection'
import { IndustriesSection } from '../components/home/IndustriesSection'
import { QuickLinksStrip } from '../components/home/QuickLinksStrip'
import { ResourcesSection } from '../components/home/ResourcesSection'
import { ServicesSection } from '../components/home/ServicesSection'
import { SolutionExplorerSection } from '../components/home/SolutionExplorerSection'
import { WhyPartnerSection } from '../components/home/WhyPartnerSection'
import { PageShell } from '../components/layout/PageShell'
import { COMPANY_INFO } from '../data/site'
import { usePageMetadata } from '../hooks/usePageMetadata'

const HOME_ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY_INFO.fullName,
  slogan: COMPANY_INFO.officialTagline,
  email: COMPANY_INFO.email,
} as const

export function HomePage() {
  usePageMetadata(
    'RAADAIL — IT Services & Business Solutions | Transforming Ideas Into Impact.',
    'RAADAIL delivers custom software, web and mobile development, cloud computing, DevOps & automation, UI/UX design, e-commerce, and IT consulting.',
    {
      ogType: 'website',
      structuredData: HOME_ORGANIZATION_SCHEMA,
    },
  )

  return (
    <PageShell>
      <HeroSection />
      <QuickLinksStrip />
      <ServicesSection />
      <SolutionExplorerSection />
      <BusinessCapabilitiesSection />
      <IndustriesSection />
      <FeaturedWorkSection />
      <WhyPartnerSection />
      <ResourcesSection />
      <ContactCtaSection />
    </PageShell>
  )
}
