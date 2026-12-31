import { supabase } from './supabase'
import { signOutLocally } from './local-sign-out'

const pendingKey = 'jut-google-oauth'
const maxAge = 15 * 60 * 1000

export function safeAuthDestination(value: string | null, fallback = '/'): string {
  if (!value?.startsWith('/') || value.startsWith('//')) return fallback
  try {
    const target = new URL(value, window.location.origin)
    if (target.origin !== window.location.origin || target.pathname === '/auth/callback') return fallback
    return `${target.pathname}${target.search}${target.hash}`
  } catch {
    return fallback
  }
}

export async function startGoogleOAuth(destination: string): Promise<void> {
  const pending = { destination: safeAuthDestination(destination), startedAt: Date.now() }
  try {
    window.sessionStorage.setItem(pendingKey, JSON.stringify(pending))
  } catch {
    throw new Error('Your browser must allow session storage to sign in with Google.')
  }
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback?flow=google`,
        queryParams: { prompt: 'select_account' },
      },
    })
    if (error) throw error
  } catch {
    try {
      window.sessionStorage.removeItem(pendingKey)
    } catch {
      console.warn('Pending Google sign-in could not be cleared from this tab.')
    }
    throw new Error('Google sign-in could not be started. Please try again.')
  }
}

export async function completeGoogleOAuth(search: URLSearchParams, hash: URLSearchParams) {
  let pending: { destination?: unknown; startedAt?: unknown }
  try {
    const stored = window.sessionStorage.getItem(pendingKey)
    window.sessionStorage.removeItem(pendingKey)
    pending = stored ? JSON.parse(stored) : null
  } catch {
    throw new Error('Your Google sign-in could not be restored. Please start again in this tab.')
  }
  if (
    !pending || typeof pending !== 'object'
    || typeof pending.startedAt !== 'number'
    || !Number.isFinite(pending.startedAt)
    || pending.startedAt > Date.now()
    || Date.now() - pending.startedAt > maxAge
  ) throw new Error('Your Google sign-in expired or was started in another tab. Please try again.')

  if (search.get('error') || search.get('error_description') || search.get('error_code')
    || hash.get('error') || hash.get('error_description') || hash.get('error_code')) {
    throw new Error('Google sign-in was cancelled or could not be completed. Please try again.')
  }
  async function verifiedUser(accessToken?: string) {
    const { data, error } = await supabase.auth.getUser(accessToken)
    if (error || !data.user) throw new Error('Your Google account session could not be verified. Please sign in again.')
    if (!data.user.email_confirmed_at) throw new Error('Your Google account email is not confirmed. Please try another account.')
    return data.user
  }

  let sessionMayExist = false
  try {
    const code = search.get('code')
    let expectedUserId: string
    if (code) {
      const flowId = search.get('sb_flow_id')
      sessionMayExist = true
      const { data, error } = await supabase.auth.exchangeCodeForSession(code, flowId ? { flowId } : undefined)
      if (error || !data.session || !data.user) throw new Error('Google sign-in could not be verified. Please try again.')
      expectedUserId = data.user.id
    } else {
      const accessToken = hash.get('access_token')
      const refreshToken = hash.get('refresh_token')
      if (!accessToken || !refreshToken) throw new Error('Google sign-in did not return a valid session. Please try again.')
      const verified = await verifiedUser(accessToken)
      expectedUserId = verified.id
      sessionMayExist = true
      const { data, error } = await supabase.auth.setSession({ access_token: accessToken, refresh_token: refreshToken })
      if (error || !data.session || !data.user || data.user.id !== expectedUserId) {
        throw new Error('Google sign-in could not be verified. Please try again.')
      }
    }
    const user = await verifiedUser()
    if (user.id !== expectedUserId) throw new Error('Your Google account session could not be verified. Please sign in again.')
    return {
      user,
      destination: safeAuthDestination(typeof pending.destination === 'string' ? pending.destination : null),
    }
  } catch (error) {
    if (sessionMayExist) {
      try {
        await signOutLocally(supabase.auth)
      } catch {
        throw new Error('Google sign-in could not be verified and the session could not be cleared. Please sign out and try again.')
      }
    }
    throw error
  }
}
