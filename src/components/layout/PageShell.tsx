import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

interface PageShellProps {
  children: ReactNode
  stickyNavbar?: boolean
  navbarTheme?: 'light' | 'dark'
}

/**
 * Global application shell pairing navigation and enterprise footer.
 */
export function PageShell({
  children,
  stickyNavbar = true,
  navbarTheme = 'dark',
}: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface-canvas text-[#050B09]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#08DF9C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050B09] focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>
      <Navbar sticky={stickyNavbar} theme={navbarTheme} />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
