import { PageShell } from '../components/layout/PageShell'
import { CtaBand } from '../components/sections/CtaBand'
import { DevelopmentApproachSection } from '../components/services/DevelopmentApproachSection'
import { ServiceDetailBlock } from '../components/services/ServiceDetailBlock'
import { ServicesDirectoryBar } from '../components/services/ServicesDirectoryBar'
import { ServicesHero } from '../components/services/ServicesHero'
import { WhyRaadailSection } from '../components/services/WhyRaadailSection'
import { SERVICES_CATALOG } from '../data/services'
import { usePageMetadata } from '../hooks/usePageMetadata'

/**
 * Dedicated Services page detailing RAADAIL's nine approved services across three business categories.
 */
export function ServicesPage() {
  usePageMetadata(
    'Services | RAADAIL – IT Services & Business Solutions',
    'Explore business-aligned IT services from RAADAIL in Visakhapatnam, India: software, web, mobile, e-commerce, cloud computing, DevOps & automation, AI automation, IT consulting, and UI/UX design.',
  )
  return (
    <PageShell>
      <ServicesHero />
      <ServicesDirectoryBar />
      {SERVICES_CATALOG.map((service, index) => (
        <ServiceDetailBlock
          key={service.id}
          service={service}
          positionIndex={index}
        />
      ))}
      <DevelopmentApproachSection />
      <WhyRaadailSection />
      <CtaBand
        headline="Have an Idea? Let's Build It Together."
        description="Tell us what you want to launch, automate, or modernize. Our Visakhapatnam team will review your requirements and map out a practical path forward."
        ctaLabel="Start a Project"
      />
    </PageShell>
  )
}
