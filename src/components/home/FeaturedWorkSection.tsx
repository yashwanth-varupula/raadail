import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CONCEPT_PROJECTS } from '../../data/work'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { ConceptPreviewArtwork } from '../work/ConceptPreviewArtwork'

const CARD_STRIPES = [
  'from-[#02353C] to-[#3FD0C9]',
  'from-[#0B6E4F] to-[#2EAF7D]',
  'from-[#449342] to-[#3FD0C9]',
] as const

/**
 * Luminous Mint-washed showcase highlighting three transparent Concept Demonstration architectures.
 */
export function FeaturedWorkSection() {
  const featured = CONCEPT_PROJECTS.slice(0, 3)

  return (
    <section
      id="featured-work"
      className="scroll-mt-20 border-y border-[#CBEBE4] bg-gradient-to-b from-[#E5F9F4] via-[#F1FBF9] to-white py-14 sm:py-18 lg:py-20"
    >
      <Container className="space-y-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <AnimatedReveal>
            <SectionHeader
              eyebrow="Concept Demonstrations"
              title="Turning ideas into structured digital demonstrations"
              description="Explore honest reference blueprints showing how RAADAIL approaches enterprise portals, field mobility, and AI workflow automation—labeled strictly as concept builds."
            />
          </AnimatedReveal>
          <AnimatedReveal delay={0.05} className="shrink-0">
            <Link
              to="/our-work"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#CBEBE4] bg-white px-4 py-2 text-sm font-semibold text-[#02353C] shadow-2xs transition-colors hover:border-[#2EAF7D] hover:bg-[#02353C] hover:text-white"
            >
              View all concept demonstrations
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </AnimatedReveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((project, index) => (
            <AnimatedReveal key={project.id} delay={index * 0.06} className="h-full">
              <Card
                interactive
                className="group flex h-full flex-col justify-between overflow-hidden bg-white p-0"
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-r ${CARD_STRIPES[index % CARD_STRIPES.length]}`}
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl border border-[#DCE5E2]">
                      <ConceptPreviewArtwork
                        variant={project.previewVariant}
                        title={project.title}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="turquoise">{project.category}</Badge>
                      <span className="text-[11px] font-semibold tracking-wide text-[#0B6E4F] uppercase">
                        {project.label}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold leading-snug text-[#02353C]">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EEEC] pt-4">
                    <Button to="/our-work" variant="primary" size="sm">
                      Inspect Blueprint
                    </Button>
                    <Link
                      to="/contact"
                      className="text-xs font-semibold text-[#0B6E4F] hover:text-[#02353C] hover:underline"
                    >
                      Discuss similar build
                    </Link>
                  </div>
                </div>
              </Card>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
