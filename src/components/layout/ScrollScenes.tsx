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
        motion: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        if (!context.conditions?.motion) return
        const mobile = Boolean(context.conditions.mobile)
        const cards = new Set<HTMLElement>()

        root.querySelectorAll<HTMLElement>('section article, section [data-reveal-card]').forEach((card) => {
          const parent = card.parentElement
          cards.add(parent?.childElementCount === 1 && parent.parentElement?.classList.contains('grid') ? parent : card)
        })

        const targets = new Set<HTMLElement>(cards)
        root.querySelectorAll<HTMLElement>('section h1, section h2, section h3, section p, section figure, section img').forEach((element) => {
          if (element.closest('article, [data-reveal-card], [aria-hidden="true"]')) return
          if (element.tagName === 'IMG' && element.closest('figure')) return
          targets.add(element)
        })

        const animations: Array<{ element: HTMLElement; tween: gsap.core.Tween }> = []
        targets.forEach((element) => {
          if (!element.getClientRects().length) return

          const isImage = element.tagName === 'IMG' || element.tagName === 'FIGURE'
          const siblings = element.parentElement
            ? Array.from(element.parentElement.children).filter((sibling) =>
              sibling instanceof HTMLElement && targets.has(sibling),
            )
            : []
          const delay = Math.min(Math.max(siblings.indexOf(element), 0), 2) * (mobile ? 0.035 : 0.065)
          const tween = gsap.fromTo(
            element,
            { opacity: 0, y: mobile ? 12 : 20, ...(isImage ? { scale: 1.025, clipPath: 'inset(0 3% 0 0)' } : {}) },
            {
              opacity: 1,
              y: 0,
              ...(isImage ? { scale: 1, clipPath: 'inset(0 0% 0 0)' } : {}),
              duration: mobile ? 0.38 : 0.5,
              delay,
              ease: 'power2.out',
              paused: true,
            },
          )
          animations.push({ element, tween })
          ScrollTrigger.create({
            trigger: element,
            start: 'top 95%',
            end: 'bottom top',
            onEnter: () => tween.play(),
            onLeave: () => tween.reverse(),
            onEnterBack: () => tween.play(),
            onLeaveBack: () => tween.reverse(),
          })
        })

        const revealFocusedContent = (event: FocusEvent) => {
          if (!(event.target instanceof Element)) return
          const focused = event.target
          animations.forEach(({ element, tween }) => {
            if (element.contains(focused) || focused.contains(element)) {
              tween.progress(1).pause()
            }
          })
        }
        root.addEventListener('focusin', revealFocusedContent)
        return () => root.removeEventListener('focusin', revealFocusedContent)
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
