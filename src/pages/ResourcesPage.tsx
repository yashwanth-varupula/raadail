import { PageShell } from '../components/layout/PageShell'
import { FeaturedArticleCard } from '../components/resources/FeaturedArticleCard'
import { NewsletterSection } from '../components/resources/NewsletterSection'
import { ResourceLibrarySection } from '../components/resources/ResourceLibrarySection'
import { ResourcesHero } from '../components/resources/ResourcesHero'
import { CtaBand } from '../components/sections/CtaBand'
import { usePageMetadata } from '../hooks/usePageMetadata'

/**
 * Dedicated Resources page featuring RAADAIL's technical guides, category filters, and newsletter preview.
 */
export function ResourcesPage() {
  usePageMetadata(
    'Resources & Business Technology Guides | RAADAIL – IT Services & Business Solutions',
    'Explore practical perspectives, development guides, and business technology insights from RAADAIL to help organizations make smarter digital decisions.',
  )

  return (
    <PageShell>
      <ResourcesHero />
      <FeaturedArticleCard />
      <ResourceLibrarySection />
      <NewsletterSection />
      <CtaBand
        headline="Have a Technology Challenge?"
        description="Let's explore how the right technology can help move your business forward."
        ctaLabel="Talk to Our Team"
      />
    </PageShell>
  )
}
