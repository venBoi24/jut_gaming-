import {
  ArrowRight,
  ExternalLink,
  Gamepad2,
  Gauge,
  Map,
  MonitorCog,
  Play,
  ShoppingBag,
  Truck,
  Wrench,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { GameCard } from '../components/games/GameCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { gameProfiles } from '../data/games'
import { homeHeroMedia, mobileHomeHeroMedia } from '../data/heroMedia'
import { useReducedMotion } from '../lib/motion'
import './home-highlights.css'

const desktopHeroSlides = [
  homeHeroMedia.src.replace(/\.png$/i, '.webp'),
  '/images/games/ets2/ets%202%20update%201.webp',
  '/images/games/ghost-recon/breakpoint.webp',
  '/images/games/gta-v/gta%20v.webp',
] as const

const mobileHeroSlides = [
  mobileHomeHeroMedia.src.replace(/\.png$/i, '.webp'),
  '/images/games/ets2/ets%202%20update%202.webp',
  '/images/games/ghost-recon/breakpoint%20update.webp',
  '/images/games/gta-v/gta%20v%20update.webp',
] as const

function useHeroSlideshow(slides: readonly string[], mediaQuery: string) {
  const reduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [visibleSlides, setVisibleSlides] = useState<number[]>([0])

  useEffect(() => {
    const query = window.matchMedia(mediaQuery)
    const update = () => setEnabled(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [mediaQuery])

  useEffect(() => {
    if (!enabled || reduceMotion) return

    let cancelled = false
    let frame = 0
    let timer = 0
    let image: HTMLImageElement | undefined
    const started = window.performance.now()
    const loadNext = (index: number, attempts: number) => {
      if (cancelled || attempts >= slides.length - 1) return

      image = new Image()
      image.onload = () => {
        if (cancelled) return
        setVisibleSlides((slides) => slides.includes(index) ? slides : [...slides, index])
        timer = window.setTimeout(() => {
          frame = window.requestAnimationFrame(() => {
            frame = window.requestAnimationFrame(() => setActiveSlide(index))
          })
        }, Math.max(0, 6500 - (window.performance.now() - started)))
      }
      image.onerror = () => {
        console.error(`Unable to load homepage slideshow image: ${slides[index]}`)
        loadNext((index + 1) % slides.length, attempts + 1)
      }
      image.src = slides[index]
    }

    loadNext((activeSlide + 1) % slides.length, 0)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      window.cancelAnimationFrame(frame)
      if (image) {
        image.onload = null
        image.onerror = null
      }
    }
  }, [activeSlide, enabled, reduceMotion, slides])

  return { activeSlide, visibleSlides }
}

function DesktopHeroSlideshow() {
  const { activeSlide, visibleSlides } = useHeroSlideshow(desktopHeroSlides, '(min-width: 1024px)')

  return (
    <section className="home-hero home-section home-section--hero relative isolate hidden overflow-hidden lg:block" aria-label="Welcome to JUT Gaming">
      <div className="home-hero__images" aria-hidden="true">
        {desktopHeroSlides.map((src, index) => {
          if (!visibleSlides.includes(index)) return null
          const className = `home-hero__image${index === activeSlide ? ' is-active' : ''}`
          return index === 0 ? (
            <picture key={src}>
              <source media="(min-width: 1024px)" srcSet={src} type="image/webp" />
              <img alt="" className={className} decoding="async" />
            </picture>
          ) : (
            <img key={src} src={src} alt="" className={className} decoding="async" />
          )
        })}
      </div>
      <div className="home-hero__content relative z-10 mx-auto flex w-full max-w-[1720px] items-center">
        <HeroCopy className="w-full max-w-[680px] px-10 xl:px-16 2xl:px-20" />
      </div>
    </section>
  )
}

function HeroCopy({ className }: { className: string }) {
  return (
    <div className={className}>
      <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-white/55 sm:text-xs">
        <span className="h-px w-10 bg-brand" />
        Welcome to
      </p>
      <h1 className="display-type max-w-[800px] text-[clamp(3.25rem,7.5vw,8rem)] uppercase leading-[0.82] tracking-[-0.045em]">
        JUT GAMING
      </h1>
      <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand sm:text-xs">
        RACING <span className="px-1 text-white/35">•</span> SIMULATION{' '}
        <span className="px-1 text-white/35">•</span> GAMEPLAY{' '}
        <span className="px-1 text-white/35">•</span> SETUP
      </p>
      <p className="mt-6 max-w-xl text-base leading-7 text-white/68 sm:text-lg">
        A creator hub for gameplay, sims, racing and my gaming setup. Real gameplay, honest setups and the games I enjoy.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/gameplay"
          className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-brand px-6 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#ff514a] focus-visible:outline-brand"
        >
          <Play size={16} fill="currentColor" aria-hidden="true" />
          Watch Latest
        </Link>
        <Link
          to="/games"
          className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/20 bg-black/10 px-6 text-sm font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md transition hover:border-white/50"
        >
          Explore Games
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

const featureItems = [
  {
    title: 'Gameplays',
    description: 'Real and immersive gameplay',
    icon: Play,
    to: '/gameplay',
  },
  {
    title: 'Racing & Sims',
    description: 'Driving, trucking and simulation',
    icon: Gauge,
    to: '/games',
  },
  {
    title: 'Setup & Gear',
    description: 'My gaming setup and workflow',
    icon: Wrench,
    to: '/setup',
  },
  {
    title: 'Maps & Mods',
    description: 'Useful mods, maps and tools',
    icon: Map,
    to: '/maps-mods',
  },
]

export function HomePage() {
  const { activeSlide: mobileSlide, visibleSlides: visibleMobileSlides } =
    useHeroSlideshow(mobileHeroSlides, '(max-width: 767px)')

  return (
    <div id="top" className="overflow-hidden">
      <section className="mobile-truck-hero home-section home-section--hero relative isolate overflow-hidden md:hidden">
        <div className="mobile-truck-hero__visual">
          <picture>
            <source
              type="image/webp"
              media="(max-width: 767px)"
              srcSet={mobileHomeHeroMedia.src.replace(/\.png$/i, '.webp')}
            />
            <source media="(max-width: 767px)" srcSet={mobileHomeHeroMedia.src} />
            <img
              alt={mobileSlide === 0 ? mobileHomeHeroMedia.alt : ''}
              aria-hidden={mobileSlide !== 0}
              width={mobileHomeHeroMedia.width}
              height={mobileHomeHeroMedia.height}
              loading="eager"
              {...{ fetchpriority: 'high' }}
              decoding="async"
              data-reveal="none"
              className={mobileSlide === 0 ? 'is-active' : ''}
            />
          </picture>
          {mobileHeroSlides.slice(1).map((src, index) => {
            const slideIndex = index + 1
            return visibleMobileSlides.includes(slideIndex) ? (
              <img
                key={src}
                src={src}
                alt=""
                aria-hidden="true"
                decoding="async"
                className={mobileSlide === slideIndex ? 'is-active' : ''}
              />
            ) : null
          })}
        </div>
        <div className="mobile-truck-hero__content relative z-10 mx-auto max-w-lg px-5 pb-10">
          <p data-reveal="up" className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-white/75">
            <span className="h-px w-10 bg-brand" />
            Welcome to
          </p>
          <p data-reveal="up" className="mt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-brand">
            Gameplay <span className="text-white/60">•</span> Setup <span className="text-white/60">•</span> Mods
          </p>
          <h1 data-reveal="up" className="display-type mt-2 text-[clamp(3.75rem,15vw,5.25rem)] uppercase leading-[0.86] tracking-[-0.045em]">
            JUT GAMING
          </h1>
          <p data-reveal="up" className="mt-4 text-[11px] font-bold uppercase leading-5 tracking-[0.09em] text-white/85">
            Sim Racing <span className="text-brand">•</span> Open World <span className="text-brand">•</span> Tactical Action
          </p>
          <p data-reveal="up" className="mt-4 max-w-md text-sm leading-6 text-white/75">
            Gameplay, setups, mods and real gaming experiences from ETS2, Ghost Recon Breakpoint and GTA V.
          </p>
          <div data-reveal-stagger className="mt-6 grid grid-cols-2 gap-2">
            <Link
              to="/gameplay"
              className="inline-flex min-h-12 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-brand px-1 text-[9px] font-bold uppercase tracking-[0.05em] text-white transition hover:bg-[#ff514a] sm:text-[10px]"
            >
              <Play size={14} fill="currentColor" aria-hidden="true" />
              Watch Gameplay
            </Link>
            <Link
              to="/games"
              className="inline-flex min-h-12 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-white/30 bg-black/20 px-1 text-[9px] font-bold uppercase tracking-[0.05em] text-white backdrop-blur-md transition hover:border-white/60 sm:text-[10px]"
            >
              Explore Games
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="hero-cinematic home-section home-section--hero relative isolate hidden overflow-hidden px-5 pt-24 sm:px-8 md:block md:pt-28 lg:hidden"
      >
        <div className="hero-cinematic__grid absolute inset-0" aria-hidden="true" />
        <div className="hero-split__layout relative z-10 mx-auto grid w-full grid-cols-1 items-center gap-8 py-10 md:py-14 lg:grid-cols-2 lg:gap-0 lg:py-0">
          <HeroCopy className="hero-split__copy mx-auto w-full max-w-[860px] min-w-0 px-5 sm:px-8 lg:pl-10 lg:pr-8 xl:pl-16 2xl:pl-20" />

          <div
            className="racing-stage relative mx-auto w-full max-w-[680px] lg:mx-0 lg:max-w-none"
          >
            <picture>
              <source
                type="image/webp"
                media="(min-width: 768px) and (max-width: 1023px)"
                srcSet={homeHeroMedia.src.replace(/\.png$/i, '.webp')}
              />
              <source media="(min-width: 768px) and (max-width: 1023px)" srcSet={homeHeroMedia.src} />
              <img
                alt={homeHeroMedia.alt}
                width={homeHeroMedia.width}
                height={homeHeroMedia.height}
                loading="eager"
                {...{ fetchpriority: 'high' }}
                decoding="async"
                className="racing-stage__image"
              />
            </picture>
          </div>
        </div>
      </section>

      <DesktopHeroSlideshow />

      <section className="home-feature-section relative z-20" aria-label="JUT Gaming highlights">
        <div className="feature-glass mx-auto grid max-w-[1720px] grid-cols-2 overflow-hidden rounded-[1.5rem] md:grid-cols-4">
          {featureItems.map((item, index) => {
            const Icon = item.icon
            return (
              <Link
                key={item.title}
                to={item.to}
                className={`group flex min-h-[118px] items-center gap-3 px-4 py-5 transition hover:bg-white/[0.035] sm:px-6 md:min-h-[128px] ${
                  index % 2 === 1 ? 'border-l border-white/[0.07]' : ''
                } ${index > 1 ? 'border-t border-white/[0.07] md:border-t-0' : ''} ${
                  index > 0 ? 'md:border-l md:border-white/[0.07]' : ''
                }`}
              >
                <Icon
                  size={24}
                  strokeWidth={1.8}
                  className="shrink-0 text-brand transition group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h2 className="font-semibold text-xs uppercase leading-5 tracking-[0.08em] text-white sm:text-sm">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[10px] leading-4 text-white/45 sm:text-xs">
                    {item.description}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section
        id="about"
        aria-labelledby="homepage-about-heading"
        className="home-section relative isolate overflow-hidden bg-[#101116] px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
      >
        <div className="relative mx-auto grid max-w-[1720px] items-center gap-8 sm:gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:gap-16">
          <figure
            data-reveal="image"
            className="relative isolate mx-auto w-full max-w-[680px] rounded-[1.5rem] border border-brand/60 bg-brand/10 p-1.5 shadow-[0_24px_70px_rgba(238,62,55,0.12)] lg:mx-0"
          >
            <picture>
              <source type="image/webp" srcSet="/images/about/jut%20driver.webp" />
              <img
                src="/images/about/jut%20driver.png"
                alt="JUT GAMING creator at a racing simulator with the steering wheel and driving game screens visible."
                width={1569}
                height={1002}
                loading="lazy"
                decoding="async"
                className="block aspect-[3/2] w-full rounded-[1.1rem] object-cover object-[68%_center]"
              />
            </picture>
          </figure>

          <div className="max-w-2xl lg:py-8">
            <p
              data-reveal="up"
              className="mb-5 text-[11px] font-bold uppercase tracking-[0.24em] text-brand sm:text-xs"
            >
              01 / ABOUT JUT
            </p>
            <h2
              id="homepage-about-heading"
              data-reveal="up"
              className="display-type text-[clamp(2rem,7vw,3rem)] uppercase leading-[0.88] tracking-[-0.035em] lg:text-[clamp(2.5rem,4vw,4.25rem)]"
            >
              <span className="block">One creator.</span>
              <span className="mt-2 block text-silver">Three worlds of play.</span>
            </h2>
            <p
              data-reveal="up"
              className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
            >
              JUT Gaming brings driving, tactical action and open-world experiences into one cinematic
              creator portfolio. This is the home for verified gameplay moments, ETS2 content and the
              gaming identity behind JUT.
            </p>
            <Link
              data-reveal="up"
              to="/about"
              className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-brand px-6 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              About JUT
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="games" className="home-section scroll-mt-24 bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <div>
            <div className="mb-10 max-w-3xl md:mb-14">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
                MY GAMES
              </p>
              <h2 className="display-type text-[clamp(1.75rem,8vw,3rem)] uppercase leading-[0.92] sm:text-5xl lg:text-6xl">
                THE WORLDS JUT PLAYS
              </h2>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
                Gaming is more than just playing for JUT. It&apos;s about exploring new worlds,
                taking on challenges, discovering incredible experiences and enjoying every moment
                behind the screen.
              </p>
              <p className="mt-3 max-w-3xl text-xs leading-6 text-white/45 sm:text-sm">
                From long-haul trucking and tactical missions to open-world adventures, these are
                some of the games that keep me coming back.
              </p>
            </div>
          </div>

          <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
            {gameProfiles.map((game) => (
              <div key={game.slug} className="h-full">
                <GameCard game={game} />
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[10px] leading-5 text-white/40">
            Publisher artwork is not embedded until its reuse permission is confirmed. Open a
            profile for official sources, platform details and PC requirements.
          </p>
        </div>
      </section>

      <section id="highlights" className="home-section px-5 py-20 sm:px-8 md:py-28" aria-labelledby="homepage-highlights-heading">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-10">
            <div>
              <p className="mb-4 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
                03 / Gameplay <span className="h-px w-14 bg-brand" aria-hidden="true" />
              </p>
              <h2 id="homepage-highlights-heading" className="display-type text-[clamp(1.75rem,8vw,3rem)] uppercase leading-[0.92] sm:text-5xl lg:text-6xl">
                Selected <span className="text-brand">highlights</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
                A reserved editorial space for authentic JUT gameplay.
              </p>
            </div>
            <Link
              to="/gameplay"
              className="inline-flex min-h-12 items-center gap-5 border-2 border-brand px-6 text-xs font-bold uppercase tracking-[0.12em] transition-colors hover:bg-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              Watch more <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <Link
            to="/gameplay"
            className="home-highlights__collage"
            data-reveal="up"
            aria-label="Explore Euro Truck Simulator 2, Grand Theft Auto V, and Ghost Recon Breakpoint gameplay"
          >
            <span className="home-highlights__panel home-highlights__panel--ets">
              <img src="/images/games/ets2/ets%202%20update%202.jfif" alt="" loading="lazy" decoding="async" />
            </span>
            <span className="home-highlights__panel home-highlights__panel--gta">
              <img src="/images/games/gta-v/gta%20v%20update.jfif" alt="" loading="lazy" decoding="async" />
            </span>
            <span className="home-highlights__panel home-highlights__panel--ghost">
              <img src="/images/games/ghost-recon/breakpoint%20update.jfif" alt="" loading="lazy" decoding="async" />
            </span>
            <span className="home-highlights__play" aria-hidden="true"><Play size={28} fill="currentColor" /></span>
          </Link>
        </div>
      </section>

      <section id="maps-mods" className="home-section bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <div>
            <SectionHeading
              eyebrow="04 / ETS2"
              title="Maps and modifications"
              copy="A future editorial collection for verified routes, compatible maps and authentic modifications."
            />
          </div>

          <div className="grid overflow-hidden border border-white/10 md:grid-cols-2">
            <div>
              <Link
                to="/maps-mods"
                className="group relative block min-h-[280px] border-b border-white/10 p-7 transition hover:bg-brand/[0.035] sm:p-10 md:border-b-0 md:border-r"
              >
                <Map size={30} className="text-brand" aria-hidden="true" />
                <div className="absolute bottom-7 left-7 right-7 sm:bottom-10 sm:left-10 sm:right-10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/35">Euro Truck Simulator 2</p>
                  <h3 className="mt-3 display-type text-4xl uppercase">Maps</h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-white/50">
                    Authentic map screenshots and verified compatibility will appear here.
                  </p>
                </div>
              </Link>
            </div>
            <div>
              <Link
                to="/maps-mods"
                className="group relative block min-h-[280px] p-7 transition hover:bg-brand/[0.035] sm:p-10"
              >
                <MonitorCog size={30} className="text-brand" aria-hidden="true" />
                <div className="absolute bottom-7 left-7 right-7 sm:bottom-10 sm:left-10 sm:right-10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/35">Customization</p>
                  <h3 className="mt-3 display-type text-4xl uppercase">Mods</h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-white/50">
                    Confirmed trucks, trailers, graphics and environment modifications.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="setup" className="home-section px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <SectionHeading
                eyebrow="05 / Gaming Setup"
                title="Built around the play"
                copy="A dedicated presentation for JUT's authentic equipment and setup."
              />
              <p className="max-w-lg text-sm leading-7 text-white/50">
                Equipment names, specifications and photographs remain pending confirmation.
              </p>
              <Link
                to="/setup"
                className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-brand/70 pb-2 text-xs font-bold uppercase tracking-[0.16em] transition hover:text-brand"
              >
                View setup
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div>
              <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-panel">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(238,62,55,0.12),transparent_28%)]" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center">
                    <Gamepad2 className="mx-auto mb-5 text-brand" size={38} aria-hidden="true" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                      Authentic setup photograph needed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="store" className="home-section bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <div>
            <SectionHeading
              eyebrow="06 / Gaming Store"
              title="Equipment for the next session"
              copy="A separate commercial preview for verified racing equipment and gaming accessories."
            />
          </div>

          <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
              {[
                { icon: Truck, label: 'Racing equipment', note: 'Models and prices pending' },
                { icon: Gamepad2, label: 'Gaming accessories', note: 'Inventory pending' },
                { icon: ShoppingBag, label: 'Shop enquiries', note: 'Ordering model pending' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="h-full">
                    <Link
                      to="/store"
                      className="group block h-full min-h-52 bg-ink p-6 transition hover:bg-brand/[0.035] sm:p-8"
                    >
                      <Icon size={26} className="text-brand" aria-hidden="true" />
                      <p className="mt-14 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">
                        {item.note}
                      </p>
                      <h3 className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-white/80">{item.label}</h3>
                    </Link>
                  </div>
                )
              })}
          </div>

          <div>
            <Link
              to="/store"
              className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-brand/70 pb-2 text-xs font-bold uppercase tracking-[0.16em] transition hover:text-brand"
            >
              Open gaming store
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="contact" className="home-section px-5 py-20 sm:px-8 md:py-28">
        <div>
          <div className="mx-auto flex max-w-[1720px] flex-col gap-8 border-t border-white/10 pt-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">07 / Contact</p>
              <h2 className="display-type max-w-3xl text-4xl uppercase sm:text-6xl">
                Follow the next highlight.
              </h2>
            </div>
            <a
              href="https://www.tiktok.com/@jutshotit"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-3 border-b border-brand pb-2 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:text-brand"
            >
              Open TikTok
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
