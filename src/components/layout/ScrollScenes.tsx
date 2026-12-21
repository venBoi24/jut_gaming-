import { useLayoutEffect, type RefObject } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../../lib/gsap'

type ScrollScenesProps = {
  rootRef: RefObject<HTMLElement>
}

type RevealVariant = 'up' | 'left' | 'right' | 'image' | 'scale'

type RevealAnimation = {
  variant: RevealVariant
  tween: gsap.core.Tween
  context: ReturnType<typeof gsap.context>
}

function getVariant(element: HTMLElement): RevealVariant {
  const variant = element.dataset.reveal
  if (variant === 'up' || variant === 'left' || variant === 'right' || variant === 'image' || variant === 'scale') {
    return variant
  }
  return element.tagName === 'IMG' || element.tagName === 'FIGURE' ? 'image' : 'up'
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
        const animations = new Map<HTMLElement, RevealAnimation>()

        const reconcile = () => {
          const targets = new Set<HTMLElement>()
          root.querySelectorAll<HTMLElement>('section article, section [data-reveal-card]').forEach((card) => {
            if (card.parentElement?.closest('[data-reveal], [data-reveal-stagger] > *')) return
            const parent = card.parentElement
            targets.add(!card.hasAttribute('data-reveal') && parent?.childElementCount === 1 && parent.parentElement?.classList.contains('grid') ? parent : card)
          })
          root.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
            Array.from(group.children).forEach((child) => {
              if (child instanceof HTMLElement) targets.add(child)
            })
          })
          root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => targets.add(element))
          root.querySelectorAll<HTMLElement>('section h1, section h2, section h3, section p, section figure, section img').forEach((element) => {
            if (element.closest('article, [data-reveal-card], [data-reveal], [data-reveal-stagger] > *, [aria-hidden="true"]')) return
            if (element.tagName === 'IMG' && element.closest('figure')) return
            targets.add(element)
          })

          targets.forEach((element) => {
            if (element.closest('[data-reveal="none"], [aria-hidden="true"]') || !element.getClientRects().length) {
              targets.delete(element)
            }
          })

          animations.forEach((animation, element) => {
            if (!targets.has(element) || animation.variant !== getVariant(element)) {
              animation.context.revert()
              animations.delete(element)
            }
          })

          targets.forEach((element) => {
            if (animations.has(element)) return

            const variant = getVariant(element)
            const distance = mobile ? 12 : 20
            const siblings = element.parentElement
              ? Array.from(element.parentElement.children).filter((sibling) =>
                sibling instanceof HTMLElement && targets.has(sibling),
              )
              : []
            const delay = Math.min(Math.max(siblings.indexOf(element), 0), 2) * (mobile ? 0.035 : 0.065)
            const from = {
              opacity: 0,
              ...(variant === 'left' || variant === 'right'
                ? { x: variant === 'left' ? -distance : distance }
                : { y: distance }),
              ...(variant === 'image' ? { scale: 1.025, clipPath: 'inset(0 3% 0 0)' } : {}),
              ...(variant === 'scale' ? { scale: 0.975 } : {}),
            }
            const to = {
              opacity: 1,
              ...(variant === 'left' || variant === 'right' ? { x: 0 } : { y: 0 }),
              ...(variant === 'image' ? { scale: 1, clipPath: 'inset(0 0% 0 0)' } : {}),
              ...(variant === 'scale' ? { scale: 1 } : {}),
              duration: mobile ? 0.38 : 0.5,
              delay,
              ease: 'power2.out',
              paused: true,
            }
            let tween: gsap.core.Tween | undefined
            const revealContext = gsap.context(() => {
              const revealTween = gsap.fromTo(element, from, to)
              tween = revealTween
              ScrollTrigger.create({
                trigger: element,
                start: 'top 95%',
                end: 'bottom top',
                onEnter: () => revealTween.play(),
                onLeave: () => revealTween.reverse(),
                onEnterBack: () => revealTween.play(),
                onLeaveBack: () => revealTween.reverse(),
              })
            }, root)
            if (!tween) throw new Error('Failed to initialize scroll reveal')
            animations.set(element, { variant, tween, context: revealContext })
          })
        }

        let frame = 0
        const scheduleReconcile = () => {
          if (frame) return
          frame = window.requestAnimationFrame(() => {
            frame = 0
            reconcile()
            ScrollTrigger.refresh()
          })
        }
        reconcile()
        const observer = new MutationObserver(scheduleReconcile)
        observer.observe(root, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'hidden', 'aria-hidden', 'data-reveal', 'data-reveal-card', 'data-reveal-stagger'],
        })

        const revealFocusedContent = (event: FocusEvent) => {
          if (!(event.target instanceof Element)) return
          const focused = event.target
          animations.forEach(({ tween }, element) => {
            if (element.contains(focused) || (focused !== root && focused.contains(element))) {
              tween.progress(1).pause()
            }
          })
        }
        root.addEventListener('focusin', revealFocusedContent)
        return () => {
          observer.disconnect()
          window.cancelAnimationFrame(frame)
          root.removeEventListener('focusin', revealFocusedContent)
          animations.forEach(({ context: revealContext }) => revealContext.revert())
          animations.clear()
        }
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
