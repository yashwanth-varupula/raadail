import { Code2, Compass, Layers, Sparkles } from 'lucide-react'
import { WHO_WE_ARE_ITEMS } from '../../data/about'
import type { WhoWeAreFocusItem } from '../../types/about'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const FOCUS_GRADIENTS = [
  'from-[#02353C] to-[#065A63]',
  'from-[#0B6E4F] to-[#2EAF7D]',
  'from-[#065A63] to-[#3FD0C9]',
  'from-[#449342] to-[#2EAF7D]',
] as const

function renderFocusIcon(icon: WhoWeAreFocusItem['icon']) {
  const cls = 'h-5 w-5 text-white'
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
 * Clean colour-coded editorial section introducing RAADAIL's four core focus areas.
 */
export function WhoWeAreSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="Who We Are"
            title="An IT services and business solutions partner focused on practical impact"
            description="RAADAIL brings together custom software, web and mobile delivery, cloud & automation, UI/UX design, and IT consulting to help businesses modernize operations and grow."
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHO_WE_ARE_ITEMS.map((item, index) => {
            const grad = FOCUS_GRADIENTS[index % FOCUS_GRADIENTS.length]
            return (
              <AnimatedReveal key={item.id} delay={index * 0.06} className="h-full">
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#CBEBE4] bg-gradient-to-br from-[#F4FBF9] to-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${grad}`}
                  />
                  <div className="flex-1 space-y-4 p-6">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br shadow-xs ${grad}`}
                    >
                      {renderFocusIcon(item.icon)}
                    </span>
                    <h2 className="text-lg font-bold text-[#02353C]">
                      {item.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
