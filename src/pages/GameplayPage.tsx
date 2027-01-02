import { ArrowRight, ExternalLink, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GameplayGallery } from '../components/games/GameplayGallery'
import { usePageMetadata } from '../hooks/usePageMetadata'
import './home-highlights.css'

export function GameplayPage() {
  usePageMetadata(
    'Gameplay | JUT GAMING',
    'Watch JUT GAMING gameplay clips from Euro Truck Simulator 2, GTA V and Ghost Recon Breakpoint.',
  )

  return (
    <div className="overflow-hidden">
      <section className="site-section hero-fallback relative isolate overflow-hidden border-b border-white/10 px-5 pb-16 pt-28 sm:px-8 sm:pt-36 lg:pb-24 lg:pt-40">
        <div className="relative mx-auto grid w-full max-w-[1500px] items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="max-w-3xl">
            <p className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/55 sm:text-xs">
              <span className="h-px w-10 bg-brand" aria-hidden="true" />
              JUT GAMING / Gameplay
            </p>
            <h1 className="display-type text-[clamp(2.7rem,9vw,7.5rem)] uppercase leading-[0.86] tracking-[-0.05em]">
              Play,
              <span className="mt-2 block text-brand">as captured.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              From the open road to tactical action and city streets, watch gameplay moments from JUT GAMING.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#gameplay-library" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                Watch gameplay <Play size={15} aria-hidden="true" />
              </a>
              <Link to="/games" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/20 px-6 text-xs font-black uppercase tracking-[0.13em] text-white/80 transition-colors hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                Browse games <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <a href="#gameplay-library" className="home-highlights__collage" aria-label="Explore Euro Truck Simulator 2, Grand Theft Auto V, and Ghost Recon Breakpoint gameplay">
            <span className="home-highlights__panel home-highlights__panel--ets">
              <img src="/images/games/ets2/ets%202%20update%202.jfif" alt="" decoding="async" />
            </span>
            <span className="home-highlights__panel home-highlights__panel--gta">
              <img src="/images/games/gta-v/gta%20v%20update.jfif" alt="" decoding="async" />
            </span>
            <span className="home-highlights__panel home-highlights__panel--ghost">
              <img src="/images/games/ghost-recon/breakpoint%20update.jfif" alt="" decoding="async" />
            </span>
            <span className="home-highlights__play" aria-hidden="true"><Play size={28} fill="currentColor" /></span>
          </a>
        </div>
      </section>

      <section id="gameplay-library" aria-labelledby="gameplay-library-heading" className="site-section scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">JUT GAMING / Gameplay</p>
              <h2 id="gameplay-library-heading" className="display-type text-4xl uppercase leading-[0.94] sm:text-6xl lg:text-7xl">
                Real gameplay. <span className="text-brand">Real moments.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/55">
              Choose a clip and experience the moments behind the games.
            </p>
          </div>
          <GameplayGallery galleryId="gameplay-page-gallery" />
        </div>
      </section>

      <section className="site-section border-y border-white/10 bg-[#101116] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-brand">Follow the creator</p>
            <h2 className="display-type text-3xl uppercase leading-tight sm:text-4xl">More moments on TikTok.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">Follow JUT GAMING for more gameplay and shared experiences.</p>
          </div>
          <a href="https://www.tiktok.com/@jutshotit" target="_blank" rel="noopener noreferrer" aria-label="Visit the verified JUT GAMING TikTok profile in a new tab" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full border border-white/20 px-6 text-xs font-black uppercase tracking-[0.12em] text-white/80 transition-colors hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
            TikTok / @jutshotit <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  )
}
