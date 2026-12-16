import { ClipboardCheck, FileText, MessagesSquare } from 'lucide-react'
import { WHAT_HAPPENS_NEXT_STEPS } from '../../data/contact'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const STEP_ICONS = [ClipboardCheck, MessagesSquare, FileText] as const

/**
 * Three-step explanation of what happens after reaching out to RAADAIL.
 */
export function WhatHappensNextSection() {
  return (
    <section className="relative overflow-hidden bg-brand-deep-teal py-16 text-[#F5F8F6] sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(8,223,156,0.16),transparent_48%)]"
      />

      <Container className="relative space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="What Happens Next?"
            tone="dark"
            title="A straightforward, three-step enquiry process"
            description="No automated runaround or high-pressure sales calls—just structured technical discovery from our Visakhapatnam team."
          />
        </AnimatedReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {WHAT_HAPPENS_NEXT_STEPS.map((item, index) => {
            const Icon = STEP_ICONS[index] ?? ClipboardCheck
            return (
              <AnimatedReveal key={item.step} delay={index * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border-teal bg-surface-teal-elevated p-6 sm:p-7">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-turquoise/15 text-brand-turquoise ring-1 ring-brand-turquoise/30">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-border-teal bg-brand-deep-teal px-2.5 py-0.5 font-display text-xs font-bold text-brand-mint">
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#F5F8F6]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A7B5AE]">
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
