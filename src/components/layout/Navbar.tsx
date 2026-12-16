import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { PRIMARY_NAV_ITEMS } from '../../data/site'
import type { PrimaryNavItem } from '../../types/navigation'
import { Container } from '../ui/Container'
import { RaadailLogo } from '../ui/RaadailLogo'

interface NavbarProps {
  sticky?: boolean
  theme?: 'light' | 'dark'
}

/**
 * Azure-inspired enterprise navigation bar with accessible dropdown panels.
 */
export function Navbar({ sticky = true, theme = 'light' }: NavbarProps) {
  const isDark = theme === 'dark'
  const { pathname, hash } = useLocation()
  const routeKey = `${pathname}${hash}`

  const [mobileState, setMobileState] = useState<{ route: string; open: boolean }>({
    route: routeKey,
    open: false,
  })
  const [dropdownState, setDropdownState] = useState<{
    route: string
    label: string | null
  }>({
    route: routeKey,
    label: null,
  })
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const navRef = useRef<HTMLElement | null>(null)
  const closeTimeoutRef = useRef<number | null>(null)
  const openedByHoverRef = useRef(false)
  const navigate = useNavigate()

  const mobileOpen = mobileState.route === routeKey && mobileState.open
  const openDropdown = dropdownState.route === routeKey ? dropdownState.label : null

  const setMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setMobileState((prev) => {
      const currentOpen = prev.route === routeKey && prev.open
      const nextOpen = typeof open === 'function' ? open(currentOpen) : open
      return { route: routeKey, open: nextOpen }
    })
  }

  const setOpenDropdown = (
    label: string | null | ((prev: string | null) => string | null),
  ) => {
    setDropdownState((prev) => {
      const currentLabel = prev.route === routeKey ? prev.label : null
      const nextLabel = typeof label === 'function' ? label(currentLabel) : label
      return { route: routeKey, label: nextLabel }
    })
  }

  const navLinks = PRIMARY_NAV_ITEMS.filter((item) => item.path !== '/contact')
  const contactItem = PRIMARY_NAV_ITEMS.find((item) => item.path === '/contact')

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownState({ route: routeKey, label: null })
        setMobileState({ route: routeKey, open: false })
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setDropdownState({ route: routeKey, label: null })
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

  function handleMouseEnter(label: string) {
    clearCloseTimer()
    openedByHoverRef.current = true
    setOpenDropdown(label)
  }

  function handleMouseLeave() {
    clearCloseTimer()
    closeTimeoutRef.current = window.setTimeout(() => {
      openedByHoverRef.current = false
      setOpenDropdown(null)
    }, 120)
  }

  function handleDropdownTriggerClick(item: PrimaryNavItem) {
    if (openDropdown === item.label && openedByHoverRef.current) {
      openedByHoverRef.current = false
      setOpenDropdown(null)
      navigate(item.path)
      return
    }
    openedByHoverRef.current = false
    setOpenDropdown((prev) => (prev === item.label ? null : item.label))
  }

  function isPathActive(item: PrimaryNavItem) {
    if (item.path === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(item.path)
  }

  return (
    <header
      className={`${
        sticky ? 'sticky top-0' : 'relative'
      } z-50 border-b backdrop-blur-md ${
        isDark
          ? 'border-[#17382B] bg-[#050B09]/95'
          : 'border-border-subtle bg-white/95'
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"
            onClick={() => {
              setMobileOpen(false)
              setOpenDropdown(null)
            }}
          >
            <RaadailLogo variant={isDark ? 'light' : 'dark'} showSubtitle />
          </Link>

          <nav
            ref={navRef}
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
                    className={`relative whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise xl:px-3 ${
                      isDark
                        ? active
                          ? 'text-[#F5F8F6]'
                          : 'text-[#A7B5AE] hover:bg-[#0B2119] hover:text-[#F5F8F6]'
                        : active
                          ? 'text-brand-deep-teal'
                          : 'text-slate-600 hover:bg-surface-subtle hover:text-brand-deep-teal'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className={`absolute right-2.5 bottom-0.5 left-2.5 h-0.5 rounded-full xl:right-3 xl:left-3 ${
                          isDark ? 'bg-[#08DF9C]' : 'bg-brand-emerald'
                        }`}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    ) : null}
                  </NavLink>
                )
              }

              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => handleDropdownTriggerClick(item)}
                    className={`relative inline-flex whitespace-nowrap items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise xl:px-3 ${
                      isDark
                        ? active || isOpen
                          ? 'bg-[#0B2119] text-[#F5F8F6]'
                          : 'text-[#A7B5AE] hover:bg-[#0B2119] hover:text-[#F5F8F6]'
                        : active || isOpen
                          ? 'bg-surface-subtle text-brand-deep-teal'
                          : 'text-slate-600 hover:bg-surface-subtle hover:text-brand-deep-teal'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen
                          ? isDark
                            ? 'rotate-180 text-[#08DF9C]'
                            : 'rotate-180 text-brand-emerald'
                          : ''
                      }`}
                      aria-hidden="true"
                    />
                    {active ? (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className={`absolute right-2.5 bottom-0.5 left-2.5 h-0.5 rounded-full xl:right-3 xl:left-3 ${
                          isDark ? 'bg-[#08DF9C]' : 'bg-brand-emerald'
                        }`}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    ) : null}
                  </button>

                  <AnimatePresence>
                    {isOpen && item.children ? (() => {
                      const categoryGroups = Array.from(
                        new Set(
                          item.children
                            .map((child) => child.category)
                            .filter((cat): cat is string => Boolean(cat)),
                        ),
                      )
                      const hasCategories = categoryGroups.length > 0
                      const panelWidthClass =
                        categoryGroups.length >= 3
                          ? 'w-[620px] max-w-[calc(100vw-2rem)]'
                          : item.children.length > 4
                            ? 'w-[460px] max-w-[calc(100vw-2rem)]'
                            : 'w-80'

                      return (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16, ease: 'easeOut' }}
                          className={`absolute top-full left-0 z-50 mt-2 rounded-xl border p-3.5 shadow-xl ${
                            isDark
                              ? 'border-[#17382B] bg-[#0B2119] text-[#F5F8F6]'
                              : 'border-border-subtle bg-white'
                          } ${panelWidthClass}`}
                        >
                          <div
                            className={`mb-2.5 flex items-center justify-between border-b px-2 pb-2 ${
                              isDark ? 'border-[#17382B]' : 'border-border-subtle'
                            }`}
                          >
                            <span
                              className={`font-display text-xs font-semibold tracking-wider uppercase ${
                                isDark ? 'text-[#C1F6ED]' : 'text-brand-deep-teal'
                              }`}
                            >
                              {item.label}
                            </span>
                            <Link
                              to={item.path}
                              onClick={() => setOpenDropdown(null)}
                              className={`inline-flex items-center gap-1 text-xs font-semibold ${
                                isDark
                                  ? 'text-[#08DF9C] hover:text-[#C1F6ED]'
                                  : 'text-brand-emerald hover:text-brand-deep-teal'
                              }`}
                            >
                              View all
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>

                          {hasCategories ? (
                            <div
                              className={`grid gap-3 ${
                                categoryGroups.length >= 3
                                  ? 'grid-cols-3'
                                  : 'grid-cols-2'
                              }`}
                            >
                              {categoryGroups.map((cat) => (
                                <div key={cat} className="space-y-1">
                                  <div
                                    className={`px-2 pt-1 text-[11px] font-bold tracking-wider uppercase ${
                                      isDark
                                        ? 'text-[#08DF9C]'
                                        : 'text-brand-emerald'
                                    }`}
                                  >
                                    {cat}
                                  </div>
                                  {item.children!
                                    .filter((child) => child.category === cat)
                                    .map((child) => (
                                      <Link
                                        key={child.path}
                                        to={child.path}
                                        onClick={() => setOpenDropdown(null)}
                                        className={`group block rounded-lg p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise ${
                                          isDark
                                            ? 'hover:bg-[#050B09]/70'
                                            : 'hover:bg-brand-mint/35'
                                        }`}
                                      >
                                        <div
                                          className={`text-sm font-semibold ${
                                            isDark
                                              ? 'text-[#F5F8F6] group-hover:text-[#08DF9C]'
                                              : 'text-brand-deep-teal'
                                          }`}
                                        >
                                          {child.label}
                                        </div>
                                        {child.description ? (
                                          <p
                                            className={`mt-0.5 text-xs leading-snug ${
                                              isDark
                                                ? 'text-[#A7B5AE]'
                                                : 'text-slate-500'
                                            }`}
                                          >
                                            {child.description}
                                          </p>
                                        ) : null}
                                      </Link>
                                    ))}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div
                              className={`grid gap-1 ${
                                item.children.length > 4
                                  ? 'grid-cols-2'
                                  : 'grid-cols-1'
                              }`}
                            >
                              {item.children.map((child) => (
                                <Link
                                  key={child.path}
                                  to={child.path}
                                  onClick={() => setOpenDropdown(null)}
                                  className={`group rounded-lg p-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise ${
                                    isDark
                                      ? 'hover:bg-[#050B09]/70'
                                      : 'hover:bg-brand-mint/35'
                                  }`}
                                >
                                  <div
                                    className={`text-sm font-semibold ${
                                      isDark
                                        ? 'text-[#F5F8F6] group-hover:text-[#08DF9C]'
                                        : 'text-brand-deep-teal group-hover:text-brand-deep-teal'
                                    }`}
                                  >
                                    {child.label}
                                  </div>
                                  {child.description ? (
                                    <p
                                      className={`mt-0.5 text-xs leading-snug ${
                                        isDark ? 'text-[#A7B5AE]' : 'text-slate-500'
                                      }`}
                                    >
                                      {child.description}
                                    </p>
                                  ) : null}
                                </Link>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )
                    })() : null}
                  </AnimatePresence>
                </div>
              )
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {contactItem ? (
              <NavLink
                to={contactItem.path}
                className={({ isActive }) =>
                  `inline-flex whitespace-nowrap items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise focus-visible:ring-offset-2 ${
                    isDark
                      ? isActive
                        ? 'bg-[#C1F6ED] text-[#050B09]'
                        : 'bg-[#08DF9C] text-[#050B09] hover:bg-[#C1F6ED]'
                      : isActive
                        ? 'bg-brand-emerald text-white'
                        : 'bg-brand-deep-teal text-white hover:bg-[#034851]'
                  }`
                }
              >
                {contactItem.label}
              </NavLink>
            ) : null}
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex items-center justify-center rounded-md p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise lg:hidden ${
              isDark
                ? 'text-[#F5F8F6] hover:bg-[#0B2119]'
                : 'text-brand-deep-teal hover:bg-surface-subtle'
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
            className={`max-h-[80vh] overflow-y-auto border-t lg:hidden ${
              isDark
                ? 'border-[#17382B] bg-[#050B09]'
                : 'border-border-subtle bg-white'
            }`}
          >
            <Container className="py-4">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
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
                          `rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                            item.path === '/contact'
                              ? isDark
                                ? 'mt-2 bg-[#08DF9C] text-center font-semibold text-[#050B09]'
                                : 'mt-2 bg-brand-deep-teal text-center font-semibold text-white'
                              : isDark
                                ? isActive
                                  ? 'bg-[#0B2119] font-semibold text-[#08DF9C]'
                                  : 'text-[#A7B5AE] hover:bg-[#0B2119] hover:text-[#F5F8F6]'
                                : isActive
                                  ? 'bg-brand-mint/50 font-semibold text-brand-deep-teal'
                                  : 'text-slate-700 hover:bg-surface-subtle hover:text-brand-deep-teal'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    )
                  }

                  return (
                    <div key={item.path} className="rounded-md">
                      <div className="flex items-center justify-between">
                        <NavLink
                          to={item.path}
                          onClick={() => setMobileOpen(false)}
                          className={({ isActive }) =>
                            `flex-1 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                              isDark
                                ? isActive
                                  ? 'font-semibold text-[#08DF9C]'
                                  : 'text-[#A7B5AE] hover:text-[#F5F8F6]'
                                : isActive
                                  ? 'font-semibold text-brand-deep-teal'
                                  : 'text-slate-700 hover:text-brand-deep-teal'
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
                          className={`rounded-md p-2 ${
                            isDark
                              ? 'text-[#A7B5AE] hover:bg-[#0B2119]'
                              : 'text-slate-600 hover:bg-surface-subtle'
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isExpanded
                                ? isDark
                                  ? 'rotate-180 text-[#08DF9C]'
                                  : 'rotate-180 text-brand-emerald'
                                : ''
                            }`}
                          />
                        </button>
                      </div>

                      {isExpanded && item.children ? (
                        <div
                          className={`ml-3 flex flex-col gap-1 border-l pl-3 pb-2 ${
                            isDark ? 'border-[#17382B]' : 'border-border-subtle'
                          }`}
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              onClick={() => setMobileOpen(false)}
                              className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${
                                isDark
                                  ? 'text-[#A7B5AE] hover:bg-[#0B2119] hover:text-[#F5F8F6]'
                                  : 'text-slate-600 hover:bg-surface-subtle hover:text-brand-deep-teal'
                              }`}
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
