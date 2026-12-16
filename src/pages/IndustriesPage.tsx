import { IndustriesHero } from '../components/industries/IndustriesHero'
import { IndustryDetailBlock } from '../components/industries/IndustryDetailBlock'
import { IndustryExplorerGrid } from '../components/industries/IndustryExplorerGrid'
import { TechnologyCapabilitiesSection } from '../components/industries/TechnologyCapabilitiesSection'
import { PageShell } from '../components/layout/PageShell'
import { CtaBand } from '../components/sections/CtaBand'
import { INDUSTRIES_CATALOG } from '../data/industries'
import { usePageMetadata } from '../hooks/usePageMetadata'

/**
 * Dedicated Industries page covering RAADAIL's nine focus sectors and technical capabilities.
 */
export function IndustriesPage() {
  usePageMetadata(
    'Industries | RAADAIL – IT Services & Business Solutions',
    'Digital platforms, workflow automation, cloud systems, and business software tailored to banking, healthcare, education, retail, manufacturing, real estate, logistics, travel, and technology.',
  )
  return (
    <PageShell>
      <IndustriesHero />
      <IndustryExplorerGrid />
      {INDUSTRIES_CATALOG.map((industry, index) => (
        <IndustryDetailBlock
          key={industry.id}
          industry={industry}
          positionIndex={index}
        />
      ))}
      <TechnologyCapabilitiesSection />
      <CtaBand
        headline="Let's Build Solutions for Your Industry"
        description="Share your operational workflows and technical objectives with our Visakhapatnam team. We will scope a practical digital solution tailored to your sector."
        ctaLabel="Discuss Your Project"
      />
    </PageShell>
  )
}
