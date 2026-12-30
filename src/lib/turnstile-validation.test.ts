import { describe, expect, it } from 'vitest'
import {
  isTurnstileToken,
  verifyTurnstileToken,
} from '../../supabase/functions/_shared/turnstile'

function fetchResponse(payload: unknown, status = 200): typeof fetch {
  return async () => new Response(JSON.stringify(payload), { status })
}

describe('Turnstile server validation', () => {
  it('rejects missing and oversized tokens', () => {
    expect(isTurnstileToken(undefined)).toBe(false)
    expect(isTurnstileToken('')).toBe(false)
    expect(isTurnstileToken('x'.repeat(2049))).toBe(false)
    expect(isTurnstileToken('test-token')).toBe(true)
  })

  it('accepts only a successful token for the expected hostname and action', async () => {
    const fetcher = fetchResponse({
      success: true,
      hostname: 'jutgaming.vercel.app',
      action: 'page_view',
    })

    await expect(
      verifyTurnstileToken('test-token', 'test-secret', 'jutgaming.vercel.app', fetcher),
    ).resolves.toBe(true)
  })

  it('rejects expired tokens and hostname or action mismatches', async () => {
    const validHostname = 'jutgaming.vercel.app'
    await expect(
      verifyTurnstileToken('expired-token', 'test-secret', validHostname, fetchResponse({
        success: false,
        hostname: validHostname,
        action: 'page_view',
        'error-codes': ['timeout-or-duplicate'],
      })),
    ).resolves.toBe(false)
    await expect(
      verifyTurnstileToken('test-token', 'test-secret', validHostname, fetchResponse({
        success: true,
        hostname: 'localhost',
        action: 'page_view',
      })),
    ).resolves.toBe(false)
    await expect(
      verifyTurnstileToken('test-token', 'test-secret', validHostname, fetchResponse({
        success: true,
        hostname: validHostname,
        action: 'contact',
      })),
    ).resolves.toBe(false)
  })

  it('keeps sign-in and page-view tokens from being used for each other', async () => {
    const hostname = 'jutgaming.vercel.app'
    const fetcher = fetchResponse({ success: true, hostname, action: 'sign_in' })

    await expect(verifyTurnstileToken('t', 's', hostname, fetcher, 'sign_in')).resolves.toBe(true)
    await expect(verifyTurnstileToken('t', 's', hostname, fetcher)).resolves.toBe(false)
  })

  it('fails closed when the verification provider is unavailable', async () => {
    await expect(
      verifyTurnstileToken(
        'test-token',
        'test-secret',
        'jutgaming.vercel.app',
        fetchResponse({}, 503),
      ),
    ).rejects.toThrow('unsuccessful response')
  })
})
