import { describe, expect, it } from 'vitest'
import { isRetryableTurnstileError } from './turnstile-errors'

describe('isRetryableTurnstileError', () => {
  it('recognizes retryable challenge and network errors', () => {
    expect(isRetryableTurnstileError('300030')).toBe(true)
    expect(isRetryableTurnstileError('600010')).toBe(true)
    expect(isRetryableTurnstileError('110600')).toBe(true)
    expect(isRetryableTurnstileError('110620')).toBe(true)
    expect(isRetryableTurnstileError('200500')).toBe(true)
  })

  it('does not retry configuration and hostname errors', () => {
    expect(isRetryableTurnstileError('110100')).toBe(false)
    expect(isRetryableTurnstileError('110200')).toBe(false)
    expect(isRetryableTurnstileError('400021')).toBe(false)
    expect(isRetryableTurnstileError('unknown')).toBe(false)
  })
})
