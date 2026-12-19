import { Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { COMPANY_INFO, FOOTER_COLUMNS } from '../../data/site'
import { Container } from '../ui/Container'
import { RaadailLogo } from '../ui/RaadailLogo'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Rich Deep-Teal executive footer framed by a Mint/Turquoise/Emerald gradient ribbon.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#02353C] via-[#022E35] to-[#012228] text-[#D8F3EE]">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#3FD0C9] via-[#2EAF7D] to-[#449342]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#3FD0C9]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#2EAF7D]/10 blur-3xl"
      />

      <Container className="relative py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Corporate Identity Column */}
          <div className="min-w-0 space-y-4 lg:col-span-4">
            <Link
              to="/"
              className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
            >
              <RaadailLogo variant="light" showSubtitle />
            </Link>
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#3FD0C9] uppercase">
              {COMPANY_INFO.officialTagline}
            </p>
            <p className="max-w-sm text-[13px] leading-relaxed text-[#C1F6ED]/85">
              {COMPANY_INFO.tagline}
            </p>

            <div className="pt-1 text-[13px] text-[#D8F3EE]">
              <div className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#3FD0C9]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-medium text-white transition-colors hover:text-[#3FD0C9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Balanced Directory Columns */}
          <div className="grid min-w-0 grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="space-y-3">
                <h3 className="font-display text-[13px] font-bold tracking-wide text-[#3FD0C9] uppercase">
                  {column.heading}
                </h3>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link.path + link.label}>
                      <Link
                        to={link.path}
                        className="text-[12.5px] leading-snug text-[#D8F3EE]/85 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Corporate & Legal Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#14525B] pt-6 text-[12px] text-[#C1F6ED]/80 lg:flex-row lg:items-center">
          <div className="text-[#C1F6ED]/85">
            &copy; {CURRENT_YEAR} {COMPANY_INFO.fullName}
          </div>

          <nav
            aria-label="Legal and Email Preferences"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <Link
              to="/contact"
              className="text-[#D8F3EE] transition-colors hover:text-[#3FD0C9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
            >
              Contact RAADAIL
            </Link>
            <Link
              to="/privacy-policy"
              className="text-[#D8F3EE] transition-colors hover:text-[#3FD0C9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-[#D8F3EE] transition-colors hover:text-[#3FD0C9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              to="/unsubscribe"
              className="text-[#D8F3EE] transition-colors hover:text-[#3FD0C9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
            >
              Unsubscribe
            </Link>
          </nav>
        </div>
      </Container>
    </footer>
  )
}
