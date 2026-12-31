import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

const auth = vi.hoisted(() => ({
  user: null as { app_metadata: { role?: string } } | null,
  loading: false,
}))

vi.mock('./lib/auth', () => ({
  AuthProvider: ({ children }: { children: React.ReactNode }) => children,
  useAuth: () => auth,
}))
vi.mock('./lib/supabase', () => ({ supabase: {} }))
vi.mock('./lib/admin-auth', () => ({
  AdminAuthorizationProvider: ({ children }: { children: React.ReactNode }) => (
    <div data-admin-verification="required">{children}</div>
  ),
}))
vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router-dom')>()
  return {
    ...actual,
    Navigate: ({ to }: { to: string }) => <span data-redirect={to} />,
  }
})

describe('admin routes', () => {
  beforeEach(() => {
    auth.user = null
    auth.loading = false
  })

  it('redirects signed-in regular users without opening the admin dashboard', () => {
    auth.user = { app_metadata: { role: 'user' } }
    for (const route of ['/admin/users', '/admin-access-denied']) {
      const markup = renderToStaticMarkup(<MemoryRouter initialEntries={[route]}><App /></MemoryRouter>)
      expect(markup).toContain('data-redirect="/"')
      expect(markup).not.toContain('data-admin-verification')
      expect(markup).not.toContain('Admin access unavailable')
    }
  })

  it('keeps server verification for admin users', () => {
    auth.user = { app_metadata: { role: 'admin' } }
    const markup = renderToStaticMarkup(<MemoryRouter initialEntries={['/admin/users']}><App /></MemoryRouter>)
    expect(markup).toContain('data-admin-verification="required"')
  })

  it('preserves the sign-in redirect for visitors without a session', () => {
    const markup = renderToStaticMarkup(<MemoryRouter initialEntries={['/admin/users']}><App /></MemoryRouter>)
    expect(markup).toContain('data-redirect="/sign-in?returnTo=%2Fadmin%2Fusers"')
  })
})
