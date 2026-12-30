type AuthFailure = {
  name?: string
  code?: string
  status?: number
  context?: { status?: number }
}

export function authErrorMessage(error: AuthFailure, fallback: string): string {
  const status = error.status ?? error.context?.status
  if (error.name === 'AuthRetryableFetchError' || error.name === 'FunctionsFetchError') {
    return 'Network problem. Check your connection and try again.'
  }
  if (error.code === 'captcha_failed' || (error.name === 'FunctionsHttpError' && status === 403)) {
    return 'Security verification failed or expired. Please try again.'
  }
  if (status === 429) return 'Too many attempts. Please wait and try again.'
  if (error.code === 'email_not_confirmed') {
    return 'Verify your email address before signing in. Check your inbox.'
  }
  if (error.code === 'user_banned') return 'This account cannot sign in. Contact support.'
  if (status && status >= 500) return 'The service is temporarily unavailable. Please try again.'
  return fallback
}
