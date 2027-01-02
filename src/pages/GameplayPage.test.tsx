import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { GameplayPage } from './GameplayPage'

describe('Gameplay page', () => {
  it('places the homepage collage before the four shared clips', () => {
    const markup = renderToStaticMarkup(<MemoryRouter><GameplayPage /></MemoryRouter>)
    const hero = markup.split('id="gameplay-library"')[0]
    const gallery = markup.split('id="gameplay-library"')[1].split('</section>')[0]

    expect(hero).toContain('/images/games/ets2/ets%202%20update%202.jfif')
    expect(hero).toContain('/images/games/gta-v/gta%20v%20update.jfif')
    expect(hero).toContain('/images/games/ghost-recon/breakpoint%20update.jfif')
    expect(hero).toContain('href="#gameplay-library"')
    expect([...gallery.matchAll(/aria-label="Play ([^"]+)"/g)].map((match) => match[1])).toEqual([
      'ETS 2 gameplay clip 1',
      'ETS 2 gameplay clip 2',
      'GTA V gameplay',
      'Ghost Recon Breakpoint gameplay',
    ])
    expect(gallery).toContain('aria-controls="gameplay-page-gallery"')
    expect(gallery).not.toContain('<video')
    expect(markup).not.toContain('Members archive')
    expect(markup).not.toContain('Unlock archive')
    expect(markup).not.toContain('href="/sign-in')
  })
})
