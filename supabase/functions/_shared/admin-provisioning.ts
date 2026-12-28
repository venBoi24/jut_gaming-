import type { User } from 'https://esm.sh/@supabase/supabase-js@2'
import { adminClient, RequestError } from './admin.ts'

export const adminInviteEmail = 'shayocollins07@gmail.com'

export async function listAuthUsers(): Promise<User[]> {
  const users: User[] = []
  const perPage = 1000

  for (let page = 1; page <= 10; page += 1) {
    const { data, error } = await adminClient.auth.admin.listUsers({ page, perPage })
    if (error) {
      console.error('Admin provisioning could not inspect Auth users.')
      throw new RequestError('Unable to verify account state right now.', 503)
    }
    users.push(...data.users)
    if (data.users.length < perPage) return users
  }

  throw new RequestError('Auth user listing exceeded the safe result limit.', 503)
}

export function isAdminEmailIdentity(user: User): boolean {
  return user.email?.toLowerCase() === adminInviteEmail
    || Boolean(user.identities?.some((identity) => (
      typeof identity.identity_data?.email === 'string'
      && identity.identity_data.email.toLowerCase() === adminInviteEmail
    )))
}

export async function adminSingleton(): Promise<string | null> {
  const { data, error } = await adminClient
    .from('admin_identity')
    .select('user_id')
    .eq('singleton', true)
    .maybeSingle()

  if (error) {
    console.error('Admin provisioning could not inspect the singleton identity.')
    throw new RequestError('The Admin database migration must be applied before provisioning.', 503)
  }

  return data?.user_id ?? null
}

export async function profileExists(userId: string): Promise<boolean> {
  const { data, error } = await adminClient
    .from('profiles')
    .select('id')
    .eq('id', userId)
    .maybeSingle()

  if (error) {
    console.error('Admin provisioning could not inspect the profile.')
    throw new RequestError('Unable to verify the account profile right now.', 503)
  }

  return Boolean(data)
}

export async function unusedAdminUsername(): Promise<string> {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789_'

  for (let attempt = 0; attempt < 12; attempt += 1) {
    const bytes = crypto.getRandomValues(new Uint8Array(5))
    const username = Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('')
    const { data, error } = await adminClient
      .from('profiles')
      .select('id')
      .eq('username', username)
      .maybeSingle()

    if (error) {
      console.error('Admin provisioning could not reserve a profile username.')
      throw new RequestError('Unable to prepare the invited account profile.', 503)
    }
    if (!data) return username
  }

  throw new RequestError('Unable to allocate a unique profile username.', 503)
}

export function hasAdminRole(users: User[], exceptUserId?: string): boolean {
  return users.some((user) => (
    user.id !== exceptUserId && user.app_metadata?.role === 'admin'
  ))
}

export function inviteRedirectUrl(): string {
  const siteOrigin = Deno.env.get('SITE_ORIGIN')
  if (!siteOrigin) {
    throw new RequestError('The production site origin is not configured.', 503)
  }

  let site: URL
  try {
    site = new URL(siteOrigin)
  } catch {
    throw new RequestError('The production site origin is invalid.', 503)
  }

  const localHttp = site.protocol === 'http:'
    && (site.hostname === 'localhost' || site.hostname === '127.0.0.1')
  if (
    (site.protocol !== 'https:' && !localHttp)
    || site.pathname !== '/'
    || site.search
    || site.hash
    || site.username
    || site.password
  ) {
    throw new RequestError('The production site origin is invalid.', 503)
  }

  return `${site.origin}/auth/callback?type=invite`
}
