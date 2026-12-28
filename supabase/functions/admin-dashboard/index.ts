import {
  adminClient,
  assertAllowedOrigin,
  corsHeaders,
  finishActivity,
  insertActivity,
  isUuid,
  jsonResponse,
  readJson,
  requireAdmin,
  RequestError,
} from '../_shared/admin.ts'

type AccountStatus = 'active' | 'suspended'
type SortField = 'created_at' | 'full_name' | 'username' | 'email'

type AdminUser = {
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
  status: AccountStatus
  status_managed_here: boolean
}

const adminPasswordResetRedirectUrl = 'https://jutgaming.vercel.app/reset-password'

function isSortField(value: unknown): value is SortField {
  return value === 'created_at'
    || value === 'full_name'
    || value === 'username'
    || value === 'email'
}

async function listAllUsers() {
  const users = []
  for (let page = 1; page <= 50; page += 1) {
    const { data, error } = await adminClient.auth.admin.listUsers({
      page,
      perPage: 1000,
    })
    if (error) {
      console.error('Admin user listing failed.')
      throw new RequestError('Unable to load users right now.', 503)
    }
    users.push(...data.users)
    if (data.users.length < 1000) return users
  }

  throw new RequestError('User listing exceeded the safe result limit.', 503)
}

async function listUsers(body: Record<string, unknown>) {
  const allUsers = await listAllUsers()
  const ids = allUsers.map((user) => user.id)
  const profilesById = new Map<string, Record<string, unknown>>()
  const suspendedIds = new Set<string>()

  for (let offset = 0; offset < ids.length; offset += 1000) {
    const batch = ids.slice(offset, offset + 1000)
    const [profilesResult, statusesResult] = await Promise.all([
      adminClient
        .from('profiles')
        .select('id,full_name,username,phone,avatar_path')
        .in('id', batch),
      adminClient
        .from('admin_account_status')
        .select('user_id')
        .in('user_id', batch),
    ])

    if (profilesResult.error || statusesResult.error) {
      console.error('Admin profile or account status query failed.')
      throw new RequestError('Unable to load user details right now.', 503)
    }

    for (const profile of profilesResult.data ?? []) {
      profilesById.set(profile.id, profile)
    }
    for (const status of statusesResult.data ?? []) {
      suspendedIds.add(status.user_id)
    }
  }

  const search = typeof body.search === 'string'
    ? body.search.trim().toLocaleLowerCase().slice(0, 120)
    : ''
  const statusFilter = body.status === 'active' || body.status === 'suspended'
    ? body.status
    : 'all'
  const verifiedFilter = body.verified === 'true'
    ? true
    : body.verified === 'false'
      ? false
      : null
  const sort = isSortField(body.sort)
    ? body.sort
    : 'created_at'
  const direction = body.direction === 'asc' ? 1 : -1

  const rows: AdminUser[] = allUsers.map((user) => {
    const profile = profilesById.get(user.id)
    const suspendedByAdmin = suspendedIds.has(user.id)
    const suspendedByAuth = Boolean(
      user.banned_until && Date.parse(user.banned_until) > Date.now(),
    )
    const status: AccountStatus = suspendedByAdmin || suspendedByAuth
      ? 'suspended'
      : 'active'
    return {
      id: user.id,
      email: user.email ?? '',
      full_name: String(profile?.full_name ?? user.user_metadata?.full_name ?? ''),
      username: String(profile?.username ?? user.user_metadata?.username ?? ''),
      phone: String(profile?.phone ?? user.user_metadata?.phone ?? ''),
      avatar_path: typeof profile?.avatar_path === 'string' ? profile.avatar_path : null,
      avatar_url: null,
      created_at: user.created_at,
      email_confirmed_at: user.email_confirmed_at ?? null,
      last_sign_in_at: user.last_sign_in_at ?? null,
      status,
      status_managed_here: suspendedByAdmin,
    }
  }).filter((user) => {
    const matchesSearch = !search
      || user.full_name.toLocaleLowerCase().includes(search)
      || user.username.toLocaleLowerCase().includes(search)
      || user.email.toLocaleLowerCase().includes(search)
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    const matchesVerified = verifiedFilter === null
      || Boolean(user.email_confirmed_at) === verifiedFilter
    return matchesSearch && matchesStatus && matchesVerified
  })

  rows.sort((left, right) => {
    const first = left[sort]
    const second = right[sort]
    if (sort === 'created_at') {
      return (Date.parse(String(first)) - Date.parse(String(second))) * direction
    }
    return String(first).localeCompare(String(second), undefined, {
      sensitivity: 'base',
    }) * direction
  })

  const page = Number.isInteger(body.page) && Number(body.page) > 0
    ? Number(body.page)
    : 1
  const pageSize = Number.isInteger(body.pageSize)
    ? Math.min(Math.max(Number(body.pageSize), 10), 100)
    : 25
  const start = (page - 1) * pageSize
  const selected = rows.slice(start, start + pageSize)

  const withAvatars = await Promise.all(selected.map(async (user) => {
    if (!user.avatar_path) return user
    const { data, error } = await adminClient.storage
      .from('avatars')
      .createSignedUrl(user.avatar_path, 60)
    if (error) {
      console.error('Admin avatar signing failed.')
      return user
    }
    return { ...user, avatar_url: data.signedUrl }
  }))

  return { users: withAvatars, total: rows.length, page, pageSize }
}

async function getUser(userId: string) {
  const { data: authResult, error: authError } = await adminClient.auth.admin
    .getUserById(userId)
  if (authError || !authResult.user) {
    throw new RequestError('The requested account could not be found.', 404)
  }

  const user = authResult.user
  const [{ data: profile, error: profileError }, { data: status, error: statusError }] =
    await Promise.all([
      adminClient.from('profiles')
        .select('id,full_name,username,phone,avatar_path')
        .eq('id', userId)
        .maybeSingle(),
      adminClient.from('admin_account_status')
        .select('user_id')
        .eq('user_id', userId)
        .maybeSingle(),
    ])

  if (profileError || statusError) {
    console.error('Admin account detail query failed.')
    throw new RequestError('Unable to load account details right now.', 503)
  }

  let avatarUrl: string | null = null
  if (typeof profile?.avatar_path === 'string' && profile.avatar_path) {
    const { data, error } = await adminClient.storage
      .from('avatars')
      .createSignedUrl(profile.avatar_path, 60)
    if (error) {
      console.error('Admin avatar signing failed.')
    } else {
      avatarUrl = data.signedUrl
    }
  }

  const isSuspended = Boolean(status)
    || Boolean(user.banned_until && Date.parse(user.banned_until) > Date.now())

  return {
    id: user.id,
    email: user.email ?? '',
    full_name: profile?.full_name ?? user.user_metadata?.full_name ?? '',
    username: profile?.username ?? user.user_metadata?.username ?? '',
    phone: profile?.phone ?? user.user_metadata?.phone ?? '',
    avatar_url: avatarUrl,
    created_at: user.created_at,
    email_confirmed_at: user.email_confirmed_at ?? null,
    last_sign_in_at: user.last_sign_in_at ?? null,
    status: isSuspended ? 'suspended' : 'active',
    status_managed_here: Boolean(status),
    providers: Array.isArray(user.app_metadata?.providers)
      ? user.app_metadata.providers
      : [],
  }
}

async function updateAccountStatus(
  actorId: string,
  adminId: string,
  targetId: string,
  suspend: boolean,
) {
  if (targetId === actorId || targetId === adminId) {
    throw new RequestError('The Admin account cannot be suspended or changed here.', 409)
  }

  const { data: current, error: userError } = await adminClient.auth.admin
    .getUserById(targetId)
  if (userError || !current.user) {
    throw new RequestError('The requested account could not be found.', 404)
  }
  if (current.user.app_metadata?.role === 'admin') {
    throw new RequestError('Admin accounts cannot be changed from User Management.', 409)
  }

  const { data: status, error: statusError } = await adminClient
    .from('admin_account_status')
    .select('user_id,auth_ban_until')
    .eq('user_id', targetId)
    .maybeSingle()
  if (statusError) {
    console.error('User suspension status query failed.')
    throw new RequestError('Unable to verify account status right now.', 503)
  }

  if (suspend && status) {
    throw new RequestError('This account is already suspended.', 409)
  }
  if (!suspend && !status) {
    throw new RequestError('This account is not suspended by Admin.', 409)
  }
  if (
    !suspend
    && current.user.banned_until
    && Date.parse(current.user.banned_until) > Date.now()
    && Date.parse(current.user.banned_until) !== Date.parse(status?.auth_ban_until ?? '')
  ) {
    throw new RequestError(
      'The active Auth ban changed outside this dashboard. Manual review is required before reactivation.',
      409,
    )
  }
  if (
    suspend
    && current.user.banned_until
    && Date.parse(current.user.banned_until) > Date.now()
  ) {
    throw new RequestError(
      'This account has a separate active Auth ban and cannot be changed here.',
      409,
    )
  }

  const action = suspend ? 'user.suspended' : 'user.reactivated'
  const activityId = await insertActivity(actorId, action, targetId, 'pending')

  if (suspend) {
    const { error: statusWriteError } = await adminClient
      .from('admin_account_status')
      .insert({ user_id: targetId, suspended_by: actorId })
    if (statusWriteError) {
      await finishActivity(activityId, 'failure')
      console.error('User suspension status write failed.')
      throw new RequestError('Unable to suspend this account right now.', 503)
    }
  }

  const appMetadata = {
    ...current.user.app_metadata,
    account_suspended: suspend,
  }
  const { data: authUpdate, error: authUpdateError } = await adminClient.auth.admin
    .updateUserById(targetId, {
      app_metadata: appMetadata,
      ban_duration: suspend ? '876000h' : 'none',
    })

  if (authUpdateError || !authUpdate.user) {
    await finishActivity(activityId, 'failure')
    console.error('Supabase Auth account status update failed.')
    throw new RequestError(
      suspend
        ? 'Auth suspension could not be confirmed; protected access remains blocked until reviewed.'
        : 'Unable to reactivate this account. Protected access remains blocked.',
      503,
    )
  }

  if (suspend) {
    const banUntil = authUpdate.user.banned_until
    if (!banUntil || Date.parse(banUntil) <= Date.now()) {
      await finishActivity(activityId, 'failure')
      console.error('Supabase Auth did not confirm the account ban.')
      throw new RequestError(
        'Auth suspension could not be confirmed; protected access remains blocked until reviewed.',
        503,
      )
    }

    const { error: banRecordError } = await adminClient
      .from('admin_account_status')
      .update({ auth_ban_until: banUntil })
      .eq('user_id', targetId)
    if (banRecordError) {
      await finishActivity(activityId, 'failure')
      console.error('Admin-managed Auth ban could not be recorded.')
      throw new RequestError(
        'Auth suspension is active, but its ban could not be recorded. Manual review is required before reactivation.',
        503,
      )
    }
  }

  if (!suspend) {
    const { error: statusDeleteError } = await adminClient
      .from('admin_account_status')
      .delete()
      .eq('user_id', targetId)
    if (statusDeleteError) {
      await finishActivity(activityId, 'failure')
      console.error('Account reactivation status cleanup failed.')
      throw new RequestError(
        'Auth was reactivated, but protected access remains suspended. Retry reactivation.',
        503,
      )
    }
  }

  await finishActivity(activityId, 'success')
  return { success: true, status: suspend ? 'suspended' : 'active' }
}

async function requestPasswordReset(
  actorId: string,
  targetId: string,
  origin: string,
) {
  if (targetId === actorId) {
    throw new RequestError('Use Admin Account Settings to reset your own password.', 409)
  }

  const { data, error: userError } = await adminClient.auth.admin.getUserById(targetId)
  if (userError || !data.user?.email) {
    throw new RequestError('The requested account could not be found.', 404)
  }

  const activityId = await insertActivity(
    actorId,
    'user.password_reset_requested',
    targetId,
    'pending',
  )
  const { error } = await adminClient.auth.resetPasswordForEmail(data.user.email, {
    redirectTo: `${origin}/reset-password`,
  })
  if (error) {
    await finishActivity(activityId, 'failure')
    console.error('User password recovery request failed.')
    throw new RequestError('Unable to send a password reset email right now.', 503)
  }

  await finishActivity(activityId, 'success')
  return { success: true }
}

async function requestOwnPasswordReset(actorId: string, email: string) {
  const activityId = await insertActivity(
    actorId,
    'admin.password_reset_requested',
    actorId,
    'pending',
  )
  const { error } = await adminClient.auth.resetPasswordForEmail(email, {
    redirectTo: adminPasswordResetRedirectUrl,
  })
  if (error) {
    await finishActivity(activityId, 'failure')
    console.error('Admin password recovery request failed.')
    throw new RequestError('Unable to send a reset email right now.', 503)
  }

  await finishActivity(activityId, 'success')
  return { success: true }
}

Deno.serve(async (request) => {
  const origin = request.headers.get('origin')
  try {
    assertAllowedOrigin(origin)
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) })
    }
    if (request.method !== 'POST') {
      throw new RequestError('Method not allowed.', 405)
    }

    const actor = await requireAdmin(request)
    const body = await readJson(request)
    const action = body.action
    const { data: identity, error: identityError } = await adminClient
      .from('admin_identity')
      .select('user_id')
      .eq('singleton', true)
      .single()
    if (identityError || !identity) {
      console.error('Admin identity lookup failed after authorization.')
      throw new RequestError('Admin authorization is temporarily unavailable.', 503)
    }

    if (action === 'check-access') {
      return jsonResponse({ authorized: true }, 200, origin)
    }

    if (action === 'session-started' || action === 'session-ended') {
      await insertActivity(
        actor.id,
        action === 'session-started' ? 'admin.session_started' : 'admin.session_ended',
        actor.id,
        'success',
      )
      return jsonResponse({ success: true }, 200, origin)
    }

    if (action === 'list-users') {
      return jsonResponse(await listUsers(body), 200, origin)
    }

    if (action === 'get-user') {
      if (!isUuid(body.userId)) {
        throw new RequestError('A valid user ID is required.', 400)
      }
      return jsonResponse({ user: await getUser(body.userId) }, 200, origin)
    }

    if (action === 'suspend-user' || action === 'reactivate-user') {
      if (!isUuid(body.userId)) {
        throw new RequestError('A valid user ID is required.', 400)
      }
      const result = await updateAccountStatus(
        actor.id,
        identity.user_id,
        body.userId,
        action === 'suspend-user',
      )
      return jsonResponse(result, 200, origin)
    }

    if (action === 'reset-user-password') {
      if (!isUuid(body.userId) || !origin) {
        throw new RequestError('A valid user ID and browser origin are required.', 400)
      }
      return jsonResponse(
        await requestPasswordReset(actor.id, body.userId, origin),
        200,
        origin,
      )
    }

    if (action === 'reset-admin-password') {
      if (!actor.email || !actor.email_confirmed_at || !origin) {
        throw new RequestError('A verified Admin email and browser origin are required.', 400)
      }
      return jsonResponse(
        await requestOwnPasswordReset(actor.id, actor.email),
        200,
        origin,
      )
    }

    if (action === 'password-updated') {
      await insertActivity(
        actor.id,
        'admin.password_updated',
        actor.id,
        'success',
      )
      return jsonResponse({ success: true }, 200, origin)
    }

    if (action === 'delete-user') {
      if (!isUuid(body.userId)) {
        throw new RequestError('A valid user ID is required.', 400)
      }
      await insertActivity(
        actor.id,
        'user.deletion_blocked',
        body.userId,
        'failure',
        { reason: 'retention_review_required' },
      )
      throw new RequestError(
        'Permanent deletion is blocked until account-related data and retention rules are verified. No data was changed.',
        409,
      )
    }

    throw new RequestError('Unsupported Admin operation.', 400)
  } catch (error) {
    if (error instanceof RequestError) {
      return jsonResponse({ error: error.message }, error.status, origin)
    }
    console.error('Admin dashboard request failed.')
    return jsonResponse(
      { error: 'The Admin operation could not be completed.' },
      500,
      origin,
    )
  }
})
