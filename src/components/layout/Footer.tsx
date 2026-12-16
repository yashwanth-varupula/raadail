import { Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { COMPANY_INFO, FOOTER_COLUMNS, SOCIAL_LINKS } from '../../data/site'
import type { SocialLinkItem } from '../../types/navigation'
import { Container } from '../ui/Container'
import { RaadailLogo } from '../ui/RaadailLogo'

const CURRENT_YEAR = new Date().getFullYear()

function renderSocialIcon(platform: SocialLinkItem['platform']) {
  switch (platform) {
    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-current"
          aria-hidden="true"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      )
    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-current"
          aria-hidden="true"
        >
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      )
    case 'x':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-current"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
  }
}

/**
 * Deep teal enterprise footer with company info, navigation, services, industries, and social links.
 */
export function Footer() {
  return (
    <footer className="border-t border-border-teal bg-brand-deep-teal text-white">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <Link
              to="/"
              className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
            >
              <RaadailLogo variant="light" showSubtitle />
            </Link>
            <p className="font-display text-xs font-semibold tracking-wider text-brand-turquoise uppercase">
              {COMPANY_INFO.officialTagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--color-footer-muted)]">
              {COMPANY_INFO.tagline}
            </p>

            <div className="space-y-2.5 text-sm text-[var(--color-footer-muted)]">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-turquoise"
                  aria-hidden="true"
                />
                <span>{COMPANY_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-brand-turquoise"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="transition-colors hover:text-brand-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            {SOCIAL_LINKS.length > 0 ? (
              <div className="flex items-center gap-2.5 pt-1">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-teal bg-surface-teal-elevated text-brand-mint transition-colors hover:border-brand-turquoise hover:text-brand-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
                  >
                    {renderSocialIcon(social.platform)}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="space-y-3.5">
                <h3 className="font-display text-xs font-semibold tracking-wider text-brand-turquoise uppercase">
                  {column.heading}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.path + link.label}>
                      <Link
                        to={link.path}
                        className="text-sm text-[var(--color-footer-muted)] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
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

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-teal pt-6 text-xs text-[var(--color-footer-muted)] lg:flex-row lg:items-center">
          <p>
            &copy; {CURRENT_YEAR} {COMPANY_INFO.fullName}. All rights reserved.
          </p>
          <nav
            aria-label="Legal and Email Preferences"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <Link
              to="/privacy-policy"
              className="text-xs text-[var(--color-footer-muted)] transition-colors hover:text-brand-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-xs text-[var(--color-footer-muted)] transition-colors hover:text-brand-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              to="/unsubscribe"
              className="text-xs text-[var(--color-footer-muted)] transition-colors hover:text-brand-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
            >
              Unsubscribe
            </Link>
          </nav>
          <p>IT Services &amp; Business Solutions &bull; {COMPANY_INFO.location}</p>
        </div>
      </Container>
    </footer>
  )
}
