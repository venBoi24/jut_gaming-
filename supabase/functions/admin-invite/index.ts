import {
  adminClient,
  jsonResponse,
  readJson,
  RequestError,
} from '../_shared/admin.ts'
import {
  adminInviteEmail,
  adminSingleton,
  hasAdminRole,
  inviteRedirectUrl,
  isAdminEmailIdentity,
  listAuthUsers,
  profileExists,
  unusedAdminUsername,
} from '../_shared/admin-provisioning.ts'

function secretMatches(expected: string, actual: string): boolean {
  const expectedBytes = new TextEncoder().encode(expected)
  const actualBytes = new TextEncoder().encode(actual)
  let difference = expectedBytes.length ^ actualBytes.length
  const length = Math.max(expectedBytes.length, actualBytes.length)

  for (let index = 0; index < length; index += 1) {
    difference |= (expectedBytes[index] ?? 0) ^ (actualBytes[index] ?? 0)
  }

  return difference === 0
}

Deno.serve(async (request) => {
  try {
    if (request.headers.has('origin')) {
      throw new RequestError('Admin invitations are restricted to a trusted server-side caller.', 403)
    }
    if (request.method !== 'POST') {
      throw new RequestError('Method not allowed.', 405)
    }

    const expectedSecret = Deno.env.get('ADMIN_PROVISIONING_SECRET')
    if (!expectedSecret || expectedSecret.length < 32) {
      throw new RequestError('The one-time provisioning secret is not configured.', 503)
    }
    if (!secretMatches(expectedSecret, request.headers.get('x-admin-provisioning-secret') ?? '')) {
      throw new RequestError('Admin provisioning is not authorized.', 401)
    }

    const body = await readJson(request)
    if (body.action !== 'invite-admin') {
      throw new RequestError('Unsupported provisioning operation.', 400)
    }

    const users = await listAuthUsers()
    const existing = users.find(isAdminEmailIdentity)
    if (existing) {
      return jsonResponse({
        exists: true,
        account: {
          userId: existing.id,
          currentEmail: existing.email ?? null,
          profileExists: await profileExists(existing.id),
          adminRole: existing.app_metadata?.role === 'admin',
          singletonAdmin: (await adminSingleton()) === existing.id,
          state: existing.email_confirmed_at
            ? 'confirmed'
            : existing.invited_at
              ? 'invited'
              : 'unconfirmed',
        },
      }, 200, null)
    }

    const singletonUserId = await adminSingleton()
    if (singletonUserId || hasAdminRole(users)) {
      throw new RequestError('An Admin is already configured. No invitation was sent.', 409)
    }

    const redirectTo = inviteRedirectUrl()
    const username = await unusedAdminUsername()
    const knownUserIds = new Set(users.map((user) => user.id))
    const { data, error } = await adminClient.auth.admin.inviteUserByEmail(
      adminInviteEmail,
      {
        redirectTo,
        data: {
          full_name: 'JUT GAMING Admin',
          username,
          phone: '',
        },
      },
    )

    if (error || !data.user) {
      console.error('Admin invitation could not be created.')
      throw new RequestError('The invitation could not be created. No account was changed.', 503)
    }
    if (
      knownUserIds.has(data.user.id)
      || data.user.email?.toLowerCase() !== adminInviteEmail
    ) {
      return jsonResponse({
        exists: true,
        account: {
          userId: data.user.id,
          currentEmail: data.user.email ?? null,
          profileExists: await profileExists(data.user.id),
          adminRole: data.user.app_metadata?.role === 'admin',
          singletonAdmin: (await adminSingleton()) === data.user.id,
          state: data.user.email_confirmed_at
            ? 'confirmed'
            : data.user.invited_at
              ? 'invited'
              : 'unconfirmed',
        },
      }, 200, null)
    }

    if (!await profileExists(data.user.id)) {
      console.error('The invitation was sent but its profile trigger did not create a profile.')
      throw new RequestError(
        'An invitation was sent, but its profile is incomplete. Admin authorization was not assigned.',
        503,
      )
    }

    const { error: pendingError } = await adminClient.auth.admin.updateUserById(
      data.user.id,
      {
        app_metadata: {
          ...data.user.app_metadata,
          admin_invitation_pending: true,
        },
      },
    )
    if (pendingError) {
      console.error('The invitation was sent but pending setup could not be recorded.')
      throw new RequestError(
        'An invitation was sent, but setup could not be marked complete. Admin authorization was not assigned.',
        503,
      )
    }

    return jsonResponse({
      invited: true,
      userId: data.user.id,
      profileExists: true,
      adminRoleAssigned: false,
      redirectTo,
    }, 202, null)
  } catch (error) {
    if (error instanceof RequestError) {
      return jsonResponse({ error: error.message }, error.status, null)
    }
    console.error('Admin invitation request failed.')
    return jsonResponse({ error: 'Unable to prepare the Admin invitation.' }, 500, null)
  }
})
