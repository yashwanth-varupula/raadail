import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import type { FocusEvent, KeyboardEvent as ReactKeyboardEvent, PointerEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { COMPANY_INFO, PRIMARY_NAV_ITEMS } from '../../data/site'
import type { PrimaryNavItem } from '../../types/navigation'
import { Container } from '../ui/Container'
import { RaadailLogo } from '../ui/RaadailLogo'

interface NavbarProps {
  sticky?: boolean
  theme?: 'light' | 'dark'
}

/**
 * White RAADAIL corporate navbar with signature gradient accents, polished mega-menu panels, and accessible mobile drawer.
 */
export function Navbar({ sticky = true, theme = 'light' }: NavbarProps) {
  const isDark = theme === 'dark'
  const { pathname, hash, key } = useLocation()
  const routeKey = `${pathname}${hash}${key}`

  const [mobileState, setMobileState] = useState<{
    route: string
    open: boolean
    expanded: string | null
  }>({
    route: routeKey,
    open: false,
    expanded: null,
  })
  const [dropdownState, setDropdownState] = useState<{
    route: string
    label: string | null
  }>({
    route: routeKey,
    label: null,
  })

  const headerRef = useRef<HTMLElement | null>(null)
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null)
  const closeTimeoutRef = useRef<number | null>(null)
  const hoverOpenedAtRef = useRef<Record<string, number>>({})

  const mobileOpen = mobileState.route === routeKey && mobileState.open
  const mobileExpanded =
    mobileState.route === routeKey ? mobileState.expanded : null
  const openDropdown =
    dropdownState.route === routeKey ? dropdownState.label : null

  const setMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setMobileState((prev) => {
      const currentOpen = prev.route === routeKey && prev.open
      const nextOpen = typeof open === 'function' ? open(currentOpen) : open
      return {
        route: routeKey,
        open: nextOpen,
        expanded: prev.route === routeKey ? prev.expanded : null,
      }
    })
  }

  const setMobileExpanded = (
    label: string | null | ((prev: string | null) => string | null),
  ) => {
    setMobileState((prev) => {
      const currentExpanded = prev.route === routeKey ? prev.expanded : null
      const nextExpanded =
        typeof label === 'function' ? label(currentExpanded) : label
      return {
        route: routeKey,
        open: prev.route === routeKey && prev.open,
        expanded: nextExpanded,
      }
    })
  }

  const setOpenDropdown = (
    label: string | null | ((prev: string | null) => string | null),
  ) => {
    setDropdownState((prev) => {
      const currentLabel = prev.route === routeKey ? prev.label : null
      const nextLabel =
        typeof label === 'function' ? label(currentLabel) : label
      return { route: routeKey, label: nextLabel }
    })
  }

  const navLinks = PRIMARY_NAV_ITEMS.filter((item) => item.path !== '/contact')
  const contactItem = PRIMARY_NAV_ITEMS.find((item) => item.path === '/contact')

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') {
        return
      }
      setDropdownState((prev) => {
        const currentLabel = prev.route === routeKey ? prev.label : null
        if (currentLabel) {
          window.requestAnimationFrame(() => {
            triggerRefs.current[currentLabel]?.focus()
          })
        }
        return { route: routeKey, label: null }
      })
      setMobileState((prev) => {
        const currentOpen = prev.route === routeKey && prev.open
        if (currentOpen) {
          window.requestAnimationFrame(() => {
            mobileToggleRef.current?.focus()
          })
        }
        return { route: routeKey, open: false, expanded: null }
      })
    }

    function handleClickOutside(event: PointerEvent | MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setDropdownState({ route: routeKey, label: null })
        setMobileState({ route: routeKey, open: false, expanded: null })
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [routeKey])

  function clearCloseTimer() {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }

  function handlePointerEnter(label: string, event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') {
      return
    }
    clearCloseTimer()
    hoverOpenedAtRef.current[label] = performance.now()
    setOpenDropdown(label)
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') {
      return
    }
    clearCloseTimer()
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown(null)
    }, 180)
  }

  function handleDropdownTriggerClick(item: PrimaryNavItem) {
    clearCloseTimer()
    const hoverAge = performance.now() - (hoverOpenedAtRef.current[item.label] ?? 0)
    const wasOpenedJustNowByHover = openDropdown === item.label && hoverAge < 250

    if (wasOpenedJustNowByHover) {
      hoverOpenedAtRef.current[item.label] = 0
      return
    }

    hoverOpenedAtRef.current[item.label] = 0
    setOpenDropdown((prev) => (prev === item.label ? null : item.label))
  }

  function handleTriggerKeyDown(
    item: PrimaryNavItem,
    event: ReactKeyboardEvent<HTMLButtonElement>,
  ) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      clearCloseTimer()
      setOpenDropdown(item.label)
    }
  }

  function handleMenuBlur(event: FocusEvent<HTMLDivElement>) {
    const nextFocused = event.relatedTarget as Node | null
    if (nextFocused && !event.currentTarget.contains(nextFocused)) {
      setOpenDropdown(null)
    }
  }

  function isPathActive(item: PrimaryNavItem) {
    if (item.path === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(item.path)
  }

  return (
    <header
      ref={headerRef}
      className={`${
        sticky ? 'sticky top-0' : 'relative'
      } z-50 border-b backdrop-blur-md ${
        isDark
          ? 'border-[#114D55] bg-[#02353C]/95 text-white'
          : 'border-[#DCE8E5] bg-white/98 text-[#162629] shadow-[0_2px_12px_rgba(2,53,60,0.04)]'
      }`}
    >
      {/* Signature RAADAIL Brand Top Accent Strip */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#02353C] via-[#2EAF7D] to-[#3FD0C9]"
      />

      <Container>
        <div className="relative flex h-[60px] items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-4 xl:gap-7">
            <Link
              to="/"
              className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
              onClick={() => {
                setMobileOpen(false)
                setOpenDropdown(null)
              }}
            >
              <RaadailLogo variant={isDark ? 'light' : 'dark'} showSubtitle />
            </Link>

            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-0.5 lg:flex"
            >
              {navLinks.map((item) => {
                const hasChildren = Boolean(item.children?.length)
                const isOpen = openDropdown === item.label
                const active = isPathActive(item)

                if (!hasChildren) {
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setOpenDropdown(null)}
                      className={`relative whitespace-nowrap rounded-md px-2 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9] xl:px-3 xl:text-[13.5px] ${
                        isDark
                          ? active
                            ? 'text-white'
                            : 'text-[#D2EFE9] hover:text-white'
                          : active
                            ? 'bg-[#EBF9F6]/70 font-semibold text-[#02353C]'
                            : 'text-[#26383B] hover:bg-[#E7F9F4] hover:text-[#02353C]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          className={`absolute right-2 bottom-0.5 left-2 h-[2.5px] rounded-full xl:right-3 xl:left-3 ${
                            isDark
                              ? 'bg-[#3FD0C9]'
                              : 'bg-gradient-to-r from-[#2EAF7D] to-[#3FD0C9]'
                          }`}
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      ) : null}
                    </NavLink>
                  )
                }

                const isWideHeaderPanel =
                  item.label === 'Services' ||
                  item.label === 'Solutions' ||
                  item.label === 'Industries'

                return (
                  <div
                    key={item.path}
                    className={isWideHeaderPanel ? 'static' : 'relative'}
                    onPointerEnter={(event) => handlePointerEnter(item.label, event)}
                    onPointerLeave={handlePointerLeave}
                    onBlur={handleMenuBlur}
                  >
                    <button
                      ref={(el) => {
                        triggerRefs.current[item.label] = el
                      }}
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => handleDropdownTriggerClick(item)}
                      onKeyDown={(event) => handleTriggerKeyDown(item, event)}
                      className={`relative inline-flex whitespace-nowrap items-center gap-1 rounded-md px-2 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9] xl:px-3 xl:text-[13.5px] ${
                        isDark
                          ? active || isOpen
                            ? 'bg-[#03434C] text-white'
                            : 'text-[#D2EFE9] hover:text-white'
                          : isOpen
                            ? 'bg-[#D9F7F0] font-semibold text-[#02353C]'
                            : active
                              ? 'bg-[#EBF9F6]/70 font-semibold text-[#02353C]'
                              : 'text-[#26383B] hover:bg-[#E7F9F4] hover:text-[#02353C]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#0B6E4F]' : 'text-[#2EAF7D]'
                        }`}
                        aria-hidden="true"
                      />
                      {active ? (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          className={`absolute right-2 bottom-0.5 left-2 h-[2.5px] rounded-full xl:right-3 xl:left-3 ${
                            isDark
                              ? 'bg-[#3FD0C9]'
                              : 'bg-gradient-to-r from-[#2EAF7D] to-[#3FD0C9]'
                          }`}
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      ) : null}
                    </button>

                    <AnimatePresence>
                      {isOpen && item.children
                        ? (() => {
                            const categoryGroups = Array.from(
                              new Set(
                                item.children
                                  .map((child) => child.category)
                                  .filter((cat): cat is string => Boolean(cat)),
                              ),
                            )
                            const hasCategories = categoryGroups.length > 0
                            const showFeaturedAside =
                              item.label === 'Services' || item.label === 'Solutions'

                            let positionClass =
                              'right-0 w-80 max-w-[calc(100vw-2rem)]'
                            if (item.label === 'Services') {
                              positionClass = 'left-0 w-[min(780px,100%)]'
                            } else if (item.label === 'Industries') {
                              positionClass =
                                'left-1/2 -translate-x-1/2 w-[min(540px,100%)] lg:left-24 lg:translate-x-0'
                            } else if (item.label === 'Solutions') {
                              positionClass =
                                'left-1/2 -translate-x-1/2 w-[min(780px,100%)] xl:left-52 xl:translate-x-0'
                            }

                            return (
                              <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 4 }}
                                transition={{ duration: 0.15, ease: 'easeOut' }}
                                className={`absolute top-full z-50 pt-1.5 ${positionClass}`}
                              >
                                <div className="overflow-hidden rounded-xl border border-[#CBEBE4] bg-white text-[#162629] shadow-[0_22px_54px_-12px_rgba(2,53,60,0.22)]">
                                  <div
                                    aria-hidden="true"
                                    className="h-1 w-full bg-gradient-to-r from-[#02353C] via-[#2EAF7D] to-[#3FD0C9]"
                                  />
                                  <div className="p-5">
                                    <div className="mb-3.5 flex items-center justify-between border-b border-[#E5F2EE] pb-2.5">
                                      <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.12em] text-[#02353C] uppercase">
                                        <span className="h-2 w-2 rounded-full bg-[#2EAF7D]" />
                                        {item.label} Directory
                                      </span>
                                      <Link
                                        to={item.path}
                                        onClick={() => setOpenDropdown(null)}
                                        className="inline-flex items-center gap-1 rounded-md bg-[#EBF9F6] px-2.5 py-1 text-xs font-semibold text-[#0B6E4F] transition-colors hover:bg-[#02353C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                                      >
                                        Explore all {item.label.toLowerCase()}
                                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                      </Link>
                                    </div>

                                    {hasCategories ? (
                                      <div
                                        className={`grid gap-5 ${
                                          showFeaturedAside
                                            ? 'grid-cols-12'
                                            : 'grid-cols-3'
                                        }`}
                                      >
                                        <div
                                          className={`grid gap-4 ${
                                            showFeaturedAside
                                              ? 'col-span-8 grid-cols-3'
                                              : 'col-span-3 grid-cols-3'
                                          }`}
                                        >
                                          {categoryGroups.map((cat) => (
                                            <div key={cat} className="space-y-1.5">
                                              <div className="px-2 text-[11px] font-bold tracking-wider text-[#0B6E4F] uppercase">
                                                {cat}
                                              </div>
                                              {item.children!
                                                .filter((child) => child.category === cat)
                                                .map((child) => (
                                                  <Link
                                                    key={child.path}
                                                    to={child.path}
                                                    onClick={() => setOpenDropdown(null)}
                                                    className="group block rounded-lg p-2 transition-colors hover:bg-gradient-to-r hover:from-[#EBF9F6] hover:to-[#F6FDFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                                                  >
                                                    <div className="text-[13px] font-semibold text-[#02353C] group-hover:text-[#0B6E4F]">
                                                      {child.label}
                                                    </div>
                                                    {child.description ? (
                                                      <p className="mt-0.5 text-[11.5px] leading-snug text-slate-500">
                                                        {child.description}
                                                      </p>
                                                    ) : null}
                                                  </Link>
                                                ))}
                                            </div>
                                          ))}
                                        </div>

                                        {showFeaturedAside ? (
                                          <div className="col-span-4 flex flex-col justify-between rounded-xl border border-[#145C66] bg-gradient-to-br from-[#02353C] via-[#054A54] to-[#0B6E4F] p-4 text-white">
                                            <div className="space-y-2">
                                              <span className="font-display text-[11px] font-bold tracking-wider text-[#3FD0C9] uppercase">
                                                RAADAIL Advisory
                                              </span>
                                              <div className="text-sm font-bold leading-snug text-white">
                                                {COMPANY_INFO.officialTagline}
                                              </div>
                                              <p className="text-xs leading-relaxed text-[#D5F3ED]">
                                                Discuss your operational goals or digital
                                                product scope directly with our
                                                engineering and advisory team.
                                              </p>
                                            </div>
                                            <Link
                                              to="/contact"
                                              onClick={() => setOpenDropdown(null)}
                                              className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-[5px] bg-gradient-to-r from-[#3FD0C9] to-[#2EAF7D] px-3.5 py-2 text-xs font-bold text-[#02353C] transition-all hover:from-[#C1F6ED] hover:to-[#3FD0C9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1F6ED]"
                                            >
                                              Talk to Our Team
                                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                            </Link>
                                          </div>
                                        ) : null}
                                      </div>
                                    ) : (
                                      <div
                                        className={`grid gap-1.5 ${
                                          item.children.length > 5
                                            ? 'grid-cols-2'
                                            : 'grid-cols-1'
                                        }`}
                                      >
                                        {item.children.map((child) => (
                                          <Link
                                            key={child.path}
                                            to={child.path}
                                            onClick={() => setOpenDropdown(null)}
                                            className="group rounded-lg border border-transparent p-2 transition-colors hover:border-[#CBEBE4] hover:bg-[#EBF9F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                                          >
                                            <div className="text-[13px] font-semibold text-[#02353C] group-hover:text-[#0B6E4F]">
                                              {child.label}
                                            </div>
                                            {child.description ? (
                                              <p className="mt-0.5 text-xs leading-snug text-slate-500">
                                                {child.description}
                                              </p>
                                            ) : null}
                                          </Link>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </motion.div>
                            )
                          })()
                        : null}
                    </AnimatePresence>
                  </div>
                )
              })}
            </nav>
          </div>

          <div className="hidden shrink-0 items-center gap-3 lg:flex xl:gap-4">
            <Link
              to="/solutions"
              onClick={() => setOpenDropdown(null)}
              className="hidden whitespace-nowrap rounded-md px-2.5 py-1.5 text-[13px] font-semibold text-[#0B6E4F] transition-colors hover:bg-[#E7F9F4] hover:text-[#02353C] xl:inline-block"
            >
              Business Solutions
            </Link>
            {contactItem ? (
              <NavLink
                to={contactItem.path}
                onClick={() => setOpenDropdown(null)}
                className={({ isActive }) =>
                  `inline-flex whitespace-nowrap items-center justify-center rounded-[6px] px-4 py-2 text-[13px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9] focus-visible:ring-offset-2 ${
                    isDark
                      ? isActive
                        ? 'bg-[#C1F6ED] text-[#02353C]'
                        : 'bg-gradient-to-r from-[#2EAF7D] to-[#3FD0C9] text-[#02353C] hover:from-[#C1F6ED] hover:to-[#3FD0C9]'
                      : isActive
                        ? 'bg-gradient-to-r from-[#449342] to-[#2EAF7D] text-white shadow-sm'
                        : 'bg-gradient-to-r from-[#02353C] via-[#054E56] to-[#0B6E4F] text-white shadow-xs hover:from-[#034750] hover:to-[#2EAF7D]'
                  }`
                }
              >
                {contactItem.label}
              </NavLink>
            ) : null}
          </div>

          <button
            ref={mobileToggleRef}
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex items-center justify-center rounded-md p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9] lg:hidden ${
              isDark
                ? 'text-white hover:bg-[#03434C]'
                : 'bg-[#EBF9F6] text-[#02353C] hover:bg-[#C1F6ED]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="max-h-[82vh] overflow-y-auto border-t border-[#CBEBE4] bg-gradient-to-b from-[#EFFBF8] to-white lg:hidden"
          >
            <Container className="py-3">
              <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#DCEBE7]">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const hasChildren = Boolean(item.children?.length)
                  const isExpanded = mobileExpanded === item.label

                  if (!hasChildren) {
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `px-2.5 py-3 text-sm font-medium transition-colors ${
                            item.path === '/contact'
                              ? 'mt-3 rounded-[6px] bg-gradient-to-r from-[#02353C] to-[#0B6E4F] px-4 py-2.5 text-center font-semibold text-white'
                              : isActive
                                ? 'rounded-md font-semibold text-[#0B6E4F]'
                                : 'text-[#1E2E30] hover:text-[#02353C]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    )
                  }

                  return (
                    <div key={item.path} className="py-1">
                      <div className="flex items-center justify-between">
                        <NavLink
                          to={item.path}
                          onClick={() => setMobileOpen(false)}
                          className={({ isActive }) =>
                            `flex-1 px-2.5 py-2.5 text-sm font-medium transition-colors ${
                              isActive
                                ? 'font-semibold text-[#0B6E4F]'
                                : 'text-[#1E2E30] hover:text-[#02353C]'
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} links`}
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setMobileExpanded((prev) =>
                              prev === item.label ? null : item.label,
                            )
                          }
                          className="rounded-md bg-white/80 p-2 text-[#02353C] shadow-2xs hover:bg-[#C1F6ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? 'rotate-180 text-[#0B6E4F]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {isExpanded && item.children ? (
                        <div className="mb-2 ml-3 flex flex-col gap-1 border-l-2 border-[#3FD0C9] pl-3">
                          {item.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              onClick={() => setMobileOpen(false)}
                              className="rounded-md px-2 py-1.5 text-xs font-medium text-slate-600 hover:bg-[#E7F9F4] hover:text-[#02353C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD0C9]"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  )
                })}
              </nav>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
