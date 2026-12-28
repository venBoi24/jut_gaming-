import { AnimatePresence, motion } from 'framer-motion'
import {
  Home,
  Menu,
  Store,
  ChevronDown,
  UserCircle,
  Wrench,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useReducedMotion } from '../../lib/motion'
import { useAuth } from '../../lib/auth'
import { supabase } from '../../lib/supabase'
import { BrandLogo } from '../ui/BrandLogo'

const desktopLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Games', to: '/games' },
  { label: 'Gameplay', to: '/gameplay' },
  { label: 'Maps & Mods', to: '/maps-mods' },
  { label: 'Setup', to: '/setup' },
  { label: 'Store', to: '/store' },
  { label: 'Contact', to: '/contact' },
]

const desktopNavQuery = '(min-width: 768px)'
const desktopNavTopThreshold = 160
const desktopNavScrollDelta = 16

const mobileLinks = [
  { label: 'Home', to: '/', icon: Home, exact: true },
  { label: 'Setup', to: '/setup', icon: Wrench, exact: false },
  { label: 'Store', to: '/store', icon: Store, exact: false },
  { label: 'Account', to: '/account', icon: UserCircle, exact: false },
]

const menuLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Games', to: '/games' },
  { label: 'Gameplay', to: '/gameplay' },
  { label: 'Maps & Mods', to: '/maps-mods' },
  { label: 'Setup', to: '/setup' },
  { label: 'Store', to: '/store' },
  { label: 'Contact', to: '/contact' },
]

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileNavHidden, setMobileNavHidden] = useState(false)
  const [desktopNavHidden, setDesktopNavHidden] = useState(false)
  const desktopHeaderRef = useRef<HTMLElement>(null)
  const mobileHeaderRef = useRef<HTMLElement>(null)
  const mobileNavigationRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)
  const lastScrollYRef = useRef(0)
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const { user, signOut } = useAuth()
  const [accountOpen, setAccountOpen] = useState(false)
  const [signOutPending, setSignOutPending] = useState(false)
  const [signOutError, setSignOutError] = useState('')
  const [profile, setProfile] = useState<{ username: string; avatar_path: string | null; avatarUrl?: string } | null>(null)
  const isStore = location.pathname === '/store' || location.pathname.startsWith('/store/')
  const initials = (profile?.username || user?.email || 'A').slice(0, 1).toUpperCase()

  useEffect(() => {
    setAccountOpen(false)
  }, [location.pathname])

  useEffect(() => {
    let active = true
    const loadProfile = () => {
      if (!user) {
        setProfile(null)
        return
      }
      supabase.from('profiles').select('username,avatar_path').eq('id', user.id).maybeSingle().then(async ({ data }) => {
        if (!active || !data) return
        const signed = data.avatar_path ? await supabase.storage.from('avatars').createSignedUrl(data.avatar_path, 60) : { data: null }
        if (active) setProfile({ ...data, avatarUrl: signed.data?.signedUrl })
      })
    }
    loadProfile()
    const handleProfileUpdate = () => loadProfile()
    window.addEventListener('jut-profile-updated', handleProfileUpdate)
    return () => {
      active = false
      window.removeEventListener('jut-profile-updated', handleProfileUpdate)
    }
  }, [user])

  const closeMenu = (restoreFocus = true) => {
    setMenuOpen(false)
    if (restoreFocus) {
      window.requestAnimationFrame(() => menuButtonRef.current?.focus())
    }
  }

  async function handleSignOut(closeMobileMenu = false) {
    setSignOutError('')
    setSignOutPending(true)
    try {
      await signOut()
      setAccountOpen(false)
      if (closeMobileMenu) closeMenu(false)
    } catch {
      setSignOutError('Sign out could not be completed. Please try again.')
    } finally {
      setSignOutPending(false)
    }
  }

  useEffect(() => {
    setMenuOpen(false)
    setMobileNavHidden(false)
    setDesktopNavHidden(false)
    lastScrollYRef.current = window.scrollY
  }, [location.pathname])

  useEffect(() => {
    if (menuOpen) setMobileNavHidden(false)
  }, [menuOpen])

  useEffect(() => {
    lastScrollYRef.current = window.scrollY

    let frame = 0
    const handleScroll = () => {
      if (frame) return

      frame = window.requestAnimationFrame(() => {
        frame = 0
        if (menuOpen) return

        const currentScrollY = window.scrollY
        const delta = currentScrollY - lastScrollYRef.current

        if (window.matchMedia(desktopNavQuery).matches) {
          setMobileNavHidden(false)

          if (currentScrollY < desktopNavTopThreshold) {
            setDesktopNavHidden(false)
          } else if (
            delta > desktopNavScrollDelta &&
            !desktopHeaderRef.current?.contains(document.activeElement)
          ) {
            setDesktopNavHidden(true)
          } else if (delta < -desktopNavScrollDelta) {
            setDesktopNavHidden(false)
          }
        } else {
          setDesktopNavHidden(false)

          if (currentScrollY < 24) {
            setMobileNavHidden(false)
          } else if (
            delta > 8 &&
            !mobileHeaderRef.current?.contains(document.activeElement) &&
            !mobileNavigationRef.current?.contains(document.activeElement)
          ) {
            setMobileNavHidden(true)
          } else if (delta < -8) {
            setMobileNavHidden(false)
          }
        }

        lastScrollYRef.current = currentScrollY
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [menuOpen])

  useEffect(() => {
    if (desktopHeaderRef.current) desktopHeaderRef.current.inert = desktopNavHidden
  }, [desktopNavHidden])

  useEffect(() => {
    if (!menuOpen) return

    firstMenuLinkRef.current?.focus()
    const background = [
      mobileHeaderRef.current,
      mobileNavigationRef.current,
      document.querySelector('main'),
      document.querySelector('footer'),
    ].filter((element): element is HTMLElement => element instanceof HTMLElement)
    const previousInert = background.map((element) => element.inert)
    const previousOverflow = document.body.style.overflow
    background.forEach((element) => { element.inert = true })
    document.body.style.overflow = 'hidden'

    const desktop = window.matchMedia('(min-width: 768px)')
    const handleBreakpoint = () => {
      if (desktop.matches) setMenuOpen(false)
    }
    desktop.addEventListener('change', handleBreakpoint)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu(true)
        return
      }

      if (event.key === 'Tab') {
        const drawer = drawerRef.current
        const focusableElements = drawer?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        )
        if (!drawer || !focusableElements?.length) return

        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]
        const focusIsOutsideDrawer = !drawer.contains(document.activeElement)

        if (event.shiftKey && (document.activeElement === firstElement || focusIsOutsideDrawer)) {
          event.preventDefault()
          lastElement.focus()
        } else if (
          !event.shiftKey &&
          (document.activeElement === lastElement || focusIsOutsideDrawer)
        ) {
          event.preventDefault()
          firstElement.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', handleBreakpoint)
      background.forEach((element, index) => { element.inert = previousInert[index] })
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  return (
    <>
      <header
        ref={desktopHeaderRef}
        className={`inset-x-0 top-0 z-50 hidden px-4 pt-4 lg:px-8 lg:pt-5 md:block ${isStore ? 'sticky border-b border-white/10 bg-[#0b0c10] pb-3' : 'fixed'}`}
        style={{
          transform: desktopNavHidden ? 'translateY(-110%)' : 'none',
          transition: reduceMotion ? 'none' : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
          pointerEvents: desktopNavHidden ? 'none' : undefined,
        }}
      >
        <nav
          className="mx-auto flex h-16 max-w-[1720px] items-center justify-between"
          aria-label="Primary navigation"
        >
          <Link
            to="/"
            aria-label="JUT Gaming home"
            className="flex h-14 shrink-0 items-center rounded-2xl px-1"
          >
            <BrandLogo
              className="h-14 w-auto object-contain lg:h-16"
            />
          </Link>

          <div
            className="desktop-glass-nav relative flex h-11 items-center rounded-full px-1.5"
            style={{ isolation: 'isolate' }}
          >
            {desktopLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative flex h-9 items-center whitespace-nowrap px-2 text-[9px] font-semibold uppercase tracking-[0.08em] transition md:px-2 lg:px-3 lg:text-[10px] lg:tracking-[0.12em] xl:px-3.5 xl:text-[11px] ${
                    isActive ? 'text-brand' : 'text-white/65 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="desktop-active-route"
                        className="absolute inset-x-2 bottom-0 h-px bg-brand lg:inset-x-3"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/15" />
            {user ? (
              <>
                <button
                  type="button"
                  aria-label="Open account menu"
                  aria-expanded={accountOpen}
                  onClick={() => setAccountOpen((open) => !open)}
                  className="flex h-9 w-9 items-center justify-center gap-0.5 overflow-hidden rounded-full border border-white/20 bg-[#15151e] text-sm font-black text-brand transition hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  {profile?.avatarUrl ? (
                    <img src={profile.avatarUrl} alt="" className="h-full w-full object-cover" />
                  ) : initials}
                  <ChevronDown size={11} aria-hidden="true" className="hidden text-white/50 xl:block" />
                </button>
                {accountOpen && (
                  <div className="absolute right-0 top-14 z-50 w-56 rounded-2xl border border-white/12 bg-[#101116]/95 p-2 shadow-2xl backdrop-blur-xl">
                    <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">Account</p>
                    <Link to="/account/profile" onClick={() => setAccountOpen(false)} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-xs font-bold uppercase tracking-[0.1em] text-white/80 hover:bg-white/5 hover:text-white"><UserCircle size={16} /> My Profile</Link>
                    <Link to="/account/settings" onClick={() => setAccountOpen(false)} className="flex min-h-11 items-center rounded-xl px-3 text-xs font-bold uppercase tracking-[0.1em] text-white/80 hover:bg-white/5 hover:text-white">Account Settings</Link>
                    {signOutError && <p role="alert" className="mx-2 my-1 rounded-xl border border-red-400/20 bg-red-400/[.05] p-2 text-xs text-red-200">{signOutError}</p>}
                    <button type="button" disabled={signOutPending} onClick={() => void handleSignOut()} className="flex min-h-11 w-full items-center rounded-xl px-3 text-left text-xs font-bold uppercase tracking-[0.1em] text-brand hover:bg-brand/10 disabled:cursor-wait disabled:opacity-50">{signOutPending ? 'Signing out…' : 'Sign out'}</button>
                  </div>
                )}
              </>
            ) : (
              <Link to="/sign-in" aria-label="Sign in or create account" className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white/75 hover:border-brand hover:text-brand"><UserCircle size={18} /></Link>
            )}
          </div>
        </nav>
      </header>

      <motion.header
        ref={mobileHeaderRef}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-[calc(0.65rem+env(safe-area-inset-top))] md:hidden"
        aria-label="Mobile header"
        aria-hidden={mobileNavHidden}
        animate={{ y: mobileNavHidden ? -110 : 0, opacity: mobileNavHidden ? 0 : 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto flex h-14 max-w-[360px] items-center justify-between rounded-full border border-white/12 bg-[#101116]/75 px-2 shadow-[0_12px_36px_rgba(0,0,0,0.32)] backdrop-blur-xl">
          <Link
            to="/"
            aria-label="JUT Gaming home"
            className="flex h-12 items-center rounded-xl px-1"
            tabIndex={mobileNavHidden ? -1 : 0}
          >
            <BrandLogo
              className="h-12 w-auto max-w-[118px] object-contain"
            />
          </Link>
          <motion.button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-drawer"
            tabIndex={mobileNavHidden ? -1 : 0}
            onClick={() => (menuOpen ? closeMenu(true) : setMenuOpen(true))}
            whileTap={reduceMotion ? undefined : { scale: 0.92 }}
            className={`grid h-11 w-11 place-items-center rounded-full border transition ${
              menuOpen
                ? 'border-brand/70 bg-brand/15 text-brand'
                : 'border-white/12 bg-white/[0.035] text-white/75 hover:border-brand/55 hover:bg-brand/10 hover:text-brand'
            }`}
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </motion.button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.button
            key="menu-backdrop"
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-[105] cursor-default bg-black/25 md:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            onClick={() => closeMenu(true)}
          />
        )}
        {menuOpen && (
          <motion.aside
            key="menu-drawer"
            ref={drawerRef}
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="More JUT Gaming navigation"
            className="fixed right-4 top-[calc(4.75rem+env(safe-area-inset-top))] z-[110] overflow-y-auto rounded-[1.5rem] border border-white/12 bg-[#101116]/70 p-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.35)] backdrop-blur-xl md:hidden"
            style={{
              width: 'min(270px, max(220px, 65vw), calc(100vw - 2rem))',
              maxHeight: 'min(75dvh, calc(100dvh - 10.25rem - env(safe-area-inset-top) - env(safe-area-inset-bottom)))',
            }}
            initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            <div className="flex items-center justify-between px-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">More</p>
              <button
                type="button"
                onClick={() => closeMenu(true)}
                className="grid h-11 w-11 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
                aria-label="Close menu"
              >
                <X size={19} />
              </button>
            </div>
            <div className="grid">
              {menuLinks.map((link, index) => (
                <NavLink
                  ref={index === 0 ? firstMenuLinkRef : undefined}
                  key={link.to}
                  to={link.to}
                  onClick={() => closeMenu(false)}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center rounded-xl px-3 text-xs font-bold uppercase tracking-[0.12em] transition ${
                      isActive ? 'bg-brand/10 text-brand' : 'text-white/75 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-2 border-t border-white/10 pt-2">
              {user ? (
                <>
                  <Link to="/account" onClick={() => closeMenu(false)} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-xs font-bold uppercase tracking-[0.12em] text-white/80 hover:bg-white/5 hover:text-white">
                    <span className="grid h-7 w-7 place-items-center overflow-hidden rounded-full border border-white/20 bg-[#15151e] text-brand">
                      {profile?.avatarUrl ? <img src={profile.avatarUrl} alt="" className="h-full w-full object-cover" /> : initials}
                    </span>
                    My Profile
                  </Link>
                  {signOutError && <p role="alert" className="mx-2 my-1 rounded-xl border border-red-400/20 bg-red-400/[.05] p-2 text-xs text-red-200">{signOutError}</p>}
                  <button type="button" disabled={signOutPending} onClick={() => void handleSignOut(true)} className="flex min-h-11 w-full items-center rounded-xl px-3 text-left text-xs font-bold uppercase tracking-[0.12em] text-brand hover:bg-brand/10 disabled:cursor-wait disabled:opacity-50">{signOutPending ? 'Signing out…' : 'Sign out'}</button>
                </>
              ) : (
                <Link to="/sign-in" onClick={() => closeMenu(false)} className="flex min-h-11 items-center rounded-xl px-3 text-xs font-bold uppercase tracking-[0.12em] text-brand hover:bg-brand/10">Sign in / Create account</Link>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <nav
        ref={mobileNavigationRef}
        aria-label="Mobile navigation"
        aria-hidden={mobileNavHidden}
        className={`fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-3 right-3 z-[100] mx-auto flex h-[68px] w-[calc(100%-1.5rem)] max-w-[390px] items-center justify-evenly gap-0.5 rounded-[1.35rem] px-1.5 md:hidden ${
          mobileNavHidden
            ? 'pointer-events-none translate-y-[110px] opacity-0'
            : 'pointer-events-auto translate-y-0 opacity-100'
        }`}
        style={{
          background: 'rgba(16, 17, 22, 0.88)',
          border: '1px solid rgba(250, 250, 248, 0.12)',
          boxShadow: '0 16px 45px rgba(0, 0, 0, 0.48)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          transition: reduceMotion ? 'none' : 'transform 240ms ease, opacity 240ms ease',
        }}
      >
        {mobileLinks.map((link) => {
          const Icon = link.icon
          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.exact}
              aria-label={link.label}
              tabIndex={mobileNavHidden ? -1 : 0}
              className={({ isActive }) =>
                `relative flex h-[58px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-[1rem] px-0.5 text-[9px] font-bold transition-colors ${
                  isActive ? 'bg-brand/15 text-brand' : 'text-white/58 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="mobile-active-route"
                      initial={false}
                      transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute bottom-0 h-[2px] w-5 rounded-full bg-brand"
                      aria-hidden="true"
                    />
                  )}
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  <span className="max-w-full truncate">{link.label}</span>
                  {isActive && <span className="sr-only">, current page</span>}
                </>
              )}
            </NavLink>
          )
        })}
      </nav>
    </>
  )
}
