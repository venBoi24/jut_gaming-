import { createClient, type User } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')
const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error('Supabase Edge Function credentials are not configured.')
}

export const adminClient = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})

const configuredOrigins = (Deno.env.get('ALLOWED_ORIGINS') ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

const allowedOrigins = new Set([
  'https://jutgaming.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  ...configuredOrigins,
])

export class RequestError extends Error {
  constructor(message: string, readonly status: number) {
    super(message)
  }
}

export function corsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Cache-Control': 'no-store',
    'Vary': 'Origin',
  }

  if (origin && allowedOrigins.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
  }

  return headers
}

export function assertAllowedOrigin(origin: string | null): void {
  if (origin && !allowedOrigins.has(origin)) {
    throw new RequestError('Origin is not allowed.', 403)
  }
}

export function jsonResponse(
  body: unknown,
  status: number,
  origin: string | null,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), 'Content-Type': 'application/json' },
  })
}

export async function readJson(request: Request): Promise<Record<string, unknown>> {
  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > 16_384) {
    throw new RequestError('Request body is too large.', 413)
  }

  let raw: string
  try {
    raw = await request.text()
  } catch {
    throw new RequestError('Unable to read request body.', 400)
  }

  if (new TextEncoder().encode(raw).byteLength > 16_384) {
    throw new RequestError('Request body is too large.', 413)
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new RequestError('Request body must be a JSON object.', 400)
    }
    return parsed as Record<string, unknown>
  } catch (error) {
    if (error instanceof RequestError) throw error
    throw new RequestError('Request body must be valid JSON.', 400)
  }
}

export async function requireAdmin(request: Request): Promise<User> {
  const authorization = request.headers.get('authorization') ?? ''
  const match = authorization.match(/^Bearer\s+(.+)$/i)
  if (!match) throw new RequestError('Admin authentication is required.', 401)

  const { data, error } = await adminClient.auth.getUser(match[1])
  if (error || !data.user) {
    throw new RequestError('Admin authentication is required.', 401)
  }

  const user = data.user
  if (user.app_metadata?.role !== 'admin') {
    throw new RequestError('Admin access is required.', 403)
  }

  const { data: identity, error: identityError } = await adminClient
    .from('admin_identity')
    .select('user_id')
    .eq('singleton', true)
    .maybeSingle()

  if (identityError) {
    console.error('Admin identity verification failed.')
    throw new RequestError('Admin authorization is temporarily unavailable.', 503)
  }
  if (!identity || identity.user_id !== user.id) {
    throw new RequestError('Admin access is required.', 403)
  }

  const banUntil = user.banned_until ? Date.parse(user.banned_until) : 0
  if (
    user.app_metadata?.account_suspended === true
    || (user.banned_until && (!Number.isFinite(banUntil) || banUntil > Date.now()))
  ) {
    throw new RequestError('This account is suspended.', 403)
  }

  const { data: suspension, error: statusError } = await adminClient
    .from('admin_account_status')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (statusError) {
    console.error('Admin account status verification failed.')
    throw new RequestError('Admin authorization is temporarily unavailable.', 503)
  }
  if (suspension) {
    throw new RequestError('This account is suspended.', 403)
  }

  return user
}

export async function insertActivity(
  actorId: string,
  action: string,
  targetUserId: string | null,
  result: 'pending' | 'success' | 'failure',
  metadata: Record<string, string | number | boolean | null> = {},
): Promise<string> {
  const { data, error } = await adminClient
    .from('admin_activity_logs')
    .insert({
      actor_id: actorId,
      actor_role: 'admin',
      action,
      target_user_id: targetUserId,
      result,
      metadata,
    })
    .select('id')
    .single()

  if (error || !data) {
    console.error('Admin activity log insertion failed.')
    throw new RequestError('The action could not be safely recorded.', 503)
  }

  return data.id
}

export async function finishActivity(
  activityId: string,
  result: 'success' | 'failure',
): Promise<void> {
  const { error } = await adminClient
    .from('admin_activity_logs')
    .update({ result })
    .eq('id', activityId)

  if (error) {
    console.error('Admin activity log update failed.')
    throw new RequestError('The action completed, but its audit result could not be recorded.', 503)
  }
}

export function isUuid(value: unknown): value is string {
  return typeof value === 'string'
    && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
}
