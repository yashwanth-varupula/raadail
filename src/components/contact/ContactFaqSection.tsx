import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { CONTACT_FAQS } from '../../data/contact'
import { AnimatedReveal } from '../ui/AnimatedReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

/**
 * Accessible FAQ accordion covering enquiries, services, and engagement process.
 */
export function ContactFaqSection() {
  const [openId, setOpenId] = useState<string | null>(CONTACT_FAQS[0].id)

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="max-w-4xl space-y-10">
        <AnimatedReveal>
          <SectionHeader
            align="center"
            eyebrow="Frequently Asked Questions"
            title="Common questions before starting a project"
            description="Helpful answers on scoping, communication, services, and how we begin new engagements."
          />
        </AnimatedReveal>

        <div className="space-y-3">
          {CONTACT_FAQS.map((faq) => {
            const isOpen = openId === faq.id
            const panelId = `${faq.id}-panel`
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-subtle transition-colors hover:border-brand-turquoise/60"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-bold text-brand-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise sm:text-lg"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-emerald transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-border-subtle bg-white px-6 py-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
