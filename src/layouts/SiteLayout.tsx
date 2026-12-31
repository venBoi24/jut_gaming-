import { Outlet, useLocation } from 'react-router-dom'
import { Suspense, useEffect, useRef, useState } from 'react'
import { Footer } from '../components/layout/Footer'
import { Navigation } from '../components/layout/Navigation'
import { ScrollScenes } from '../components/layout/ScrollScenes'
import { PageSkeleton } from '../components/ui/PageSkeleton'
import { useReducedMotion } from '../lib/motion'

export function SiteLayout() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const mainRef = useRef<HTMLElement>(null)
  const previousPathRef = useRef(location.pathname)
  const [routeLoading, setRouteLoading] = useState(false)

  useEffect(() => {
    if (previousPathRef.current === location.pathname) return

    previousPathRef.current = location.pathname
    const frame = window.requestAnimationFrame(() => mainRef.current?.focus())
    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname])

  useEffect(() => {
    if (!location.hash || routeLoading) return

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1))
      if (!target) return
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.hash, location.pathname, reduceMotion, routeLoading])

  return (
    <div className="min-h-screen bg-ink pb-3 text-white md:pb-0">
      <Navigation />
      <main
        ref={mainRef}
        tabIndex={-1}
        key={location.pathname}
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
          <ScrollScenes rootRef={mainRef} />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
