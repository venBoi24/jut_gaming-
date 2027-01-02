import { useEffect, useState } from 'react'
import { useReducedMotion } from '../lib/motion'

export function useHeroSlideshow(slides: readonly string[], mediaQuery: string) {
  const reduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [visibleSlides, setVisibleSlides] = useState<number[]>([0])

  useEffect(() => {
    const query = window.matchMedia(mediaQuery)
    const update = () => setEnabled(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [mediaQuery])

  useEffect(() => {
    if (!enabled || reduceMotion) return

    let cancelled = false
    let frame = 0
    let timer = 0
    let image: HTMLImageElement | undefined
    const started = window.performance.now()
    const loadNext = (index: number, attempts: number) => {
      if (cancelled || attempts >= slides.length - 1) return

      image = new Image()
      image.onload = () => {
        if (cancelled) return
        setVisibleSlides((slides) => slides.includes(index) ? slides : [...slides, index])
        timer = window.setTimeout(() => {
          frame = window.requestAnimationFrame(() => {
            frame = window.requestAnimationFrame(() => setActiveSlide(index))
          })
        }, Math.max(0, 2000 - (window.performance.now() - started)))
      }
      image.onerror = () => {
        console.error(`Unable to load slideshow image: ${slides[index]}`)
        loadNext((index + 1) % slides.length, attempts + 1)
      }
      image.src = slides[index]
    }

    loadNext((activeSlide + 1) % slides.length, 0)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      window.cancelAnimationFrame(frame)
      if (image) {
        image.onload = null
        image.onerror = null
      }
    }
  }, [activeSlide, enabled, reduceMotion, slides])

  return { activeSlide, visibleSlides }
}
