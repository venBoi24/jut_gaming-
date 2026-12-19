import { Outlet, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Suspense, useEffect, useRef, useState } from 'react'
import { Footer } from '../components/layout/Footer'
import { Navigation } from '../components/layout/Navigation'
import { PageSkeleton } from '../components/ui/PageSkeleton'

export function SiteLayout() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const mainRef = useRef<HTMLElement>(null)
  const previousPathRef = useRef(location.pathname)
  const [routeLoading, setRouteLoading] = useState(false)

  useEffect(() => {
    if (previousPathRef.current === location.pathname) return

    previousPathRef.current = location.pathname
    window.requestAnimationFrame(() => mainRef.current?.focus())
  }, [location.pathname])

  useEffect(() => {
    if (!location.hash || routeLoading) return

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.hash, location.pathname, reduceMotion, routeLoading])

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
        <Suspense
          fallback={
            <PageSkeleton
              pathname={location.pathname}
              onLoadingChange={setRouteLoading}
            />
          }
        >
          <Outlet />
        </Suspense>
      </motion.main>
      <Footer />
    </div>
  )
}
