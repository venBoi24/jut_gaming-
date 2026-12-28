import { describe, expect, it, vi } from 'vitest'
import { signOutLocally } from './local-sign-out'

describe('signOutLocally', () => {
  it('signs out only the current local session', async () => {
    const signOut = vi.fn(async (_options: { scope: 'local' }) => ({ error: null }))

    await signOutLocally({ signOut })

    expect(signOut).toHaveBeenCalledTimes(1)
    expect(signOut).toHaveBeenCalledWith({ scope: 'local' })
  })

  it('surfaces sign-out failures', async () => {
    const failure = new Error('Auth service unavailable')
    const signOut = vi.fn(async (_options: { scope: 'local' }) => ({ error: failure }))

    await expect(signOutLocally({ signOut })).rejects.toBe(failure)
  })
})
