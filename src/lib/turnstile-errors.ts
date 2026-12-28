export function isRetryableTurnstileError(errorCode: string): boolean {
  return errorCode === '110600'
    || errorCode === '110620'
    || errorCode === '200500'
    || /^(300|600)\d{3}$/.test(errorCode)
}
