import { Outlet } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { Footer } from '../components/layout/Footer'
import { Navigation } from '../components/layout/Navigation'

export function SiteLayout() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const mainRef = useRef<HTMLElement>(null)
  const previousPathRef = useRef(location.pathname)

  useEffect(() => {
    if (previousPathRef.current === location.pathname) return

    previousPathRef.current = location.pathname
    window.requestAnimationFrame(() => mainRef.current?.focus())
  }, [location.pathname])

  useEffect(() => {
    if (!location.hash) return

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.hash, location.pathname, reduceMotion])

  return (
    <div className="min-h-screen bg-ink text-white">
      <Navigation />
      <motion.main
        ref={mainRef}
        tabIndex={-1}
        key={location.pathname}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="pb-[calc(7rem+env(safe-area-inset-bottom))] md:pb-0"
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  )
}
