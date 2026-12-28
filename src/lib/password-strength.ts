export const passwordRequirements = [
  { label: 'At least 12 characters', test: (value: string) => value.length >= 12 },
  { label: 'Uppercase and lowercase letters', test: (value: string) => /[a-z]/.test(value) && /[A-Z]/.test(value) },
  { label: 'A number', test: (value: string) => /\d/.test(value) },
  { label: 'A symbol', test: (value: string) => /[^a-zA-Z0-9]/.test(value) },
]

export function evaluatePasswordStrength(value: string): boolean[] {
  return passwordRequirements.map(({ test }) => test(value))
}

export function meetsPasswordStrength(checks: readonly boolean[]): boolean {
  return checks[0] === true && checks.filter(Boolean).length >= 3
}
