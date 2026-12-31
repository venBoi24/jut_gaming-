import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AuthError, type Session, type User } from '@supabase/supabase-js'
import { completeGoogleOAuth, safeAuthDestination, startGoogleOAuth } from './google-oauth'
import { supabase } from './supabase'

vi.mock('./supabase', () => ({
  supabase: { auth: {
    signInWithOAuth: vi.fn(),
    setSession: vi.fn(),
    exchangeCodeForSession: vi.fn(),
    getUser: vi.fn(),
    signOut: vi.fn(),
  } },
}))

let storage: Map<string, string>
beforeEach(() => {
  storage = new Map()
  vi.stubGlobal('window', {
    location: { origin: 'https://jut.example' },
    sessionStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    },
  })
  vi.mocked(supabase.auth.signInWithOAuth).mockResolvedValue({ data: { provider: 'google', url: 'https://example.com' }, error: null })
  vi.mocked(supabase.auth.signOut).mockResolvedValue({ error: null })
})
afterEach(() => {
  vi.resetAllMocks()
  vi.unstubAllGlobals()
})

describe('Google OAuth', () => {
  it('starts the existing Supabase provider with a tab-local destination', async () => {
    await startGoogleOAuth('/games?view=all')
    expect(supabase.auth.signInWithOAuth).toHaveBeenCalledWith({
      provider: 'google',
      options: {
        redirectTo: 'https://jut.example/auth/callback?flow=google',
        queryParams: { prompt: 'select_account' },
      },
    })
    expect(JSON.parse(storage.get('jut-google-oauth') ?? '{}').destination).toBe('/games?view=all')
  })

  it('clears the pending request if the provider cannot be started', async () => {
    vi.mocked(supabase.auth.signInWithOAuth).mockRejectedValue(new Error('network unavailable'))
    await expect(startGoogleOAuth('/')).rejects.toThrow('could not be started')
    expect(storage.has('jut-google-oauth')).toBe(false)
  })

  it('rejects external and callback destinations', () => {
    expect(safeAuthDestination('//evil.example')).toBe('/')
    expect(safeAuthDestination('/\\evil.example')).toBe('/')
    expect(safeAuthDestination('/auth/callback?flow=google')).toBe('/')
    expect(safeAuthDestination('/account?tab=profile')).toBe('/account?tab=profile')
  })

  it('restores and verifies an implicit session once', async () => {
    await startGoogleOAuth('/account')
    const user = { id: 'user-id', email_confirmed_at: '2026-01-01T00:00:00Z' } as User
    vi.mocked(supabase.auth.setSession).mockResolvedValue({ data: { user, session: {} as Session }, error: null })
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user }, error: null })
    const result = await completeGoogleOAuth(new URLSearchParams(), new URLSearchParams('access_token=access&refresh_token=refresh'))
    expect(supabase.auth.setSession).toHaveBeenCalledWith({ access_token: 'access', refresh_token: 'refresh' })
    expect(supabase.auth.getUser).toHaveBeenNthCalledWith(1, 'access')
    expect(result).toEqual({ user, destination: '/account' })
    await expect(completeGoogleOAuth(new URLSearchParams(), new URLSearchParams())).rejects.toThrow('expired')
  })

  it('handles provider cancellation without accepting an existing session', async () => {
    await startGoogleOAuth('/')
    await expect(completeGoogleOAuth(new URLSearchParams('error=access_denied'), new URLSearchParams()))
      .rejects.toThrow('cancelled')
    expect(supabase.auth.getUser).not.toHaveBeenCalled()
  })

  it('exchanges a PKCE code with its flow identifier', async () => {
    await startGoogleOAuth('/')
    const user = { id: 'user-id', email_confirmed_at: '2026-01-01T00:00:00Z' } as User
    vi.mocked(supabase.auth.exchangeCodeForSession).mockResolvedValue({ data: { user, session: {} as Session }, error: null })
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user }, error: null })
    await completeGoogleOAuth(new URLSearchParams('code=code&sb_flow_id=flow'), new URLSearchParams())
    expect(supabase.auth.exchangeCodeForSession).toHaveBeenCalledWith('code', { flowId: 'flow' })
  })

  it('fails when callback proof is missing or the pending request expired', async () => {
    await startGoogleOAuth('/')
    await expect(completeGoogleOAuth(new URLSearchParams(), new URLSearchParams())).rejects.toThrow('valid session')
    storage.set('jut-google-oauth', JSON.stringify({ destination: '/', startedAt: Date.now() - 16 * 60 * 1000 }))
    await expect(completeGoogleOAuth(new URLSearchParams(), new URLSearchParams('access_token=a&refresh_token=b'))).rejects.toThrow('expired')
    expect(supabase.auth.setSession).not.toHaveBeenCalled()
  })

  it('does not redirect if the returned session cannot be verified', async () => {
    await startGoogleOAuth('/')
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user: null }, error: new AuthError('Invalid session') })
    await expect(completeGoogleOAuth(new URLSearchParams(), new URLSearchParams('access_token=a&refresh_token=b')))
      .rejects.toThrow('could not be verified')
    expect(supabase.auth.setSession).not.toHaveBeenCalled()
  })

  it('rejects unconfirmed Google email before establishing an implicit session', async () => {
    await startGoogleOAuth('/store/gaming-wheels')
    const user = { id: 'user-id' } as User
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user }, error: null })
    await expect(completeGoogleOAuth(new URLSearchParams(), new URLSearchParams('access_token=a&refresh_token=b')))
      .rejects.toThrow('email is not confirmed')
    expect(supabase.auth.setSession).not.toHaveBeenCalled()
  })

  it('clears a PKCE session if the verified user email is unconfirmed', async () => {
    await startGoogleOAuth('/')
    const user = { id: 'user-id' } as User
    vi.mocked(supabase.auth.exchangeCodeForSession).mockResolvedValue({ data: { user, session: {} as Session }, error: null })
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user }, error: null })
    await expect(completeGoogleOAuth(new URLSearchParams('code=code'), new URLSearchParams()))
      .rejects.toThrow('email is not confirmed')
    expect(supabase.auth.signOut).toHaveBeenCalledWith({ scope: 'local' })
  })

  it('reports a cleanup failure if an unconfirmed PKCE session cannot be cleared', async () => {
    await startGoogleOAuth('/')
    const user = { id: 'user-id' } as User
    vi.mocked(supabase.auth.exchangeCodeForSession).mockResolvedValue({ data: { user, session: {} as Session }, error: null })
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user }, error: null })
    vi.mocked(supabase.auth.signOut).mockResolvedValue({ error: new AuthError('Sign out failed') })
    await expect(completeGoogleOAuth(new URLSearchParams('code=code'), new URLSearchParams()))
      .rejects.toThrow('session could not be cleared')
  })

  it('clears the session if the identity changes after implicit session setup', async () => {
    await startGoogleOAuth('/')
    const user = { id: 'user-id', email_confirmed_at: '2026-01-01T00:00:00Z' } as User
    const other = { id: 'other-id', email_confirmed_at: '2026-01-01T00:00:00Z' } as User
    vi.mocked(supabase.auth.getUser).mockResolvedValueOnce({ data: { user }, error: null })
      .mockResolvedValueOnce({ data: { user: other }, error: null })
    vi.mocked(supabase.auth.setSession).mockResolvedValue({ data: { user, session: {} as Session }, error: null })
    await expect(completeGoogleOAuth(new URLSearchParams(), new URLSearchParams('access_token=a&refresh_token=b')))
      .rejects.toThrow('could not be verified')
    expect(supabase.auth.signOut).toHaveBeenCalledWith({ scope: 'local' })
  })

  it('returns a confirmed user to the requested Store category without changing the user', async () => {
    await startGoogleOAuth('/store/gaming-wheels')
    const user = { id: 'existing-id', email_confirmed_at: '2026-01-01T00:00:00Z' } as User
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user }, error: null })
    vi.mocked(supabase.auth.setSession).mockResolvedValue({ data: { user, session: {} as Session }, error: null })
    await expect(completeGoogleOAuth(new URLSearchParams(), new URLSearchParams('access_token=a&refresh_token=b')))
      .resolves.toEqual({ user, destination: '/store/gaming-wheels' })
    expect(supabase.auth.signOut).not.toHaveBeenCalled()
  })
})
