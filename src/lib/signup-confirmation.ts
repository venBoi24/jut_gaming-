const pendingKey = 'jut-signup-pending'
const confirmedPrefix = 'jut-signup-confirmed:'
const maxAge = 24 * 60 * 60 * 1000

type PendingSignup = { userId: string; startedAt: number }

export function rememberPendingSignup(userId: string, startedAt: number): void {
  try {
    window.sessionStorage.setItem(pendingKey, JSON.stringify({ userId, startedAt }))
  } catch {
    console.warn('Signup confirmation could not be remembered in this tab. The sign-in link remains available.')
  }
}

export function getPendingSignup(): PendingSignup | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.sessionStorage.getItem(pendingKey)
    if (!raw) return null
    const pending: unknown = JSON.parse(raw)
    if (
      pending && typeof pending === 'object'
      && 'userId' in pending && typeof pending.userId === 'string' && pending.userId
      && 'startedAt' in pending && typeof pending.startedAt === 'number'
      && Number.isFinite(pending.startedAt) && pending.startedAt <= Date.now()
      && Date.now() - pending.startedAt <= maxAge
    ) return { userId: pending.userId, startedAt: pending.startedAt }
    window.sessionStorage.removeItem(pendingKey)
    return null
  } catch {
    console.warn('Pending signup status could not be read. Use the sign-in link instead.')
    return null
  }
}

export function rememberConfirmedSignup(userId: string): void {
  try {
    const storage = window.localStorage
    const now = Date.now()
    for (let index = storage.length - 1; index >= 0; index -= 1) {
      const key = storage.key(index)
      if (!key?.startsWith(confirmedPrefix)) continue
      const timestamp = Number(storage.getItem(key))
      if (!Number.isFinite(timestamp) || timestamp > now || now - timestamp > maxAge) {
        storage.removeItem(key)
      }
    }
    storage.setItem(`${confirmedPrefix}${userId}`, String(now))
  } catch {
    console.warn('Signup confirmation could not be shared with the original tab. Use the sign-in link instead.')
  }
}

export function consumeConfirmedSignup(): boolean {
  const pending = getPendingSignup()
  if (!pending) return false
  try {
    const key = `${confirmedPrefix}${pending.userId}`
    const value = window.localStorage.getItem(key)
    if (!value) return false
    const confirmedAt = Number(value)
    if (!Number.isFinite(confirmedAt) || confirmedAt < pending.startedAt || confirmedAt > Date.now() || Date.now() - confirmedAt > maxAge) {
      window.localStorage.removeItem(key)
      return false
    }
    window.localStorage.removeItem(key)
    window.sessionStorage.removeItem(pendingKey)
    return true
  } catch {
    console.warn('Signup confirmation could not be read in this tab. Use the sign-in link instead.')
    return false
  }
}

export function clearPendingSignup(): void {
  try {
    window.sessionStorage.removeItem(pendingKey)
  } catch {
    console.warn('Pending signup status could not be cleared from this tab.')
  }
}
