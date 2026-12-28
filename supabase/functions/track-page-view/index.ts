import {
  adminClient,
  corsHeaders,
  jsonResponse,
  readJson,
  RequestError,
} from '../_shared/admin.ts'
import {
  isAllowedTrackingOrigin,
  isValidPublicPageView,
  productionTrackingOrigin,
} from '../_shared/page-view-validation.ts'
import {
  isTurnstileToken,
  verifyTurnstileToken,
} from '../_shared/turnstile.ts'

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const rateWindowMs = 60_000
const maxEventsPerSessionPerWindow = 60
const sessionRequests = new Map<string, { startedAt: number; count: number }>()
const siteOriginValue = Deno.env.get('SITE_ORIGIN')
if (!siteOriginValue) throw new Error('Page-view tracking requires the production SITE_ORIGIN.')
const productionOrigin = productionTrackingOrigin(siteOriginValue)
const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY')
if (!turnstileSecret) throw new Error('Page-view tracking requires TURNSTILE_SECRET_KEY.')
const productionHostname = new URL(productionOrigin).hostname

function enumValue<T extends string>(
  value: unknown,
  allowed: readonly T[],
): value is T {
  return typeof value === 'string' && allowed.includes(value as T)
}

Deno.serve(async (request) => {
  const origin = request.headers.get('origin')
  try {
    if (!isAllowedTrackingOrigin(origin, productionOrigin)) {
      throw new RequestError('Origin is not an allowed production site.', 403)
    }
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) })
    }
    if (request.method !== 'POST') {
      throw new RequestError('Method not allowed.', 405)
    }

    const body = await readJson(request)
    if (
      typeof body.visitorId !== 'string'
      || !uuidPattern.test(body.visitorId)
      || typeof body.sessionId !== 'string'
      || !uuidPattern.test(body.sessionId)
      || typeof body.pagePath !== 'string'
      || body.pagePath.length > 512
      || !body.pagePath.startsWith('/')
      || body.pagePath.startsWith('//')
      || body.pagePath.includes('\\')
      || body.pagePath.includes('?')
      || !isTurnstileToken(body.turnstileToken)
      || !enumValue(body.section, ['home', 'games', 'setup', 'store', 'gameplay', 'other'])
      || !enumValue(body.device, ['mobile', 'tablet', 'desktop'])
      || !enumValue(body.source, ['search', 'social', 'referral', 'unattributed'])
      || (
        body.contentId !== null
        && body.contentId !== undefined
        && (typeof body.contentId !== 'string' || body.contentId.length > 160)
      )
    ) {
      throw new RequestError('Invalid page-view event.', 400)
    }

    if (!isValidPublicPageView(body.pagePath, body.section, body.contentId)) {
      throw new RequestError('Page-view event does not match a public JUT GAMING route.', 400)
    }

    let challengeVerified: boolean
    try {
      challengeVerified = await verifyTurnstileToken(
        body.turnstileToken,
        turnstileSecret,
        productionHostname,
      )
    } catch {
      console.error('Page-view challenge verification failed.')
      throw new RequestError('Page-view verification is unavailable.', 503)
    }
    if (!challengeVerified) {
      throw new RequestError('Page-view challenge was rejected.', 403)
    }

    const now = Date.now()
    const rate = sessionRequests.get(body.sessionId)
    if (!rate || now - rate.startedAt >= rateWindowMs) {
      sessionRequests.set(body.sessionId, { startedAt: now, count: 1 })
    } else if (rate.count >= maxEventsPerSessionPerWindow) {
      throw new RequestError('Page-view rate limit exceeded.', 429)
    } else {
      rate.count += 1
    }

    if (sessionRequests.size > 10_000) {
      for (const [sessionId, session] of sessionRequests) {
        if (now - session.startedAt >= rateWindowMs) sessionRequests.delete(sessionId)
      }
    }

    const eventMinute = new Date(
      Math.floor(now / rateWindowMs) * rateWindowMs,
    ).toISOString()
    const { error } = await adminClient
      .from('analytics_events')
      .upsert(
        {
          visitor_id: body.visitorId,
          session_id: body.sessionId,
          page_path: body.pagePath,
          section: body.section,
          content_id: body.contentId ?? null,
          device: body.device,
          source: body.source,
          event_minute: eventMinute,
        },
        {
          onConflict: 'session_id,page_path,event_minute',
          ignoreDuplicates: true,
        },
      )

    if (error) {
      console.error('Page-view event write failed.')
      throw new RequestError('Unable to record this page view.', 503)
    }

    return jsonResponse({ recorded: true }, 202, origin)
  } catch (error) {
    if (error instanceof RequestError) {
      return jsonResponse({ error: error.message }, error.status, origin)
    }
    console.error('Page-view endpoint failed.')
    return jsonResponse({ error: 'Unable to record this page view.' }, 500, origin)
  }
})
