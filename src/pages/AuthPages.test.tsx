import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { useTurnstile } from '../components/auth/useTurnstile'
import { AccountSettingsPage, ForgotPasswordPage, SignInPage, SignUpPage } from './AuthPages'

vi.mock('../lib/supabase', () => ({ supabase: {} }))
vi.mock('../lib/auth', () => ({ useAuth: () => ({ user: null }) }))
vi.mock('../components/auth/useTurnstile', () => ({
  useTurnstile: vi.fn(() => ({ token: '', reset: vi.fn(), widget: <div>Verification widget</div> })),
  verificationRequiredMessage: 'Complete the security verification, then try again.',
}))

describe('registration form', () => {
  it('renders only the requested fields with password-manager attributes', () => {
    const markup = renderToStaticMarkup(<MemoryRouter><SignUpPage /></MemoryRouter>)
    const inputs = [...markup.matchAll(/<input\b[^>]*>/g)].map((match) => match[0])

    expect(inputs.map((input) => input.match(/name="([^"]+)"/)?.[1]))
      .toEqual(['firstName', 'lastName', 'username', 'email', 'password', 'confirmPassword'])
    expect(inputs.every((input) => input.includes('required=""'))).toBe(true)
    expect(inputs[3]).toContain('type="email"')
    expect(inputs[3]).toContain('autoComplete="username"')
    expect(inputs[4]).toContain('autoComplete="new-password"')
    expect(inputs[5]).toContain('autoComplete="new-password"')
    expect(markup).not.toMatch(/phone|marketer/i)
    expect(markup).toContain('Verification widget')
    expect(markup).toContain('Sign up with Google')
  })

  describe('sign-in form', () => {
    it('keeps the existing credentials, verification and account links', () => {
      const markup = renderToStaticMarkup(<MemoryRouter><SignInPage /></MemoryRouter>)
      const inputs = [...markup.matchAll(/<input\b[^>]*>/g)].map((match) => match[0])

      expect(markup).toContain('Welcome back')
      expect(markup).toContain('Sign in to continue your JUT GAMING experience.')
      expect(inputs.map((input) => input.match(/name="([^"]+)"/)?.[1])).toEqual(['username', 'password'])
      expect(inputs.every((input) => input.includes('required=""'))).toBe(true)
      expect(inputs[0]).toContain('autoComplete="username"')
      expect(inputs[1]).toContain('autoComplete="current-password"')
      expect(markup).toContain('Verification widget')
      expect(markup).toContain('Continue with Google')
      expect(useTurnstile).toHaveBeenLastCalledWith('sign_in', 'responsive')
      expect(markup).toContain('href="/forgot-password"')
      expect(markup).toContain('href="/sign-up"')
    })
  })

  describe('account email verification', () => {
    it('uses the compact widget for password recovery and account settings', () => {
      renderToStaticMarkup(<MemoryRouter><ForgotPasswordPage /></MemoryRouter>)
      expect(useTurnstile).toHaveBeenLastCalledWith('account_email', 'compact')

      renderToStaticMarkup(<MemoryRouter><AccountSettingsPage /></MemoryRouter>)
      expect(useTurnstile).toHaveBeenLastCalledWith('account_email', 'compact')
    })
  })
})
