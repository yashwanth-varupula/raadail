import { ClipboardCheck, FileText, MessagesSquare } from 'lucide-react'
import { WHAT_HAPPENS_NEXT_STEPS } from '../../data/contact'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const STEP_ICONS = [ClipboardCheck, MessagesSquare, FileText] as const

/**
 * Rich Deep-Teal to Lagoon gradient three-step explanation of enquiry follow-up.
 */
export function WhatHappensNextSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#02353C] via-[#044750] to-[#0B6E4F] py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(63,208,201,0.22),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(68,147,66,0.22),transparent_45%)]"
      />

      <Container className="relative space-y-12">
        <AnimatedReveal>
          <SectionHeader
            eyebrow="What Happens Next?"
            tone="dark"
            title="A straightforward, three-step enquiry process"
            description="No automated runaround or high-pressure sales calls—just structured technical discovery with our team."
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {WHAT_HAPPENS_NEXT_STEPS.map((item, index) => {
            const Icon = STEP_ICONS[index] ?? ClipboardCheck
            return (
              <AnimatedReveal key={item.step} delay={index * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#186A75] bg-[#034049]/90 p-6 shadow-[0_12px_28px_-10px_rgba(1,22,26,0.5)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#3FD0C9] sm:p-7">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#3FD0C9] to-[#2EAF7D] text-[#02353C] shadow-xs">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[#3FD0C9]/45 bg-[#02353C]/70 px-2.5 py-0.5 font-display text-xs font-bold text-[#3FD0C9]">
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#D5F3ED]/90">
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
