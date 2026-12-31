import { useCallback, useEffect, useRef, useState } from 'react'
import { loadTurnstile, type TurnstileRenderOptions } from '../../lib/turnstile'

const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY

export const verificationRequiredMessage = 'Complete the security verification, then try again.'

export function useTurnstile(
  action: TurnstileRenderOptions['action'],
  size: TurnstileRenderOptions['size'] | 'responsive' = 'flexible',
) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const [responsiveSize, setResponsiveSize] = useState<'normal' | 'compact' | null>(null)
  const [token, setToken] = useState('')
  const [problem, setProblem] = useState('')
  const [attempt, setAttempt] = useState(0)
  const generation = useRef(0)
  const renderSize = size === 'responsive' ? responsiveSize : size

  useEffect(() => {
    if (size !== 'responsive' || !container) return
    const updateSize = () => setResponsiveSize(container.clientWidth >= 300 ? 'normal' : 'compact')
    updateSize()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateSize)
      return () => window.removeEventListener('resize', updateSize)
    }
    const observer = new ResizeObserver(updateSize)
    observer.observe(container)
    return () => observer.disconnect()
  }, [container, size])

  useEffect(() => {
    setToken('')
    setProblem('')
    if (!container || !renderSize) return
    if (!siteKey) {
      setProblem('Security verification is not available right now.')
      return
    }
    let active = true
    const currentGeneration = ++generation.current
    const isCurrent = () => active && generation.current === currentGeneration
    let widgetId: string | null = null
    loadTurnstile().then((turnstile) => {
      if (!isCurrent()) return
      widgetId = turnstile.render(container, {
        sitekey: siteKey,
        action,
        theme: 'dark',
        size: renderSize,
        callback: (value) => {
          if (!isCurrent()) return
          setProblem('')
          setToken(value)
        },
        'error-callback': (code) => {
          if (!isCurrent()) return
          setToken('')
          const errorCode = /^\d{6}$/.test(code) ? ` (code ${code})` : ''
          setProblem(`Security verification failed${errorCode}. Check your connection or browser and retry.`)
        },
        'expired-callback': () => {
          if (!isCurrent()) return
          setToken('')
          setProblem('Security verification expired.')
        },
      })
    }).catch(() => {
      if (isCurrent()) setProblem('Security verification could not load. Check your connection.')
    })
    return () => {
      active = false
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [container, action, attempt, renderSize])

  // Tokens are single use, so a new widget is needed after every request.
  const reset = useCallback(() => {
    generation.current += 1
    setToken('')
    setAttempt((value) => value + 1)
  }, [])

  const widget = <div className="grid gap-2">
    <div ref={setContainer} className={renderSize === 'compact' ? 'min-h-[140px]' : 'min-h-[65px]'} />
    {problem && <p role="alert" className="text-sm text-red-300">{problem} <button type="button" onClick={reset} className="font-bold text-brand underline">Retry verification</button></p>}
  </div>

  return { token, reset, widget }
}
