const siteverifyUrl = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function isTurnstileToken(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && value.length <= 2048
}

export async function verifyTurnstileToken(
  token: string,
  secret: string,
  expectedHostname: string,
  fetcher: typeof fetch = fetch,
  expectedAction: 'page_view' | 'sign_in' = 'page_view',
): Promise<boolean> {
  const form = new URLSearchParams({
    secret,
    response: token,
    idempotency_key: crypto.randomUUID(),
  })
  const response = await fetcher(siteverifyUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: form,
  })
  if (!response.ok) {
    throw new Error('Turnstile verification service returned an unsuccessful response.')
  }

  const result: unknown = await response.json()
  if (isRecord(result) && Array.isArray(result['error-codes'])) {
    const providerErrors = result['error-codes']
    if (
      providerErrors.some((code) =>
        code === 'missing-input-secret'
        || code === 'invalid-input-secret'
        || code === 'bad-request'
        || code === 'internal-error'
      )
    ) {
      throw new Error('Turnstile verification could not be completed.')
    }
  }

  return isRecord(result)
    && result.success === true
    && result.hostname === expectedHostname
    && result.action === expectedAction
}
