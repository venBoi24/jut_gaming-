import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { homeHeroSlideshowMedia } from '../data/heroMedia'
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

describe('Mobile homepage hero', () => {
  it('starts with the existing mobile truck and preserves its navigation links', () => {
    const markup = renderToStaticMarkup(<MemoryRouter><HomePage /></MemoryRouter>)
    const hero = markup.split('class="mobile-truck-hero ')[1].split('</section>')[0]

    expect(hero).toContain('/images/homepage/slides/mobile-truck.webp')
    expect(hero).toMatch(/Welcome to[\s\S]*Gameplay[\s\S]*<h1[^>]*>JUT GAMING<\/h1>/)
    expect(hero).toContain('href="/gameplay"')
    expect(hero).toContain('href="/games"')
    expect(hero.match(/class="is-active"/g)).toHaveLength(1)
  })
})

describe('Desktop homepage hero', () => {
  it('starts with the setup image and preserves the gameplay and games links', () => {
    const markup = renderToStaticMarkup(<MemoryRouter><HomePage /></MemoryRouter>)
    const hero = markup.split('aria-label="Welcome to JUT Gaming"')[1].split('</section>')[0]

    expect(hero).toContain('/images/homepage/slides/desktop-setup.webp')
    expect(hero).toContain('href="/gameplay"')
    expect(hero).toContain('href="/games"')
    expect(hero.match(/class="home-hero__image(?:\s|")/g)).toHaveLength(1)
    expect(hero).not.toContain('Pause slideshow')
  })

  it('includes the story and driver images in the desktop slideshow only', () => {
    expect(homeHeroSlideshowMedia.desktop).toContain('/images/about/my%20story.webp')
    expect(homeHeroSlideshowMedia.desktop).toContain('/images/about/jut%20driver.webp')
    expect(homeHeroSlideshowMedia.mobile).not.toContain('/images/about/my%20story.webp')
    expect(homeHeroSlideshowMedia.mobile).not.toContain('/images/about/jut%20driver.webp')
  })
})
