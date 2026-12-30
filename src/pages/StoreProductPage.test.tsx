import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { StoreProductPage } from './StoreProductPage'

vi.mock('../lib/auth', () => ({ useAuth: () => ({ user: null, loading: true }) }))

describe('StoreProductPage access', () => {
  it('shows no product information while the session is still being checked', () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/store/product/pxn-v99']}>
        <Routes><Route path="/store/product/:id" element={<StoreProductPage />} /></Routes>
      </MemoryRouter>,
    )

    expect(markup).toContain('Checking your session')
    expect(markup).not.toContain('PXN V99')
  })
})
