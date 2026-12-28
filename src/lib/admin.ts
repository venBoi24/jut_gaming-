import { supabase } from './supabase'

export type AdminUser = {
  id: string
  email: string
  full_name: string
  username: string
  phone: string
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

export type AdminAccessResult = 'authorized' | 'denied' | 'unavailable'
export type AdminInvitationCheck = { eligible: true; completed: boolean }

export function isAdminPermissionError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false

  const code = 'code' in error && typeof error.code === 'string' ? error.code : ''
  const message = 'message' in error && typeof error.message === 'string' ? error.message : ''

  return ['42501', 'PGRST301', 'PGRST302'].includes(code)
    || /admin access required|permission denied/i.test(message)
}

export async function checkAdminAccess(): Promise<AdminAccessResult> {
  const { data, error } = await supabase.functions.invoke('admin-dashboard', {
    body: { action: 'check-access' },
  })

  if (error) {
    const response = error.context
    if (response instanceof Response && (response.status === 401 || response.status === 403)) {
      return 'denied'
    }
    return 'unavailable'
  }

  return data?.authorized === true ? 'authorized' : 'denied'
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
