import { isTurnstileToken, verifyTurnstileToken } from './turnstile.ts'

Deno.test('Turnstile verification accepts only success for the production host and page-view action', async () => {
  const responses = [
    { success: true, hostname: 'jutgaming.vercel.app', action: 'page_view' },
    { success: false, hostname: 'jutgaming.vercel.app', action: 'page_view', 'error-codes': ['invalid-input-response'] },
    { success: false, hostname: 'jutgaming.vercel.app', action: 'page_view', 'error-codes': ['timeout-or-duplicate'] },
    { success: false, hostname: 'jutgaming.vercel.app', action: 'page_view', 'error-codes': ['missing-input-response'] },
    { success: true, hostname: 'preview.example.test', action: 'page_view' },
    { success: true, hostname: 'jutgaming.vercel.app', action: 'admin_action' },
    null,
  ]

  for (const [index, result] of responses.entries()) {
    const fetcher: typeof fetch = async () =>
      new Response(JSON.stringify(result), { status: 200 })
    const valid = await verifyTurnstileToken(
      'test-token',
      'test-secret',
      'jutgaming.vercel.app',
      fetcher,
    )
    if (valid !== (index === 0)) {
      throw new Error(`Unexpected Turnstile result for response ${index}.`)
    }
  }
})

Deno.test('missing and malformed Turnstile tokens are rejected before verification', () => {
  for (const token of [undefined, null, '', 'x'.repeat(2049)]) {
    if (isTurnstileToken(token)) {
      throw new Error('An invalid Turnstile token was accepted.')
    }
  }
  if (!isTurnstileToken('test-token')) {
    throw new Error('A non-empty Turnstile token was rejected.')
  }
})

Deno.test('Turnstile provider failures are surfaced so tracking fails closed', async () => {
  const fetcher: typeof fetch = async () => new Response(null, { status: 503 })
  let rejected = false

  try {
    await verifyTurnstileToken('test-token', 'test-secret', 'jutgaming.vercel.app', fetcher)
  } catch (error) {
    if (!(error instanceof Error)) throw error
    rejected = true
  }

  if (!rejected) throw new Error('Turnstile provider failure was not surfaced.')
})

Deno.test('Turnstile secret and provider errors are surfaced as service failures', async () => {
  for (const code of ['missing-input-secret', 'invalid-input-secret', 'bad-request', 'internal-error']) {
    const fetcher: typeof fetch = async () =>
      new Response(JSON.stringify({ success: false, 'error-codes': [code] }), { status: 200 })
    let rejected = false
    try {
      await verifyTurnstileToken('test-token', 'test-secret', 'jutgaming.vercel.app', fetcher)
    } catch (error) {
      if (!(error instanceof Error)) throw error
      rejected = true
    }
    if (!rejected) throw new Error(`Provider error ${code} was treated as a visitor rejection.`)
  }
})
