import { AboutApproachSection } from '../components/about/AboutApproachSection'
import { AboutHero } from '../components/about/AboutHero'
import { CoreValuesSection } from '../components/about/CoreValuesSection'
import { LocationSection } from '../components/about/LocationSection'
import { MissionVisionSection } from '../components/about/MissionVisionSection'
import { OurStorySection } from '../components/about/OurStorySection'
import { TechPhilosophySection } from '../components/about/TechPhilosophySection'
import { WhoWeAreSection } from '../components/about/WhoWeAreSection'
import { PageShell } from '../components/layout/PageShell'
import { CtaBand } from '../components/sections/CtaBand'
import { usePageMetadata } from '../hooks/usePageMetadata'

/**
 * Dedicated About Us page presenting RAADAIL's founding purpose, mission, vision, values, and approach.
 */
export function AboutPage() {
  usePageMetadata(
    'About Us | RAADAIL – IT Services & Business Solutions',
    'Learn about RAADAIL – IT Services & Business Solutions in Visakhapatnam, Andhra Pradesh, India—our mission, vision, technology philosophy, and transparent delivery approach.',
  )
  return (
    <PageShell>
      <AboutHero />
      <WhoWeAreSection />
      <OurStorySection />
      <MissionVisionSection />
      <CoreValuesSection />
      <AboutApproachSection />
      <TechPhilosophySection />
      <LocationSection />
      <CtaBand
        headline="Let's Build Something Meaningful Together."
        description="Whether you are launching a digital product, migrating to the cloud, or streamlining operations, our Visakhapatnam team is ready to partner with you."
        ctaLabel="Contact Our Team"
      />
    </PageShell>
  )
}
