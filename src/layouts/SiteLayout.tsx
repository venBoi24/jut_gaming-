import { Outlet, useLocation } from 'react-router-dom'
import { Suspense, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { Footer } from '../components/layout/Footer'
import { Navigation } from '../components/layout/Navigation'
import { ScrollScenes } from '../components/layout/ScrollScenes'
import { PageSkeleton } from '../components/ui/PageSkeleton'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useReducedMotion } from '../lib/motion'

export function SiteLayout() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const mainRef = useRef<HTMLElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const previousPathRef = useRef(location.pathname)
  const [routeLoading, setRouteLoading] = useState(false)

  useEffect(() => {
    if (reduceMotion) return

    const lenis = new Lenis({
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
      anchors: true,
      stopInertiaOnNavigate: true,
    })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduceMotion])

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
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { immediate: true })
      } else {
        target.scrollIntoView({ behavior: 'auto', block: 'start' })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.hash, location.pathname, reduceMotion, routeLoading])

  return (
    <div className="min-h-screen bg-ink text-white">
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
