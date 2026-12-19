import { Cloud, Code2, Compass, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'

const QUICK_ACTIONS = [
  {
    label: 'Explore IT Services',
    to: '/services',
    icon: Code2,
    iconBg: 'from-[#02353C] to-[#065A63]',
    ringHover: 'group-hover:border-[#02353C]',
  },
  {
    label: 'Business Solutions',
    to: '/solutions',
    icon: Layers,
    iconBg: 'from-[#0B6E4F] to-[#2EAF7D]',
    ringHover: 'group-hover:border-[#2EAF7D]',
  },
  {
    label: 'Cloud & Automation',
    to: '/services#cloud-computing',
    icon: Cloud,
    iconBg: 'from-[#065A63] to-[#3FD0C9]',
    ringHover: 'group-hover:border-[#3FD0C9]',
  },
  {
    label: 'Talk to Our Team',
    to: '/contact',
    icon: Compass,
    iconBg: 'from-[#449342] to-[#2EAF7D]',
    ringHover: 'group-hover:border-[#449342]',
  },
] as const

/**
 * Colour-coded quick-action navigation strip directly below the hero carousel.
 */
export function QuickLinksStrip() {
  return (
    <section className="border-b border-[#DCE8E5] bg-gradient-to-r from-[#EBF9F6] via-white to-[#EBF9F6] py-6 sm:py-8">
      <Container>
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-6 lg:gap-12">
          {QUICK_ACTIONS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group flex min-w-0 flex-col items-center gap-2 rounded-xl border border-[#DCE8E5] bg-white px-3 py-3 text-center shadow-[0_3px_12px_rgba(2,53,60,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(2,53,60,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9] sm:gap-2.5 sm:px-5 sm:py-3.5 ${item.ringHover}`}
              >
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br sm:h-11 sm:w-11 ${item.iconBg} text-white shadow-sm transition-transform duration-200 group-hover:scale-105`}
                >
                  <Icon className="h-5 w-5 stroke-[1.9]" aria-hidden="true" />
                </span>
                <span className="text-xs leading-snug font-semibold text-[#02353C] underline decoration-[#2EAF7D]/55 underline-offset-4 transition-colors group-hover:text-[#0B6E4F] group-hover:decoration-[#0B6E4F] sm:text-[13.5px]">
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
