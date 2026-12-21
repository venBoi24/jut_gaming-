import { useLayoutEffect, type RefObject } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../../lib/gsap'

type ScrollScenesProps = {
  rootRef: RefObject<HTMLElement>
}

export function ScrollScenes({ rootRef }: ScrollScenesProps) {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const media = gsap.matchMedia(root)
    media.add(
      {
        mobile: '(max-width: 767px)',
        desktop: '(min-width: 768px)',
        tall: '(min-height: 480px)',
        motion: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        if (!context.conditions?.motion) return
        const mobile = Boolean(context.conditions.mobile)

        root.querySelectorAll<HTMLElement>('h1, h2').forEach((heading) => {
          if (heading.closest('.hero-cinematic, [data-scroll-story]')) return
          gsap.fromTo(heading, { y: mobile ? 4 : 8 }, {
            y: mobile ? -4 : -8,
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
        })

        root.querySelectorAll<HTMLElement>('[data-scroll-media]').forEach((layer) => {
          const frame = layer.parentElement
          if (!frame) return
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          timeline.fromTo(layer,
            { yPercent: mobile ? -1 : -2, scale: mobile ? 1.025 : 1.05 },
            { yPercent: mobile ? 1 : 2, scale: mobile ? 1.025 : 1.05, ease: 'none', duration: 1 },
            0,
          )
          timeline.fromTo(layer,
            { clipPath: `inset(0 ${mobile ? 2 : 4}% 0 0)` },
            { clipPath: 'inset(0 0% 0 0)', ease: 'none', duration: 0.35 },
            0,
          )
        })

        root.querySelectorAll<HTMLElement>('section.hero-fallback > div[aria-hidden="true"] > div').forEach((layer, index) => {
          const section = layer.closest('section')
          if (!section) return
          gsap.fromTo(layer, { y: 0 }, {
            y: (index % 2 === 0 ? -1 : 1) * (mobile ? 12 : 28),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
        })

        root.querySelectorAll<HTMLElement>('[data-scroll-backdrop]').forEach((layer) => {
          const frame = layer.parentElement
          if (!frame) return
          gsap.fromTo(layer, { yPercent: -1, scale: 1.04 }, {
            yPercent: 1,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          })
        })

        root.querySelectorAll<HTMLElement>('[data-scroll-story]').forEach((story) => {
          if (!context.conditions?.tall) return
          if (story.getBoundingClientRect().height > window.innerHeight - 170) return
          ScrollTrigger.create({
            trigger: story,
            pin: true,
            start: 'top 110px',
            end: `+=${mobile ? 80 : 160}`,
            invalidateOnRefresh: true,
          })
        })
      },
    )

    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      window.cancelAnimationFrame(frame)
      media.revert()
      ScrollTrigger.refresh()
    }
  }, [pathname, rootRef])

  return null
}
