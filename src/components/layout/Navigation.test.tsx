import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { Navigation } from './Navigation'

vi.mock('../../lib/auth', () => ({
  useAuth: () => ({ user: null, signOut: vi.fn() }),
}))
vi.mock('../../lib/supabase', () => ({ supabase: {} }))
vi.mock('../../lib/motion', () => ({ useReducedMotion: () => true }))

function mobileNavigation(path: string) {
  const markup = renderToStaticMarkup(
    <MemoryRouter initialEntries={[path]}>
      <Navigation />
    </MemoryRouter>,
  )
  const nav = markup.match(/<nav[^>]*aria-label="Mobile navigation"[\s\S]*?<\/nav>/)
  expect(nav).not.toBeNull()
  return nav![0]
}

describe('mobile navigation', () => {
  it('renders the five destinations in order, with Store in the center', () => {
    const nav = mobileNavigation('/')
    expect([...nav.matchAll(/href="([^"]+)"/g)].map((match) => match[1]))
      .toEqual(['/', '/about', '/store', '/setup', '/account'])
    expect(nav).toContain('>My Account</span>')
  })

  it.each([
    ['/', '/'],
    ['/about', '/about'],
    ['/store/product/example', '/store'],
    ['/setup', '/setup'],
    ['/account/settings', '/account'],
  ])('marks %s as active for %s', (path, target) => {
    const nav = mobileNavigation(path)
    const active = nav.match(/<a\b[^>]*aria-current="page"[^>]*>/g) ?? []
    expect(active).toHaveLength(1)
    expect(active[0]).toContain(`href="${target}"`)
  })
})
