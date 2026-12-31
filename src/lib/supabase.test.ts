import { afterEach, describe, expect, it, vi } from 'vitest'

const createClient = vi.fn((..._args: unknown[]) => ({}))
vi.mock('@supabase/supabase-js', () => ({ createClient }))

function memoryStorage(initial: Record<string, string> = {}) {
  const storage = { ...initial } as Record<string, string>
  Object.defineProperties(storage, {
    getItem: { value: (key: string) => storage[key] ?? null },
    setItem: { value: (key: string, value: string) => { storage[key] = value } },
    removeItem: { value: (key: string) => { delete storage[key] } },
  })
  return storage as unknown as Storage
}

async function loadClient(sessionStorage: Storage, localStorage = memoryStorage(), location = new URL('https://example.com/')) {
  vi.resetModules()
  vi.stubEnv('VITE_SUPABASE_URL', 'https://example.supabase.co')
  vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'test-key')
  vi.stubGlobal('window', { sessionStorage, localStorage, location })
  await import('./supabase')
  return (createClient.mock.lastCall?.[2] as { auth: {
    storage: Storage
    storageKey: string
    detectSessionInUrl: false | ((url: URL, params: Record<string, string>) => boolean)
  } }).auth
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('Supabase session persistence', () => {
  it('keeps the session in this tab only, under a key that survives reloads', async () => {
    const tab = memoryStorage()
    const first = await loadClient(tab)
    const reload = await loadClient(tab)
    const otherTab = await loadClient(memoryStorage())

    expect(first.storage).toBe(tab)
    expect(reload.storageKey).toBe(first.storageKey)
    expect(otherTab.storageKey).not.toBe(first.storageKey)
  })

  it('removes only the long-lived sessions saved by earlier releases', async () => {
    const localStorage = memoryStorage({
      'sb-project-auth-token': 'old',
      'sb-project-auth-token-code-verifier': 'old',
      'unrelated-preference': 'keep',
    })

    await loadClient(memoryStorage(), localStorage)

    expect(Object.keys(localStorage)).toEqual(['unrelated-preference'])
  })

  it('lets the signup callback verify its own session without changing other auth callbacks', async () => {
    const { detectSessionInUrl } = await loadClient(memoryStorage())
    if (!detectSessionInUrl) throw new Error('Expected URL detection for non-Google callbacks.')
    const callback = new URL('https://example.com/auth/callback')
    expect(detectSessionInUrl(callback, { type: 'signup', access_token: 'test' })).toBe(false)
    expect(detectSessionInUrl(callback, { type: 'recovery', access_token: 'test' })).toBe(true)
    expect(detectSessionInUrl(callback, { type: 'email_change', access_token: 'test' })).toBe(true)
    expect(detectSessionInUrl(callback, { error: 'expired' })).toBe(true)
  })

  it('lets the Google callback process both implicit and PKCE responses itself', async () => {
    const callback = new URL('https://example.com/auth/callback?flow=google')
    const { detectSessionInUrl } = await loadClient(memoryStorage(), memoryStorage(), callback)
    expect(detectSessionInUrl).toBe(false)
  })
})
