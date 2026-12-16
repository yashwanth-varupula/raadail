import { OUR_STORY_CONTENT } from '../../data/about'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Container } from '../ui/Container'

/**
 * Founding-purpose storytelling section with honest stage-appropriate messaging.
 */
export function OurStorySection() {
  return (
    <section className="border-y border-border-subtle bg-gradient-to-b from-[#F4FBF9] to-white py-16 sm:py-20">
      <Container>
        <AnimatedReveal className="mx-auto max-w-4xl space-y-6 rounded-3xl border border-brand-turquoise/35 bg-white p-8 shadow-[var(--shadow-card)] sm:p-11">
          <Badge tone="mint">{OUR_STORY_CONTENT.eyebrow}</Badge>

          <h2 className="text-3xl font-extrabold tracking-tight text-brand-deep-teal sm:text-4xl">
            {OUR_STORY_CONTENT.title}
          </h2>

          <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {OUR_STORY_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p className="border-t border-border-subtle pt-4 text-xs font-medium text-slate-500">
            {OUR_STORY_CONTENT.note}
          </p>
        </AnimatedReveal>
      </Container>
    </section>
  )
}
