import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { supabase } from './supabase'

type Section = 'home' | 'games' | 'setup' | 'store' | 'gameplay' | 'other'
type Device = 'mobile' | 'tablet' | 'desktop'
type Source = 'search' | 'social' | 'referral' | 'unattributed'

const visitorStorageKey = 'jut-analytics-visitor-v1'
const sessionStorageKey = 'jut-analytics-session-v1'
const sessionIdleMs = 30 * 60 * 1000
const productionSiteOrigin = import.meta.env.VITE_SITE_ORIGIN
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

async function recordPageView(path: string): Promise<void> {
  if (
    import.meta.env.DEV
    || !productionSiteOrigin
    || window.location.origin !== productionSiteOrigin
    || !shouldTrack(path)
  ) return

  const now = Date.now()
  const ids = browserIds(now)
  const section = pageSection(path)
  const { error } = await supabase.functions.invoke('track-page-view', {
    body: {
      visitorId: ids.visitorId,
      sessionId: ids.sessionId,
      pagePath: path,
      section,
      contentId: contentId(path, section),
      device: deviceCategory(),
      source: ids.source,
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
    void recordPageView(pagePath).catch(() => {
      console.warn('Page-view tracking is currently unavailable.')
    })
  }, [pathname])
  return null
}
