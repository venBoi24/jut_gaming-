import { beforeEach, describe, expect, it, vi } from 'vitest'
import { checkAdminAccessForUser } from './admin'

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }))
vi.mock('./supabase', () => ({ supabase: { functions: { invoke } } }))

describe('admin checks for signed-in users', () => {
  beforeEach(() => invoke.mockReset())

  it('does not call the admin function for regular users or missing accounts', async () => {
    expect(await checkAdminAccessForUser({ app_metadata: { role: 'user' } })).toBe('denied')
    expect(await checkAdminAccessForUser({ app_metadata: {} })).toBe('denied')
    expect(await checkAdminAccessForUser(null)).toBe('denied')
    expect(invoke).not.toHaveBeenCalled()
  })

  it('still requires server authorization for an admin role', async () => {
    const user = { app_metadata: { role: 'admin' } }
    invoke.mockResolvedValueOnce({ data: null, error: { context: new Response(null, { status: 403 }) } })
    invoke.mockResolvedValueOnce({ data: { authorized: true }, error: null })

    expect(await checkAdminAccessForUser(user)).toBe('denied')
    expect(await checkAdminAccessForUser(user)).toBe('authorized')
    expect(invoke).toHaveBeenCalledTimes(2)
    expect(invoke).toHaveBeenCalledWith('admin-dashboard', { body: { action: 'check-access' } })
  })
})
