import { PageShell } from '../components/layout/PageShell'
import { CtaBand } from '../components/sections/CtaBand'
import { SolutionDeliverySection } from '../components/solutions/SolutionDeliverySection'
import { SolutionDetailBlock } from '../components/solutions/SolutionDetailBlock'
import { SolutionsExplorerGrid } from '../components/solutions/SolutionsExplorerGrid'
import { SolutionsHero } from '../components/solutions/SolutionsHero'
import { TechnologyFoundationSection } from '../components/solutions/TechnologyFoundationSection'
import { SOLUTIONS_CATALOG } from '../data/solutions'
import { usePageMetadata } from '../hooks/usePageMetadata'

/**
 * Dedicated Solutions page presenting RAADAIL's eight Business & Enterprise Solutions, delivery process, and technology foundation.
 */
export function SolutionsPage() {
  usePageMetadata(
    'Business & Enterprise Solutions | RAADAIL – IT Services & Business Solutions',
    'Discover practical RAADAIL business and enterprise solutions covering operational platforms, process automation, AI workflows, cloud modernization, portals, integrations, and digital transformation.',
  )
  return (
    <PageShell>
      <SolutionsHero />
      <SolutionsExplorerGrid />
      {SOLUTIONS_CATALOG.map((solution, index) => (
        <SolutionDetailBlock
          key={solution.id}
          solution={solution}
          positionIndex={index}
        />
      ))}
      <SolutionDeliverySection />
      <TechnologyFoundationSection />
      <CtaBand
        headline="Let's Find the Right Solution for Your Business."
        description="Discuss your operational challenges, workflow bottlenecks, or growth goals with our Visakhapatnam team. We will help map out a clear, practical technology solution."
        ctaLabel="Talk to Our Team"
      />
    </PageShell>
  )
}
