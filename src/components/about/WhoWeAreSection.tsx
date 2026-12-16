import { Code2, Compass, Layers, Sparkles } from 'lucide-react'
import { WHO_WE_ARE_ITEMS } from '../../data/about'
import type { WhoWeAreFocusItem } from '../../types/about'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

function renderFocusIcon(icon: WhoWeAreFocusItem['icon']) {
  const cls = 'h-5 w-5 text-brand-deep-teal'
  switch (icon) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />
  }
}

/**
 * Clean white editorial section introducing RAADAIL's four core focus areas.
 */
export function WhoWeAreSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Who We Are"
            title="An IT services and business solutions partner focused on practical impact"
            description="RAADAIL brings together custom software, web and mobile delivery, cloud & automation, UI/UX design, and IT consulting to help businesses modernize operations and grow."
          />
        </AnimatedReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHO_WE_ARE_ITEMS.map((item, index) => (
            <AnimatedReveal key={item.id} delay={index * 0.06}>
              <Card interactive className="flex h-full flex-col justify-between p-6">
                <div className="space-y-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mint/75">
                    {renderFocusIcon(item.icon)}
                  </span>
                  <h2 className="text-lg font-bold text-brand-deep-teal">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </Card>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
