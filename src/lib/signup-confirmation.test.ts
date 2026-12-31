import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  clearPendingSignup,
  consumeConfirmedSignup,
  getPendingSignup,
  rememberConfirmedSignup,
  rememberPendingSignup,
} from './signup-confirmation'

function memoryStorage(): Storage {
  const values = new Map<string, string>()
  return {
    get length() { return values.size },
    clear: () => values.clear(),
    getItem: (key) => values.get(key) ?? null,
    key: (index) => [...values.keys()][index] ?? null,
    removeItem: (key) => { values.delete(key) },
    setItem: (key, value) => { values.set(key, value) },
  }
}

describe('signup confirmation across tabs', () => {
  const originalTab = memoryStorage()
  const otherTab = memoryStorage()
  const sharedStorage = memoryStorage()
  const start = 1_000_000_000

  beforeEach(() => {
    originalTab.clear()
    otherTab.clear()
    sharedStorage.clear()
    vi.spyOn(Date, 'now').mockReturnValue(start)
    vi.stubGlobal('window', { sessionStorage: originalTab, localStorage: sharedStorage })
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('only redirects the matching pending account after confirmation and consumes the marker', () => {
    rememberPendingSignup('account-a', start)
    expect(consumeConfirmedSignup()).toBe(false)

    vi.stubGlobal('window', { sessionStorage: otherTab, localStorage: sharedStorage })
    rememberConfirmedSignup('account-b')
    vi.stubGlobal('window', { sessionStorage: originalTab, localStorage: sharedStorage })
    expect(consumeConfirmedSignup()).toBe(false)
    expect(getPendingSignup()?.userId).toBe('account-a')

    vi.stubGlobal('window', { sessionStorage: otherTab, localStorage: sharedStorage })
    rememberConfirmedSignup('account-a')
    vi.stubGlobal('window', { sessionStorage: originalTab, localStorage: sharedStorage })
    expect(consumeConfirmedSignup()).toBe(true)
    expect(consumeConfirmedSignup()).toBe(false)
    expect(getPendingSignup()).toBeNull()
  })

  it('does not use a confirmation from an earlier signup attempt', () => {
    rememberConfirmedSignup('account-a')
    vi.spyOn(Date, 'now').mockReturnValue(start + 1)
    rememberPendingSignup('account-a', start + 1)
    expect(consumeConfirmedSignup()).toBe(false)
  })

  it('allows the pending attempt to be cleared before retrying registration', () => {
    rememberPendingSignup('account-a', start)
    clearPendingSignup()
    expect(getPendingSignup()).toBeNull()
  })

  it('expires old pending attempts and confirmation markers', () => {
    rememberPendingSignup('account-a', start)
    rememberConfirmedSignup('account-a')
    vi.spyOn(Date, 'now').mockReturnValue(start + 24 * 60 * 60 * 1000 + 1)
    expect(consumeConfirmedSignup()).toBe(false)
    expect(getPendingSignup()).toBeNull()
    rememberConfirmedSignup('account-b')
    expect(sharedStorage.length).toBe(1)
  })

  it('falls back safely when browser storage is unavailable', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.stubGlobal('window', {
      get sessionStorage() { throw new Error('Storage disabled') },
      get localStorage() { throw new Error('Storage disabled') },
    })
    rememberPendingSignup('account-a', start)
    rememberConfirmedSignup('account-a')
    expect(consumeConfirmedSignup()).toBe(false)
    expect(warn).toHaveBeenCalled()
  })
})
