export const usernamePattern = /^[a-z0-9_]{3,5}$/

export function normalizeUsername(value: string) {
  return value.trim().toLowerCase()
}

export function validateUsername(value: string) {
  const normalized = normalizeUsername(value)
  if (!usernamePattern.test(normalized)) return 'Username must be between 3 and 5 characters.'
  return ''
}
