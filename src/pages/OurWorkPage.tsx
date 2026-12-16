import { PageShell } from '../components/layout/PageShell'
import { CtaBand } from '../components/sections/CtaBand'
import { WorkCapabilitiesSection } from '../components/work/WorkCapabilitiesSection'
import { WorkHero } from '../components/work/WorkHero'
import { WorkProcessSection } from '../components/work/WorkProcessSection'
import { WorkShowcaseSection } from '../components/work/WorkShowcaseSection'
import { usePageMetadata } from '../hooks/usePageMetadata'

/**
 * Dedicated Our Work page presenting RAADAIL's concept demonstrations, capabilities, and process.
 */
export function OurWorkPage() {
  usePageMetadata(
    'Our Work | RAADAIL – IT Services & Business Solutions',
    'Review RAADAIL’s concept demonstrations, business solution blueprints, and six-stage delivery workflow across web, mobile, automation, and enterprise software.',
  )
  return (
    <PageShell>
      <WorkHero />
      <WorkShowcaseSection />
      <WorkCapabilitiesSection />
      <WorkProcessSection />
      <CtaBand
        headline="Have an Idea Worth Building?"
        description="Transforming Ideas Into Impact—share your business challenge or solution concept with our Visakhapatnam team."
        ctaLabel="Start a Conversation"
      />
    </PageShell>
  )
}
