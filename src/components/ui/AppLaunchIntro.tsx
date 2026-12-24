import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../lib/motion'
import logoDrawing from '../../assets/branding/jut-gaming-logo-draw.svg?raw'

interface AppLaunchIntroProps {
  onComplete: () => void
}

export function AppLaunchIntro({ onComplete }: AppLaunchIntroProps) {
  const introRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const intro = introRef.current
    if (!intro) return

    let completed = false
    const finish = () => {
      if (completed) return
      completed = true
      onComplete()
    }
    const fallback = window.setTimeout(finish, 6000)
    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(intro.querySelectorAll('.logo-fill'), { attr: { 'fill-opacity': 1 } })
        gsap.to(intro, { autoAlpha: 0, duration: 0.35, delay: 0.1, onComplete: finish })
        return
      }

      const paths = gsap.utils.toArray<SVGPathElement>('.launch-logo .logo-strokes path')
      paths.forEach((path) => {
        const length = path.getTotalLength()
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
      })
      const fills = gsap.utils.toArray<SVGGElement>('.launch-logo .logo-fill')
      gsap.set(fills, { attr: { 'fill-opacity': 0 } })

      const timeline = gsap.timeline({ onComplete: finish })
      timeline.to('#emblem-strokes path', {
        strokeDashoffset: 0,
        duration: 0.58,
        ease: 'power1.inOut',
        stagger: 0.12,
      })
      gsap.utils.toArray<SVGGElement>('#wordmark-strokes .wordmark-letter').forEach((letter) => {
        timeline.to(letter.querySelectorAll('path'), {
          strokeDashoffset: 0,
          duration: 0.22,
          ease: 'power1.inOut',
          stagger: 0.14,
        }, '-=0.08')
      })
      timeline
        .to('#underline-strokes path', { strokeDashoffset: 0, duration: 0.48, ease: 'power1.inOut' }, '-=0.08')
        .to(fills, { attr: { 'fill-opacity': 1 }, duration: 0.6, ease: 'power1.out' })
        .to(intro, { autoAlpha: 0, scale: 1.02, duration: 0.65, ease: 'power2.inOut' }, '+=0.2')
    }, intro)

    return () => {
      window.clearTimeout(fallback)
      context.revert()
    }
  }, [onComplete, reduceMotion])

  return (
    <div ref={introRef} className="app-launch-intro" role="dialog" aria-modal="true" aria-label="JUT Gaming launch">
      <div className="launch-logo" dangerouslySetInnerHTML={{ __html: logoDrawing }} />
    </div>
  )
}
