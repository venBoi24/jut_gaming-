import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { supabase } from './supabase'
import { isRetryableTurnstileError } from './turnstile-errors'

type Section = 'home' | 'games' | 'setup' | 'store' | 'gameplay' | 'other'
type Device = 'mobile' | 'tablet' | 'desktop'
type Source = 'search' | 'social' | 'referral' | 'unattributed'

type TurnstileRenderOptions = {
  sitekey: string
  action: 'page_view'
  execution: 'execute'
  appearance: 'interaction-only'
  retry: 'auto'
  'retry-interval': number
  callback: (token: string) => void
  'error-callback': (errorCode: string) => void
  'expired-callback': () => void
}

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string
  execute: (widgetId: string) => void
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const visitorStorageKey = 'jut-analytics-visitor-v1'
const sessionStorageKey = 'jut-analytics-session-v1'
const sessionIdleMs = 30 * 60 * 1000
const productionSiteOrigin = import.meta.env.VITE_SITE_ORIGIN
const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const publicStaticPaths = new Set([
  '/',
  '/about',
  '/games',
  '/gameplay',
  '/maps-mods',
  '/setup',
  '/store',
  '/contact',
  '/info/contact',
  '/info/privacy',
  '/info/terms',
  '/info/cookies',
  '/info/account-data',
  '/info/copyright',
])

function isSource(value: unknown): value is Source {
  return value === 'search'
    || value === 'social'
    || value === 'referral'
    || value === 'unattributed'
}

let memoryVisitorId: string | null = null
let memorySessionId: string | null = null
let memorySessionSource: Source = 'unattributed'
let memoryLastSeen = 0
let warnedStorageUnavailable = false
let warnedTurnstileUnavailable = false
let turnstileLoader: Promise<TurnstileApi> | null = null

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  if (turnstileLoader) return turnstileLoader

  turnstileLoader = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true
    script.defer = true
    script.onload = () => {
      if (window.turnstile) {
        resolve(window.turnstile)
      } else {
        turnstileLoader = null
        script.remove()
        reject(new Error('Turnstile did not initialize.'))
      }
    }
    script.onerror = () => {
      turnstileLoader = null
      script.remove()
      reject(new Error('Turnstile could not be loaded.'))
    }
    document.head.append(script)
  })
  return turnstileLoader
}

async function requestTurnstileToken(siteKey: string, signal: AbortSignal): Promise<string> {
  const turnstile = await loadTurnstile()
  signal.throwIfAborted()
  const container = document.createElement('div')
  container.style.position = 'fixed'
  container.style.right = '16px'
  container.style.bottom = '16px'
  container.style.zIndex = '10000'
  document.body.append(container)

  return new Promise((resolve, reject) => {
    let widgetId: string | null = null
    let settled = false
    let lastErrorCode = ''
    const timeout = window.setTimeout(() => {
      const detail = /^\d{6}$/.test(lastErrorCode) ? ` (${lastErrorCode})` : ''
      fail(new Error(`Turnstile challenge timed out${detail}.`))
    }, 120_000)

    const cleanup = () => {
      window.clearTimeout(timeout)
      signal.removeEventListener('abort', cancel)
      if (widgetId) turnstile.remove(widgetId)
      container.remove()
    }
    const fail = (error: Error) => {
      if (settled) return
      settled = true
      try {
        cleanup()
        reject(error)
      } catch (cleanupError) {
        reject(cleanupError)
      }
    }
    const succeed = (token: string) => {
      if (settled) return
      settled = true
      try {
        cleanup()
        resolve(token)
      } catch (error) {
        reject(error)
      }
    }
    const cancel = () => fail(new Error('Turnstile challenge cancelled.'))
    signal.addEventListener('abort', cancel)

    try {
      widgetId = turnstile.render(container, {
        sitekey: siteKey,
        action: 'page_view',
        execution: 'execute',
        appearance: 'interaction-only',
        retry: 'auto',
        'retry-interval': 8000,
        callback: succeed,
        'error-callback': (errorCode) => {
          lastErrorCode = errorCode
          if (!isRetryableTurnstileError(errorCode)) {
            fail(new Error('Turnstile challenge could not be completed.'))
          }
        },
        'expired-callback': () => fail(new Error('Turnstile challenge expired.')),
      })
      turnstile.execute(widgetId)
    } catch (error) {
      fail(error instanceof Error ? error : new Error('Turnstile challenge failed.'))
    }
  })
}

function createId(): string {
  return crypto.randomUUID()
}

function browserIds(now: number): { visitorId: string; sessionId: string; source: Source } {
  try {
    let visitorId = sessionStorage.getItem(visitorStorageKey)
    if (!visitorId || !uuidPattern.test(visitorId)) {
      visitorId = createId()
      sessionStorage.setItem(visitorStorageKey, visitorId)
    }

    let sessionId = ''
    let source: Source = 'unattributed'
    const savedSession = sessionStorage.getItem(sessionStorageKey)
    if (savedSession) {
      try {
        const parsed: unknown = JSON.parse(savedSession)
        if (
          parsed
          && typeof parsed === 'object'
          && 'id' in parsed
          && 'lastSeen' in parsed
          && typeof parsed.id === 'string'
          && uuidPattern.test(parsed.id)
          && typeof parsed.lastSeen === 'number'
          && now - parsed.lastSeen < sessionIdleMs
        ) {
          sessionId = parsed.id
          if ('source' in parsed && isSource(parsed.source)) source = parsed.source
        }
      } catch (error) {
        if (!(error instanceof SyntaxError)) throw error
      }
    }

    if (!sessionId) {
      sessionId = createId()
      source = trafficSource()
    }
    sessionStorage.setItem(sessionStorageKey, JSON.stringify({ id: sessionId, lastSeen: now, source }))
    return { visitorId, sessionId, source }
  } catch (error) {
    if (!warnedStorageUnavailable) {
      console.warn('Analytics identifiers are limited to this page because session storage is unavailable.')
      warnedStorageUnavailable = true
    }
    if (!memoryVisitorId) memoryVisitorId = createId()
    if (!memorySessionId || now - memoryLastSeen >= sessionIdleMs) {
      memorySessionId = createId()
      memorySessionSource = trafficSource()
    }
    memoryLastSeen = now
    return { visitorId: memoryVisitorId, sessionId: memorySessionId, source: memorySessionSource }
  }
}

function pageSection(path: string): Section {
  if (path === '/') return 'home'
  if (path === '/games' || path.startsWith('/games/')) return 'games'
  if (path === '/setup' || path.startsWith('/setup/')) return 'setup'
  if (path === '/store' || path.startsWith('/store/')) return 'store'
  if (path === '/gameplay' || path.startsWith('/gameplay/')) return 'gameplay'
  return 'other'
}

function contentId(path: string, section: Section): string | null {
  const segments = path.split('/').filter(Boolean)
  if (section === 'games' && segments.length > 1) return segments[1]
  if (section === 'store' && segments[0] === 'store' && segments[1] === 'product') {
    return segments[2] ?? null
  }
  if (section === 'setup' && segments.length > 1) return segments[1]
  if (section === 'gameplay' && segments.length > 1) return segments[1]
  return null
}

function deviceCategory(): Device {
  const agent = navigator.userAgent.toLowerCase()
  if (/ipad|tablet|kindle|silk|playbook/.test(agent) || /android(?!.*mobile)/.test(agent)) {
    return 'tablet'
  }
  if (/mobi|iphone|ipod|android/.test(agent)) return 'mobile'
  return 'desktop'
}

function trafficSource(): Source {
  if (!document.referrer) return 'unattributed'
  try {
    const host = new URL(document.referrer).hostname.toLowerCase()
    if (!host || host === window.location.hostname) return 'unattributed'
    if (/google\.|bing\.|duckduckgo\.|yahoo\.|baidu\./.test(host)) return 'search'
    if (/facebook\.|instagram\.|tiktok\.|youtube\.|x\.com$|twitter\.|linkedin\./.test(host)) {
      return 'social'
    }
    return 'referral'
  } catch (error) {
    if (!(error instanceof TypeError)) throw error
    return 'unattributed'
  }
}

function shouldTrack(path: string): boolean {
  return publicStaticPaths.has(path)
    || /^\/games\/[a-zA-Z0-9_-]{1,160}$/.test(path)
    || /^\/store\/product\/[a-zA-Z0-9_-]{1,160}$/.test(path)
    || /^\/store\/[a-zA-Z0-9_-]{1,160}$/.test(path)
}

async function recordPageView(path: string, signal: AbortSignal): Promise<void> {
  if (
    import.meta.env.DEV
    || !productionSiteOrigin
    || window.location.origin !== productionSiteOrigin
    || !shouldTrack(path)
  ) return

  if (!turnstileSiteKey) {
    if (!warnedTurnstileUnavailable) {
      console.warn('Page-view tracking is unavailable because its verification challenge is not configured.')
      warnedTurnstileUnavailable = true
    }
    return
  }

  const now = Date.now()
  const ids = browserIds(now)
  const section = pageSection(path)
  const turnstileToken = await requestTurnstileToken(turnstileSiteKey, signal)
  const { error } = await supabase.functions.invoke('track-page-view', {
    body: {
      visitorId: ids.visitorId,
      sessionId: ids.sessionId,
      pagePath: path,
      section,
      contentId: contentId(path, section),
      device: deviceCategory(),
      source: ids.source,
      turnstileToken,
    },
  })

  if (error) {
    console.warn('Page-view tracking is currently unavailable.')
  }
}

export function PageViewTracker() {
  const { pathname } = useLocation()
  useEffect(() => {
    const pagePath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    const controller = new AbortController()
    void recordPageView(pagePath, controller.signal).catch(() => {
      if (!controller.signal.aborted) console.warn('Page-view tracking is currently unavailable.')
    })
    return () => controller.abort()
  }, [pathname])
  return null
}
