import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { invoke, route } = vi.hoisted(() => ({
  invoke: vi.fn(),
  route: { pathname: '/gameplay', cleanup: () => {} },
}))

vi.mock('./supabase', () => ({ supabase: { functions: { invoke } } }))
vi.mock('react', () => ({ useEffect: (effect: () => () => void) => { route.cleanup = effect() } }))
vi.mock('react-router-dom', () => ({ useLocation: () => ({ pathname: route.pathname }) }))

type RenderOptions = {
  callback: (token: string) => void
  'error-callback': (code: string) => void
}

describe('page-view Turnstile integration', () => {
  const removeContainer = vi.fn()
  const render = vi.fn((_container: HTMLElement, _options: RenderOptions) => 'widget-1')
  const execute = vi.fn()
  const remove = vi.fn()

  beforeEach(() => {
    vi.resetModules()
    vi.clearAllMocks()
    route.pathname = '/gameplay'
    vi.stubEnv('DEV', false)
    vi.stubEnv('VITE_SITE_ORIGIN', 'https://example.test')
    vi.stubEnv('VITE_TURNSTILE_SITE_KEY', 'test-site-key')
    vi.stubGlobal('window', {
      location: { origin: 'https://example.test', hostname: 'example.test' },
      setTimeout,
      clearTimeout,
      turnstile: { render, execute, remove },
    })
    vi.stubGlobal('document', {
      referrer: '',
      createElement: () => ({ style: {}, remove: removeContainer }),
      body: { append: vi.fn() },
    })
    vi.stubGlobal('navigator', { userAgent: 'test browser' })
    vi.stubGlobal('sessionStorage', { getItem: () => null, setItem: vi.fn() })
    invoke.mockResolvedValue({ error: null })
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('executes a supported challenge and submits the verified token with the page view', async () => {
    const { PageViewTracker } = await import('./analytics')
    PageViewTracker()

    await vi.waitFor(() => expect(render).toHaveBeenCalledOnce())
    const options = render.mock.calls[0][1]
    expect(options).toMatchObject({
      sitekey: 'test-site-key',
      action: 'page_view',
      execution: 'execute',
      appearance: 'interaction-only',
    })
    expect(options).not.toHaveProperty('size')
    expect(execute).toHaveBeenCalledWith('widget-1')
    expect(invoke).not.toHaveBeenCalled()

    options.callback('verified-token')
    await vi.waitFor(() => expect(invoke).toHaveBeenCalledOnce())
    expect(invoke).toHaveBeenCalledWith('track-page-view', {
      body: expect.objectContaining({
        pagePath: '/gameplay',
        section: 'gameplay',
        turnstileToken: 'verified-token',
      }),
    })
    expect(remove).toHaveBeenCalledWith('widget-1')
    expect(removeContainer).toHaveBeenCalledOnce()
  })

  it('does not submit a page view when the challenge fails', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { PageViewTracker } = await import('./analytics')
    PageViewTracker()

    await vi.waitFor(() => expect(render).toHaveBeenCalledOnce())
    render.mock.calls[0][1]['error-callback']('110100')

    await vi.waitFor(() => expect(warn).toHaveBeenCalledWith('Page-view tracking is currently unavailable.'))
    expect(invoke).not.toHaveBeenCalled()
    expect(remove).toHaveBeenCalledWith('widget-1')
    expect(removeContainer).toHaveBeenCalledOnce()
  })

  it('cancels a pending challenge on navigation and submits only the new page', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { PageViewTracker } = await import('./analytics')
    PageViewTracker()
    await vi.waitFor(() => expect(render).toHaveBeenCalledOnce())

    route.cleanup()
    expect(remove).toHaveBeenCalledWith('widget-1')
    expect(removeContainer).toHaveBeenCalledOnce()

    route.pathname = '/store'
    PageViewTracker()
    await vi.waitFor(() => expect(render).toHaveBeenCalledTimes(2))
    render.mock.calls[0][1].callback('stale-token')
    render.mock.calls[1][1].callback('current-token')

    await vi.waitFor(() => expect(invoke).toHaveBeenCalled())
    expect(invoke).toHaveBeenCalledOnce()
    expect(invoke).toHaveBeenCalledWith('track-page-view', {
      body: expect.objectContaining({ pagePath: '/store', turnstileToken: 'current-token' }),
    })
    expect(warn).not.toHaveBeenCalled()
  })

  it('does not start a challenge for a page left before Turnstile was ready', async () => {
    const { PageViewTracker } = await import('./analytics')
    PageViewTracker()
    route.cleanup()
    await new Promise((resolve) => setTimeout(resolve))

    expect(render).not.toHaveBeenCalled()
  })

  it('warns when the page-view submission fails after verification', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    invoke.mockResolvedValue({ error: new Error('tracking unavailable') })
    const { PageViewTracker } = await import('./analytics')
    PageViewTracker()

    await vi.waitFor(() => expect(render).toHaveBeenCalledOnce())
    render.mock.calls[0][1].callback('verified-token')

    await vi.waitFor(() => expect(warn).toHaveBeenCalledWith('Page-view tracking is currently unavailable.'))
    expect(invoke).toHaveBeenCalledOnce()
  })
})
