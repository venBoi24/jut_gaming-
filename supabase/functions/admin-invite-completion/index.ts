import {
  assertAllowedOrigin,
  adminClient,
  jsonResponse,
  readJson,
  RequestError,
} from '../_shared/admin.ts'
import {
  adminInviteEmail,
  adminSingleton,
  hasAdminRole,
  listAuthUsers,
  profileExists,
} from '../_shared/admin-provisioning.ts'

async function signedInUser(request: Request) {
  const authorization = request.headers.get('authorization') ?? ''
  const match = authorization.match(/^Bearer\s+(.+)$/i)
  if (!match) throw new RequestError('A valid invitation session is required.', 401)

  const { data, error } = await adminClient.auth.getUser(match[1])
  if (error || !data.user) {
    throw new RequestError('A valid invitation session is required.', 401)
  }

  return data.user
}

async function invitedAccount(userId: string) {
  const { data, error } = await adminClient.auth.admin.getUserById(userId)
  if (error || !data.user) {
    console.error('Admin invitation account could not be verified.')
    throw new RequestError('The invitation account could not be verified.', 503)
  }

  const user = data.user
  if (
    user.email?.toLowerCase() !== adminInviteEmail
    || !user.invited_at
    || !user.email_confirmed_at
    || user.app_metadata?.admin_invitation_pending !== true
    || user.app_metadata?.role === 'admin'
  ) {
    throw new RequestError('This is not an active Admin invitation session.', 403)
  }

  const banUntil = user.banned_until ? Date.parse(user.banned_until) : 0
  if (
    user.app_metadata?.account_suspended === true
    || (user.banned_until && (!Number.isFinite(banUntil) || banUntil > Date.now()))
  ) {
    throw new RequestError('This invitation account is suspended.', 403)
  }

  const { data: suspension, error: statusError } = await adminClient
    .from('admin_account_status')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle()
  if (statusError) {
    console.error('Admin invitation suspension status could not be verified.')
    throw new RequestError('Unable to verify invitation status right now.', 503)
  }
  if (suspension) {
    throw new RequestError('This invitation account is suspended.', 403)
  }

  if (!await profileExists(user.id)) {
    throw new RequestError('The invited Admin profile is not ready.', 409)
  }

  return user
}

async function verifyPendingAdmin(userId: string) {
  const identityId = await adminSingleton()
  if (identityId) {
    if (identityId !== userId) {
      throw new RequestError('An Admin is already configured.', 409)
    }

    const { data, error } = await adminClient.auth.admin.getUserById(userId)
    if (
      error
      || !data.user
      || data.user.email?.toLowerCase() !== adminInviteEmail
      || data.user.app_metadata?.role !== 'admin'
    ) {
      throw new RequestError('Admin activation is incomplete; contact the project owner.', 503)
    }

    return { user: data.user, completed: true }
  }

  const users = await listAuthUsers()
  if (hasAdminRole(users, userId)) {
    throw new RequestError('Another Admin role is already assigned.', 409)
  }

  return { user: await invitedAccount(userId), completed: false }
}

Deno.serve(async (request) => {
  const origin = request.headers.get('origin')
  try {
    assertAllowedOrigin(origin)
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': origin ?? '',
          'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Cache-Control': 'no-store',
          'Vary': 'Origin',
        },
      })
    }
    if (request.method !== 'POST') {
      throw new RequestError('Method not allowed.', 405)
    }

    const actor = await signedInUser(request)
    const body = await readJson(request)
    if (body.action !== 'check-admin-invitation' && body.action !== 'complete-admin-invitation') {
      throw new RequestError('Unsupported invitation operation.', 400)
    }

    const verified = await verifyPendingAdmin(actor.id)
    if (body.action === 'check-admin-invitation') {
      return jsonResponse({ eligible: true, completed: verified.completed }, 200, origin)
    }
    if (verified.completed) {
      return jsonResponse({ completed: true }, 200, origin)
    }

    const { error: identityError } = await adminClient
      .from('admin_identity')
      .insert({ singleton: true, user_id: actor.id })
    if (identityError) {
      console.error('Admin invitation could not claim the singleton identity.')
      throw new RequestError('Admin setup could not be completed. Try again or contact the project owner.', 409)
    }

    const nextMetadata: Record<string, unknown> = {
      ...verified.user.app_metadata,
      role: 'admin',
    }
    delete nextMetadata.admin_invitation_pending
    const { error: roleError } = await adminClient.auth.admin.updateUserById(
      actor.id,
      { app_metadata: nextMetadata },
    )
    if (roleError) {
      const { error: rollbackError } = await adminClient
        .from('admin_identity')
        .delete()
        .eq('singleton', true)
        .eq('user_id', actor.id)
      if (rollbackError) {
        console.error('Admin role assignment failed and singleton rollback needs owner review.')
      } else {
        console.error('Admin role assignment failed; singleton reservation was rolled back.')
      }
      throw new RequestError('Admin setup could not be completed. Try again or contact the project owner.', 503)
    }

    return jsonResponse({ completed: true }, 200, origin)
  } catch (error) {
    if (error instanceof RequestError) {
      return jsonResponse({ error: error.message }, error.status, origin)
    }
    console.error('Admin invitation completion failed.')
    return jsonResponse({ error: 'Unable to verify or complete Admin setup.' }, 500, origin)
  }
})
