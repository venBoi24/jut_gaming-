import type { User } from '@supabase/supabase-js'
import { supabase } from './supabase'

export type AdminUser = {
  id: string
  email: string
  full_name: string
  username: string
  avatar_path: string | null
  avatar_url: string | null
  created_at: string
  email_confirmed_at: string | null
  last_sign_in_at: string | null
  status: 'active' | 'suspended'
  status_managed_here: boolean
}

export type AdminAction =
  | 'check-access'
  | 'list-users'
  | 'get-user'
  | 'suspend-user'
  | 'reactivate-user'
  | 'reset-user-password'
  | 'reset-admin-password'
  | 'delete-user'
  | 'session-started'
  | 'session-ended'
  | 'password-updated'

export type AdminAccessResult = 'authorized' | 'denied' | 'expired' | 'unavailable'
export type AdminAuthorizationEvent = 'session-expired' | 'access-denied' | 'session-changed'
export type AdminInvitationCheck = { eligible: true; completed: boolean }

type AdminAuthorizationListener = (event: AdminAuthorizationEvent) => void
let authorizationCache: { sessionKey: string; result: 'authorized' } | null = null
let authorizationRequest: {
  generation: number
  sessionKey: string
  promise: Promise<AdminAccessResult>
} | null = null
let authorizationGeneration = 0
const authorizationListeners = new Set<AdminAuthorizationListener>()
const startedSessions = new Map<string, Promise<void>>()

export function subscribeAdminAuthorization(
  listener: AdminAuthorizationListener,
): () => void {
  authorizationListeners.add(listener)
  return () => authorizationListeners.delete(listener)
}

export function invalidateAdminAuthorization(event: AdminAuthorizationEvent): void {
  authorizationGeneration += 1
  authorizationCache = null
  authorizationRequest = null
  authorizationListeners.forEach((listener) => listener(event))
}

export function clearAdminAuthorizationCache(): void {
  authorizationGeneration += 1
  authorizationCache = null
  authorizationRequest = null
  startedSessions.clear()
}

export function hasCachedAdminAccess(sessionKey: string): boolean {
  return authorizationCache?.sessionKey === sessionKey
}

export function checkAdminAccessForSession(
  sessionKey: string,
  force = false,
): Promise<AdminAccessResult> {
  if (!force && authorizationCache?.sessionKey === sessionKey) {
    return Promise.resolve(authorizationCache.result)
  }
  if (authorizationRequest?.sessionKey === sessionKey) {
    return authorizationRequest.promise
  }

  if (authorizationCache?.sessionKey !== sessionKey) authorizationCache = null
  const generation = ++authorizationGeneration
  const promise = checkAdminAccess()
    .then((result) => {
      if (generation === authorizationGeneration && result === 'authorized') {
        authorizationCache = { sessionKey, result }
      } else if (
        generation === authorizationGeneration
        && (result === 'denied' || result === 'expired')
      ) {
        authorizationCache = null
      }
      return result
    })
    .finally(() => {
      if (authorizationRequest?.generation === generation) authorizationRequest = null
    })
  authorizationRequest = { generation, sessionKey, promise }
  return promise
}

export function recordAdminSessionStartedOnce(sessionKey: string): Promise<void> {
  const existing = startedSessions.get(sessionKey)
  if (existing) return existing
  const request = adminRequest<{ success: boolean }>({ action: 'session-started' })
    .then(() => undefined)
    .catch((error: unknown) => {
      startedSessions.delete(sessionKey)
      throw error
    })
  startedSessions.set(sessionKey, request)
  return request
}

export function isAdminPermissionError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false

  const code = 'code' in error && typeof error.code === 'string' ? error.code : ''
  const message = 'message' in error && typeof error.message === 'string' ? error.message : ''

  const denied = ['42501', 'PGRST301', 'PGRST302'].includes(code)
    || /admin access required|permission denied/i.test(message)
  if (denied) {
    invalidateAdminAuthorization(code === 'PGRST301' ? 'session-expired' : 'access-denied')
  }
  return denied
}

export async function checkAdminAccess(): Promise<AdminAccessResult> {
  const { data, error } = await supabase.functions.invoke('admin-dashboard', {
    body: { action: 'check-access' },
  })

  if (error) {
    const response = error.context
    if (response instanceof Response) {
      if (response.status === 401) return 'expired'
      if (response.status === 403) return 'denied'
    }
    return 'unavailable'
  }

  return data?.authorized === true ? 'authorized' : 'denied'
}

export async function checkAdminAccessForUser(user: Pick<User, 'app_metadata'> | null): Promise<AdminAccessResult> {
  if (user?.app_metadata?.role !== 'admin') return 'denied'
  return checkAdminAccess()
}

export async function checkAdminInvitation(): Promise<AdminInvitationCheck> {
  const { data, error } = await supabase.functions.invoke('admin-invite-completion', {
    body: { action: 'check-admin-invitation' },
  })
  if (error) {
    throw new Error('This is not an active Admin invitation session.')
  }
  if (
    !data
    || typeof data !== 'object'
    || data.eligible !== true
    || typeof data.completed !== 'boolean'
  ) {
    throw new Error('This is not an active Admin invitation session.')
  }
  return { eligible: true, completed: data.completed }
}

export async function completeAdminInvitation(): Promise<void> {
  const { data, error } = await supabase.functions.invoke('admin-invite-completion', {
    body: { action: 'complete-admin-invitation' },
  })
  if (error || !data || typeof data !== 'object' || data.completed !== true) {
    throw new Error('Admin invitation setup could not be completed.')
  }
}

export async function adminRequest<T>(
  body: { action: AdminAction; [key: string]: unknown },
): Promise<T> {
  const { data, error } = await supabase.functions.invoke('admin-dashboard', {
    body,
  })

  if (error) {
    const response = error.context
    if (response instanceof Response) {
      if (response.status === 401) invalidateAdminAuthorization('session-expired')
      if (response.status === 403) invalidateAdminAuthorization('access-denied')
      let responseBody: unknown = null
      try {
        responseBody = await response.clone().json()
      } catch (parseError) {
        if (!(parseError instanceof SyntaxError)) throw parseError
      }
      if (
        responseBody
        && typeof responseBody === 'object'
        && 'error' in responseBody
        && typeof responseBody.error === 'string'
      ) {
        throw new Error(responseBody.error)
      }
    }
    throw new Error(error.message || 'The Admin request failed.')
  }

  if (!data || typeof data !== 'object') {
    throw new Error('The Admin service returned an invalid response.')
  }

  if ('error' in data && typeof data.error === 'string') {
    throw new Error(data.error)
  }

  return data as T
}
