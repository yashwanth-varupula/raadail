import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

interface PageShellProps {
  children: ReactNode
  stickyNavbar?: boolean
  navbarTheme?: 'light' | 'dark'
}

/**
 * Global application shell pairing white Microsoft-inspired corporate navigation and light footer.
 */
export function PageShell({
  children,
  stickyNavbar = true,
  navbarTheme = 'light',
}: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1A1A1A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[4px] focus:bg-[#02353C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>
      <Navbar sticky={stickyNavbar} theme={navbarTheme} />
      <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
