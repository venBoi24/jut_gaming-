import {
  isAllowedTrackingOrigin,
  isValidPublicPageView,
  productionTrackingOrigin,
  publicPageMetadata,
} from '../_shared/page-view-validation.ts'

Deno.test('only the canonical production HTTPS origin is accepted', () => {
  const productionOrigin = productionTrackingOrigin('https://jutgaming.vercel.app')
  if (!isAllowedTrackingOrigin('https://jutgaming.vercel.app', productionOrigin)) {
    throw new Error('Configured production origin was rejected.')
  }
  if (isAllowedTrackingOrigin('http://localhost:5173', productionOrigin)) {
    throw new Error('Localhost origin was accepted.')
  }
  if (isAllowedTrackingOrigin(null, productionOrigin)) {
    throw new Error('Missing origin was accepted.')
  }
  if (isAllowedTrackingOrigin('https://preview.example.test', productionOrigin)) {
    throw new Error('Unconfigured origin was accepted.')
  }

  for (const localOrigin of [
    'http://localhost:5173',
    'https://localhost',
    'https://dev.localhost',
    'https://127.0.0.1',
    'https://[::1]',
  ]) {
    let rejected = false
    try {
      productionTrackingOrigin(localOrigin)
    } catch (error) {
      if (!(error instanceof Error)) throw error
      rejected = true
    }
    if (!rejected) throw new Error(`Local origin was accepted as production: ${localOrigin}`)
  }
})

Deno.test('only known public routes with matching metadata are valid', () => {
  const expected = [
    ['/', 'home', null],
    ['/games/ghost-recon-breakpoint', 'games', 'ghost-recon-breakpoint'],
    ['/store/product/42', 'store', '42'],
    ['/store/sim-racing', 'store', null],
    ['/info/privacy', 'other', null],
  ] as const

  for (const [path, section, contentId] of expected) {
    if (!isValidPublicPageView(path, section, contentId)) {
      throw new Error(`Valid public route was rejected: ${path}`)
    }
  }

  for (const path of ['/admin/users', '/account', '/auth/callback', '/unknown', '/games/slug?secret=1']) {
    if (publicPageMetadata(path) !== null) {
      throw new Error(`Non-public route was accepted: ${path}`)
    }
  }

  if (isValidPublicPageView('/games/slug', 'other', 'slug')) {
    throw new Error('Mismatched route metadata was accepted.')
  }
  if (isValidPublicPageView('/', 'home', undefined)) {
    throw new Error('A missing contentId was accepted instead of explicit null.')
  }
})
