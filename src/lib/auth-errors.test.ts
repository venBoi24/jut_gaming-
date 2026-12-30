import { describe, expect, it } from 'vitest'
import { authErrorMessage } from './auth-errors'

describe('authErrorMessage', () => {
  it('separates verification, network, rate limit and credential failures', () => {
    const fallback = 'Invalid credentials'
    expect(authErrorMessage({ code: 'captcha_failed', status: 400 }, fallback)).toContain('Security verification')
    expect(authErrorMessage({ name: 'FunctionsHttpError', context: { status: 403 } }, fallback)).toContain('Security verification')
    expect(authErrorMessage({ name: 'FunctionsFetchError' }, fallback)).toContain('Network')
    expect(authErrorMessage({ name: 'FunctionsHttpError', context: { status: 429 } }, fallback)).toContain('Too many')
    expect(authErrorMessage({ name: 'FunctionsHttpError', context: { status: 401 } }, fallback)).toBe(fallback)
    expect(authErrorMessage({ code: 'invalid_credentials', status: 400 }, fallback)).toBe(fallback)
  })
})
