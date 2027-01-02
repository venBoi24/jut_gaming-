import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { EldoradoPage, MapsModsPage } from './MapsModsPage'

describe('Maps and mods page', () => {
  it('shows four map projects with mobile artwork and labelled assistance prices', () => {
    const markup = renderToStaticMarkup(<MemoryRouter><MapsModsPage /></MemoryRouter>)
    const featured = markup.split('id="featured-maps"')[1].split('</section>')[0]

    for (const id of ['eldorado', 'eaa', 'promods', 'rbr']) {
      expect(featured).toContain(`${id}-card-480.webp 480w`)
      expect(featured).toContain(`${id}-card-720.webp 720w`)
      expect(featured).not.toContain(`${id}-desktop.webp`)
    }
    expect(featured.match(/View details/g)).toHaveLength(4)
    expect(featured).toContain('Setup assistance:')
    expect(featured).toContain('TZS 19,684')
    expect(featured).toContain('TZS 5,920')
    expect(featured).toContain('TZS 5,000')
    expect(featured).toContain('TZS 23,181')
    expect(featured).toContain('aria-pressed="true"')
    expect(markup).toContain('id="mod-collection"')
    expect(markup).toContain('No mods are listed yet.')
    expect(featured).toContain('href="/maps-mods/eldorado"')
  })

  it('shows Eldorado details and identifies version compatibility as unconfirmed', () => {
    const markup = renderToStaticMarkup(<MemoryRouter><EldoradoPage /></MemoryRouter>)

    expect(markup).toContain('Eldorado')
    for (const version of ['1.60', '1.61', '1.62']) {
      expect(markup).toContain(`ETS2 ${version}`)
    }
    expect(markup).toContain('compatibility depends on the specific Eldorado release and is not yet confirmed')
    expect(markup).toContain('Confirm before download')
    expect(markup).toContain('TZS 19,684')
    expect(markup).toContain('href="https://wa.me/')
    expect(markup).toContain('href="/maps-mods#featured-maps"')
  })
})
