import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { StoreProductPage } from './StoreProductPage'

const { useAuth } = vi.hoisted(() => ({ useAuth: vi.fn() }))
vi.mock('../lib/auth', () => ({ useAuth }))
vi.mock('../components/store/ProductMedia', () => ({ ProductMedia: () => null }))

describe('StoreProductPage access', () => {
  beforeEach(() => useAuth.mockReturnValue({ user: null, loading: true }))

  it('shows no product information while the session is still being checked', () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/store/product/pxn-v99']}>
        <Routes><Route path="/store/product/:id" element={<StoreProductPage />} /></Routes>
      </MemoryRouter>,
    )

    expect(markup).toContain('Checking your session')
    expect(markup).not.toContain('PXN V99')
  })

  it.each(['email', 'google'])('allows the same product page for an authenticated %s user', (provider) => {
    useAuth.mockReturnValue({ user: { id: 'user-id', app_metadata: { provider } }, loading: false })
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/store/product/pxn-v99']}>
        <Routes><Route path="/store/product/:id" element={<StoreProductPage />} /></Routes>
      </MemoryRouter>,
    )
    expect(markup).toContain('PXN V99')
    expect(markup).toContain('Model overview')
  })
})
