export type PageViewRouteMetadata = {
  section: string
  contentId: string | null
}

const publicStaticRoutes = new Map<string, PageViewRouteMetadata>([
  ['/', { section: 'home', contentId: null }],
  ['/about', { section: 'other', contentId: null }],
  ['/games', { section: 'games', contentId: null }],
  ['/gameplay', { section: 'gameplay', contentId: null }],
  ['/maps-mods', { section: 'other', contentId: null }],
  ['/setup', { section: 'setup', contentId: null }],
  ['/store', { section: 'store', contentId: null }],
  ['/contact', { section: 'other', contentId: null }],
  ['/info/contact', { section: 'other', contentId: null }],
  ['/info/privacy', { section: 'other', contentId: null }],
  ['/info/terms', { section: 'other', contentId: null }],
  ['/info/cookies', { section: 'other', contentId: null }],
  ['/info/account-data', { section: 'other', contentId: null }],
  ['/info/copyright', { section: 'other', contentId: null }],
])

export function productionTrackingOrigin(value: string): string {
  const trimmed = value.trim()
  const url = new URL(trimmed)
  const hostname = url.hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (
    url.protocol !== 'https:'
    || url.pathname !== '/'
    || url.search
    || url.hash
    || url.origin !== trimmed.replace(/\/+$/, '')
    || hostname === 'localhost'
    || hostname.endsWith('.localhost')
    || /^127(?:\.\d{1,3}){3}$/.test(hostname)
    || hostname === '::1'
  ) {
    throw new Error('SITE_ORIGIN must be a canonical HTTPS production origin.')
  }
  return url.origin
}

export function isAllowedTrackingOrigin(
  origin: string | null,
  productionOrigin: string,
): boolean {
  return origin !== null && origin === productionOrigin
}

export function publicPageMetadata(pagePath: string): PageViewRouteMetadata | null {
  const staticRoute = publicStaticRoutes.get(pagePath)
  if (staticRoute) return staticRoute

  const gameMatch = pagePath.match(/^\/games\/([a-zA-Z0-9_-]{1,160})$/)
  if (gameMatch) return { section: 'games', contentId: gameMatch[1] }

  const productMatch = pagePath.match(/^\/store\/product\/([a-zA-Z0-9_-]{1,160})$/)
  if (productMatch) return { section: 'store', contentId: productMatch[1] }

  const categoryMatch = pagePath.match(/^\/store\/([a-zA-Z0-9_-]{1,160})$/)
  if (categoryMatch) return { section: 'store', contentId: null }

  return null
}

export function isValidPublicPageView(
  pagePath: string,
  section: unknown,
  contentId: unknown,
): boolean {
  const metadata = publicPageMetadata(pagePath)
  return metadata !== null
    && section === metadata.section
    && contentId === metadata.contentId
}
