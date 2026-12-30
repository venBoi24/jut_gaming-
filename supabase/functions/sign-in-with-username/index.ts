import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { isTurnstileToken, verifyTurnstileToken } from '../_shared/turnstile.ts'

const allowedOrigin = Deno.env.get('SITE_ORIGIN') ?? 'http://localhost:5173'
const corsHeaders = {
  'Access-Control-Allow-Origin': allowedOrigin,
  'Vary': 'Origin',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const attempts = new Map<string, { count: number; resetAt: number }>()
const maxBodyBytes = 16 * 1024
const windowMs = 60_000
const maxAttempts = 10

const jsonResponse = (body: { error: string } | { session: unknown }, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders })
  if (request.method !== 'POST') return jsonResponse({ error: 'Invalid credentials.' }, 405)

  const address = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const now = Date.now()
  const current = attempts.get(address)
  if (!current || current.resetAt <= now) {
    attempts.set(address, { count: 1, resetAt: now + windowMs })
  } else if (current.count >= maxAttempts) {
    return jsonResponse({ error: 'Too many attempts. Try again later.' }, 429)
  } else {
    current.count += 1
  }

  try {
    const contentLength = Number(request.headers.get('content-length') ?? 0)
    if (contentLength > maxBodyBytes) return jsonResponse({ error: 'Invalid credentials.' }, 400)
    const body = await request.text()
    if (new TextEncoder().encode(body).byteLength > maxBodyBytes) return jsonResponse({ error: 'Invalid credentials.' }, 400)
    const { username, password, captchaToken } = JSON.parse(body)
    if (typeof username !== 'string' || typeof password !== 'string') {
      return jsonResponse({ error: 'Invalid credentials.' }, 400)
    }
    const normalizedUsername = username.trim().toLowerCase()
    if (!/^[a-z0-9_]{3,5}$/.test(normalizedUsername) || password.length < 1 || password.length > 256) {
      return jsonResponse({ error: 'Invalid credentials.' }, 401)
    }
    // The service-role sign-in below skips Supabase CAPTCHA, so verify here.
    if (!isTurnstileToken(captchaToken)) return jsonResponse({ error: 'Verification failed.' }, 403)
    const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY')
    if (!turnstileSecret) return jsonResponse({ error: 'Verification unavailable.' }, 503)
    let verified: boolean
    try {
      verified = await verifyTurnstileToken(captchaToken, turnstileSecret, new URL(allowedOrigin).hostname, fetch, 'sign_in')
    } catch {
      return jsonResponse({ error: 'Verification unavailable.' }, 503)
    }
    if (!verified) return jsonResponse({ error: 'Verification failed.' }, 403)
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (!supabaseUrl || !serviceRoleKey) return jsonResponse({ error: 'Invalid credentials.' }, 401)
    const admin = createClient(supabaseUrl, serviceRoleKey)
    const { data: profile } = await admin.from('profiles').select('id').eq('username', normalizedUsername).maybeSingle()
    if (!profile) return jsonResponse({ error: 'Invalid credentials.' }, 401)
    const { data: user } = await admin.auth.admin.getUserById(profile.id)
    const email = user.user?.email
    if (!email) return jsonResponse({ error: 'Invalid credentials.' }, 401)
    const { data, error } = await admin.auth.signInWithPassword({ email, password })
    if (error || !data.session) return jsonResponse({ error: 'Invalid credentials.' }, 401)
    return jsonResponse({ session: data.session }, 200)
  } catch {
    return jsonResponse({ error: 'Invalid credentials.' }, 401)
  }
})
