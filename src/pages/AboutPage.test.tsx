import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AboutPage } from './AboutPage'

describe('About page images', () => {
  it('uses optimized artwork with original fallbacks where available', () => {
    const markup = renderToStaticMarkup(<AboutPage />)
    const story = markup.split('id="my-story"')[1].split('</section>')[0]
    const setup = markup.split('aria-labelledby="about-setup-heading"')[1].split('</section>')[0]

    expect(story).toContain('/images/about/my%20story.webp')
    expect(story).toContain('/images/about/my%20story.png')
    expect(setup).toContain('/images/homepage/desktop/Neon%20MOZA%20Racing%20Sim%20Studio.webp')
    expect(setup).toContain('/images/homepage/desktop/Neon%20MOZA%20Racing%20Sim%20Studio.png')
    expect(markup).toContain('/images/games/ghost-recon/breakpoint.webp')
  })
})

describe('About gameplay gallery', () => {
  it('shows the four local gameplay cards in order without loading players initially', () => {
    const markup = renderToStaticMarkup(<AboutPage />)
    const gallery = markup.split('id="gameplay"')[1].split('</section>')[0]
    const previewLabels = [...gallery.matchAll(/aria-label="Play ([^"]+)"/g)]
      .map((match) => match[1])

    expect(previewLabels).toEqual(['ETS 2 gameplay clip 1', 'ETS 2 gameplay clip 2', 'GTA V gameplay', 'Ghost Recon Breakpoint gameplay'])
    expect(gallery).not.toContain('<iframe')
    expect(gallery).not.toContain('<video')
    const previewImages = [...gallery.matchAll(/<img[^>]*src="([^"]+)"/g)]
      .map((match) => match[1])
    expect(previewImages).toEqual([
      '/images/games/ets2/ets%202%20update%202.jfif',
      '/images/games/ets2/ets%202%20update%201.jfif',
      '/images/games/gta-v/gta%20v%20update.jfif',
      '/images/games/ghost-recon/breakpoint%20update.jfif',
    ])
    expect(gallery).not.toContain('tiktok.com/@jutshotit/video/')
    expect(gallery).toContain('https://www.tiktok.com/@jutshotit')
  })

  it('initially disables previous and exposes next for the mobile gallery', () => {
    const markup = renderToStaticMarkup(<AboutPage />)
    const gallery = markup.split('id="gameplay"')[1].split('</section>')[0]

    expect(gallery).toMatch(/aria-label="Previous gameplay video"[^>]*disabled/)
    expect(gallery).toMatch(/aria-label="Next gameplay video"(?![^>]*disabled)/)
    expect(gallery).toContain('aria-controls="about-gameplay-gallery"')
  })
})
