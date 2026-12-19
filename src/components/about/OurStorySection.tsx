import { OUR_STORY_CONTENT } from '../../data/about'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Container } from '../ui/Container'

/**
 * Luminous Mint-washed storytelling band with honest stage-appropriate company narrative.
 */
export function OurStorySection() {
  return (
    <section className="border-y border-[#CBEBE4] bg-gradient-to-br from-[#E2F8F2] via-[#F2FBF9] to-white py-16 sm:py-20">
      <Container>
        <AnimatedReveal className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#BCEBE1] bg-white shadow-[0_14px_38px_-14px_rgba(2,53,60,0.12)]">
          <div
            aria-hidden="true"
            className="h-2 w-full bg-gradient-to-r from-[#02353C] via-[#2EAF7D] to-[#3FD0C9]"
          />
          <div className="space-y-6 p-5 sm:p-8 lg:p-11">
            <Badge tone="turquoise">{OUR_STORY_CONTENT.eyebrow}</Badge>

            <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-[#02353C] sm:text-3xl lg:text-4xl">
              {OUR_STORY_CONTENT.title}
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {OUR_STORY_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="border-t border-[#E5F2EE] pt-4 text-xs font-medium text-[#0B6E4F]">
              {OUR_STORY_CONTENT.note}
            </p>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  )
}
