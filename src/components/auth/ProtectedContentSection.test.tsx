import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ProtectedContentSection } from './ProtectedContentSection'

const { from, useAuth } = vi.hoisted(() => ({ from: vi.fn(), useAuth: vi.fn() }))

vi.mock('../../lib/supabase', () => ({ supabase: { from } }))
vi.mock('../../lib/auth', () => ({ useAuth }))
vi.mock('react', async (importOriginal) => ({
  ...await importOriginal<typeof import('react')>(),
  useEffect: (effect: () => void) => effect(),
  useState: (initial: unknown) => [initial, vi.fn()],
}))

function render() {
  const element = ProtectedContentSection({ type: 'GAMEPLAY' })
  return renderToStaticMarkup(<MemoryRouter>{element}</MemoryRouter>)
}

describe('protected archive access', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.stubGlobal('window', { location: { pathname: '/gameplay' } })
    const query = { select: () => query, eq: () => query, order: async () => ({ data: [], error: null }) }
    from.mockReturnValue(query)
  })

  afterEach(() => vi.unstubAllGlobals())

  it('prompts a signed-out visitor to sign in without querying the archive', () => {
    useAuth.mockReturnValue({ user: null, loading: false })
    const markup = render()

    expect(from).not.toHaveBeenCalled()
    expect(markup).toContain('href="/sign-in?returnTo=%2Fgameplay"')
    expect(markup).toContain('href="/sign-up?returnTo=%2Fgameplay"')
    expect(markup).not.toContain('role="alert"')
    expect(markup).not.toContain('content is available yet')
  })

  it('waits for the session before querying or prompting', () => {
    useAuth.mockReturnValue({ user: null, loading: true })
    const markup = render()

    expect(from).not.toHaveBeenCalled()
    expect(markup).toContain('Loading archive')
    expect(markup).not.toContain('/sign-in')
  })

  it('queries the archive for a signed-in user', () => {
    useAuth.mockReturnValue({ user: { id: 'user-1' }, loading: false })
    const markup = render()

    expect(from).toHaveBeenCalledWith('protected_content')
    expect(markup).not.toContain('/sign-in')
  })
})
