import { useCallback, useEffect, useState } from 'react'
import { loadTurnstile, type TurnstileRenderOptions } from '../../lib/turnstile'

// Cloudflare's public always-pass test key, used only by local development builds.
const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY
  || (import.meta.env.DEV ? '1x00000000000000000000AA' : '')

export const verificationRequiredMessage = 'Complete the security verification, then try again.'

export function useTurnstile(action: TurnstileRenderOptions['action']) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const [token, setToken] = useState('')
  const [problem, setProblem] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    setToken('')
    setProblem('')
    if (!container) return
    if (!siteKey) {
      setProblem('Security verification is not available right now.')
      return
    }
    let active = true
    let widgetId: string | null = null
    loadTurnstile().then((turnstile) => {
      if (!active) return
      widgetId = turnstile.render(container, {
        sitekey: siteKey,
        action,
        theme: 'dark',
        size: 'flexible',
        callback: (value) => {
          if (!active) return
          setProblem('')
          setToken(value)
        },
        'error-callback': () => {
          if (!active) return
          setToken('')
          setProblem('Security verification failed.')
        },
        'expired-callback': () => {
          if (!active) return
          setToken('')
          setProblem('Security verification expired.')
        },
      })
    }).catch(() => {
      if (active) setProblem('Security verification could not load. Check your connection.')
    })
    return () => {
      active = false
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [container, action, attempt])

  // Tokens are single use, so a new widget is needed after every request.
  const reset = useCallback(() => {
    setToken('')
    setAttempt((value) => value + 1)
  }, [])

  const widget = <div className="grid gap-2">
    <div ref={setContainer} className="min-h-[65px]" />
    {problem && <p role="alert" className="text-sm text-red-300">{problem} <button type="button" onClick={reset} className="font-bold text-brand underline">Retry verification</button></p>}
  </div>

  return { token, reset, widget }
}
