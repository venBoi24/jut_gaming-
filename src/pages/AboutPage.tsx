import { type MouseEvent } from 'react'
import { ArrowDown, ExternalLink, Gamepad2, Gauge, Monitor, Music2, Play, Video } from 'lucide-react'
import { GameArtwork } from '../components/games/GameArtwork'
import { GameplayGallery } from '../components/games/GameplayGallery'
import { getGameProfile } from '../data/games'
import { homeHeroMedia } from '../data/heroMedia'
import { usePageMetadata } from '../hooks/usePageMetadata'
import './about.css'

const games = [
  {
    slug: 'euro-truck-simulator-2',
    category: 'Simulation / 01',
    title: 'Euro Truck Simulator 2',
    description: 'Long roads, changing landscapes and the rhythm of the drive.',
  },
  {
    slug: 'ghost-recon-breakpoint',
    category: 'Tactical action / 02',
    title: 'Ghost Recon Breakpoint',
    description: 'Tactical missions, stealth and a world worth exploring.',
  },
  {
    slug: 'grand-theft-auto-v',
    category: 'Open world / 03',
    title: 'Grand Theft Auto V',
    description: 'Open-world freedom, driving and unexpected moments in Los Santos.',
  },
]

const profileUrl = 'https://www.tiktok.com/@jutshotit'

function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const target = document.getElementById(event.currentTarget.hash.slice(1))
  if (!target) return
  event.preventDefault()
  target.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  })
}

export function AboutPage() {
  usePageMetadata(
    'About JUT | JUT GAMING',
    'Get to know JUT GAMING through the games, setup and gameplay behind the creator.',
  )

  return (
    <div className="about-page overflow-hidden">
      <section className="site-section hero-cinematic relative isolate overflow-hidden border-b border-white/10 px-5 pt-24 sm:px-8 lg:px-0" aria-labelledby="about-page-heading">
        <div className="hero-cinematic__grid absolute inset-0" aria-hidden="true" />
        <div className="hero-split__layout relative z-10 mx-auto grid w-full items-center gap-8 pb-12 pt-6 sm:py-12 lg:py-0">
          <div className="mx-auto w-full max-w-[860px] min-w-0 lg:pl-10 lg:pr-8 xl:pl-16 2xl:pl-20">
            <p data-reveal="up" className="about-eyebrow mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-brand" aria-hidden="true" /> JUT GAMING / Creator profile
            </p>
            <h1 id="about-page-heading" data-reveal="up" className="display-type max-w-[800px] break-words text-[clamp(2rem,5vw,5.75rem)] uppercase leading-[0.9] tracking-[-0.04em]">
              Beyond the game. <span className="block text-brand">Into the experience.</span>
            </h1>
            <p data-reveal="up" className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
              Welcome to JUT GAMING: a creator space for immersive gameplay, open roads and the moments that make each session worth sharing.
            </p>
            <div data-reveal-stagger className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#my-story" onClick={scrollToSection} className="about-button about-button--primary">Explore my world <ArrowDown size={16} aria-hidden="true" /></a>
              <a href="#gameplay" onClick={scrollToSection} className="about-button about-button--outline"><Play size={15} fill="currentColor" aria-hidden="true" /> Watch gameplay</a>
            </div>
          </div>
          <figure data-reveal="up" className="racing-stage racing-stage--about relative mx-auto w-full lg:ml-auto">
            <picture>
              <source type="image/webp" srcSet="/images/about/jut%20driver.webp" />
              <img src="/images/about/jut%20driver.png" alt="JUT GAMING at a racing simulator." width={1569} height={1002} loading="eager" {...{ fetchpriority: 'high' }} decoding="async" className="racing-stage__image" />
            </picture>
            <figcaption className="racing-stage__label">JUT GAMING <span className="text-brand" aria-hidden="true"> / </span> Creator profile</figcaption>
          </figure>
        </div>
      </section>

      <section id="my-story" className="site-section about-section px-5 sm:px-8" aria-labelledby="about-story-heading">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <figure data-reveal="image" className="about-story-image">
            <picture>
              <source type="image/webp" srcSet="/images/about/my%20story.webp" />
              <img src="/images/about/my%20story.png" alt="A JUT GAMING racing simulator with a wheel, monitor and gaming chair." width={1672} height={941} loading="lazy" decoding="async" />
            </picture>
          </figure>
          <div>
            <p className="about-eyebrow">01 / My story</p>
            <h2 id="about-story-heading" className="about-heading mt-4">It started <span className="text-brand">with a game.</span></h2>
            <p className="about-copy mt-6">JUT GAMING is a space to share the games and experiences that bring different worlds to life. From the open road to tactical action, it is about enjoying the journey and sharing it with you.</p>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
              {[
                { label: 'Gaming', icon: Gamepad2 },
                { label: 'Racing sims', icon: Gauge },
                { label: 'Setup', icon: Monitor },
                { label: 'Content', icon: Video },
              ].map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-2 sm:flex-col sm:items-start">
                  <Icon size={22} className="text-brand" aria-hidden="true" />
                  <span className="text-xs text-white/70">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-section about-section border-y border-white/10 bg-[#101116] px-5 sm:px-8" aria-labelledby="about-games-heading">
        <div className="mx-auto max-w-[1440px]">
          <p className="about-eyebrow">02 / The worlds</p>
          <div className="mb-10 mt-4 flex flex-wrap items-end justify-between gap-5">
            <h2 id="about-games-heading" className="about-heading">The games <span className="text-brand">I play.</span></h2>
            <p className="max-w-md text-sm leading-6 text-white/55">Three different worlds. One place to share the experience.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {games.map((item) => {
              const game = getGameProfile(item.slug)
              if (!game) throw new Error(`Missing game profile: ${item.slug}`)
              const aboutGame = item.slug === 'ghost-recon-breakpoint' && game.artwork
                ? { ...game, artwork: { ...game.artwork, src: '/images/games/ghost-recon/breakpoint.webp' } }
                : game
              return (
                <article key={item.slug} className="group overflow-hidden border border-white/10 bg-[#0b0b10]">
                  <GameArtwork game={aboutGame} className="aspect-[4/3] w-full" />
                  <div className="p-6">
                    <p className="about-eyebrow">{item.category}</p>
                    <h3 className="display-type mt-3 text-3xl uppercase leading-none sm:text-4xl">{item.title}</h3>
                    <p className="mt-4 text-sm leading-6 text-white/55">{item.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="site-section about-setup" aria-labelledby="about-setup-heading">
        <div className="about-setup__copy">
            <p className="about-eyebrow">03 / Behind the screen</p>
            <h2 id="about-setup-heading" className="about-heading mt-4">The setup behind <span className="text-brand">the gameplay.</span></h2>
            <p className="about-copy mt-6">The space behind the gameplay. A place to get immersed, take the wheel and explore the worlds on screen.</p>
        </div>
        <figure data-reveal="up" className="about-setup__visual">
          <picture>
            <source type="image/webp" srcSet="/images/homepage/desktop/Neon%20MOZA%20Racing%20Sim%20Studio.webp" />
            <img src={homeHeroMedia.src} alt={homeHeroMedia.alt} width={homeHeroMedia.width} height={homeHeroMedia.height} loading="lazy" decoding="async" className="about-setup__image" />
          </picture>
        </figure>
      </section>

      <section id="gameplay" className="site-section about-section border-y border-white/10 bg-[#101116] px-5 sm:px-8" aria-labelledby="about-gameplay-heading">
        <div className="mx-auto max-w-[1500px]">
          <p className="about-eyebrow">04 / What I share</p>
          <div className="mb-10 mt-4 flex flex-wrap items-end justify-between gap-5">
            <h2 id="about-gameplay-heading" className="about-heading">Real gameplay.<br /><span className="text-brand">Real moments.</span></h2>
            <div className="max-w-sm border-l-2 border-brand pl-4">
              <p className="text-sm leading-6 text-white/55">From the road to the open world, watch moments from JUT GAMING.</p>
              <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-white hover:text-brand">
                <Music2 size={16} aria-hidden="true" /> Visit @jutshotit <ExternalLink size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <GameplayGallery galleryId="about-gameplay-gallery" />
        </div>
      </section>

      <section className="site-section about-section px-5 text-center sm:px-8" aria-labelledby="about-connect-heading">
        <div className="mx-auto max-w-3xl">
          <p className="about-eyebrow">05 / Connect</p>
          <h2 id="about-connect-heading" className="about-heading mt-4">The journey doesn't <span className="text-brand">end here.</span></h2>
          <p className="about-copy mx-auto mt-6 max-w-xl">Join JUT GAMING for more gameplay, shared experiences and moments from the worlds we play.</p>
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="about-button about-button--primary mt-8"><Music2 size={17} aria-hidden="true" /> Follow on TikTok <ExternalLink size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </section>
    </div>
  )
}
