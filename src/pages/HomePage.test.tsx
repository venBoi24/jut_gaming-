import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { HomePage } from './HomePage'

describe('Homepage gameplay highlights', () => {
  it('presents the three updated game images in one collage linking to gameplay', () => {
    const markup = renderToStaticMarkup(<MemoryRouter><HomePage /></MemoryRouter>)
    const highlights = markup.split('id="highlights"')[1].split('</section>')[0]
    const images = [...highlights.matchAll(/<img[^>]*src="([^"]+)"/g)]
      .map((match) => match[1])

    expect(images).toEqual([
      '/images/games/ets2/ets%202%20update%202.jfif',
      '/images/games/gta-v/gta%20v%20update.jfif',
      '/images/games/ghost-recon/breakpoint%20update.jfif',
    ])
    expect(highlights.match(/href="\/gameplay"/g)).toHaveLength(2)
    expect(highlights).not.toContain('<video')
    expect(highlights).not.toContain('<iframe')
  })
})
