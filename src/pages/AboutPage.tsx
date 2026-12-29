import { ArrowRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GameArtwork } from '../components/games/GameArtwork'
import { SectionHeading } from '../components/ui/SectionHeading'
import { getGameProfile } from '../data/games'
import { usePageMetadata } from '../hooks/usePageMetadata'

const gamingInterests = [
  {
    number: '01',
    slug: 'euro-truck-simulator-2',
    category: 'Simulation driving',
    title: 'Euro Truck\nSimulator 2',
    detail: 'A driving simulation interest.',
  },
  {
    number: '02',
    slug: 'ghost-recon-breakpoint',
    category: 'Tactical action',
    title: 'Ghost Recon\nBreakpoint',
    detail: 'A tactical action interest.',
  },
  {
    number: '03',
    slug: 'grand-theft-auto-v',
    category: 'Open world',
    title: 'Grand Theft\nAuto V',
    detail: 'An open-world gaming interest.',
  },
]

const destinations = [
  { label: 'Explore Games', to: '/games' },
  { label: 'Gameplay', to: '/gameplay' },
  { label: 'Maps & Mods', to: '/maps-mods' },
  { label: 'Gaming Store', to: '/store' },
]

export function AboutPage() {
  usePageMetadata(
    'About JUT | JUT GAMING',
    'Meet JUT GAMING and explore its verified interests in Euro Truck Simulator 2, Ghost Recon Breakpoint, GTA V and racing simulation.',
  )

  return (
    <div className="overflow-hidden">
      <section
        aria-labelledby="about-page-heading"
        className="hero-cinematic relative isolate overflow-hidden border-b border-white/10 px-5 pt-20 sm:px-8 sm:pt-28 lg:px-0 lg:pt-20"
      >
        <div className="hero-cinematic__grid absolute inset-0" aria-hidden="true" />

        <div className="hero-split__layout relative z-10 mx-auto grid w-full grid-cols-1 items-center gap-8 pb-16 pt-6 sm:py-12 lg:py-0">
          <div className="mx-auto w-full max-w-[860px] min-w-0 lg:pl-10 lg:pr-8 xl:pl-16 2xl:pl-20">
            <p
              className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/55 sm:text-xs"
            >
              <span className="h-px w-10 bg-brand" aria-hidden="true" />
              JUT SHOT IT / CREATOR PROFILE
            </p>

            <h1
              id="about-page-heading"
              className="display-type max-w-[800px] text-[clamp(3.25rem,7.5vw,8rem)] uppercase leading-[0.82] tracking-[-0.045em]"
            >
              JUT GAMING
              <span className="mt-2 block text-brand">AT THE WHEEL.</span>
            </h1>

            <p
              className="mt-6 max-w-xl text-base leading-7 text-white/68 sm:text-lg"
            >
              A creator space for racing simulation, tactical action and open-world play, built
              around the sessions, setups and games worth sharing.
            </p>

            <div
              data-reveal-stagger
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <Link
                to="/games"
                className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-brand px-6 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
              >
                EXPLORE THE GAMES
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link
                to="/gameplay"
                className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border border-white/20 bg-black/10 px-6 text-sm font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md transition-colors hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
              >
                EXPLORE GAMEPLAY
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <figure
            data-reveal="image"
            className="relative isolate mx-auto w-full max-w-[680px] overflow-hidden rounded-[1.5rem] border border-brand/35 bg-brand/[0.04] p-1.5 shadow-[0_24px_70px_rgba(238,62,55,0.12)] lg:ml-auto"
          >
            <img
              src="/images/about/jut%20driver.png"
              alt="JUT GAMING creator seated at a racing simulator with the steering wheel and driving game screens visible."
              width={1569}
              height={1002}
              loading="eager"
              decoding="async"
              ref={(image) => image?.setAttribute('fetchpriority', 'high')}
              className="block aspect-[3/2] w-full rounded-[1.1rem] object-cover object-[68%_center]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-[1.1rem] bg-gradient-to-t from-black/45 via-transparent to-transparent"
            />
            <figcaption className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/20 bg-black/65 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur-md sm:bottom-5 sm:right-5">
              <span>JUT GAMING</span>
              <span className="text-brand" aria-hidden="true">/</span>
              <span>RACING SIMULATION</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        className="px-5 py-20 sm:px-8 md:py-28"
        aria-labelledby="about-introduction-heading"
      >
        <div className="mx-auto grid max-w-[1720px] gap-8 lg:grid-cols-[0.62fr_1.38fr] lg:gap-12">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand">
            01 / Creator Introduction
          </p>
          <div>
            <h2
              id="about-introduction-heading"
              className="display-type max-w-5xl text-4xl uppercase leading-[0.94] sm:text-5xl lg:text-7xl"
            >
              A focused mix of worlds and play styles.
            </h2>
            <p className="mt-7 max-w-3xl text-base leading-8 text-white/60 sm:text-lg">
              JUT GAMING brings together the open roads of Euro Truck Simulator 2, the tactical
              action of Ghost Recon Breakpoint, and the open-world setting of Grand Theft Auto V.
              Each offers a different pace and experience to explore.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <div>
            <SectionHeading
              eyebrow="02 / Gaming Identity"
              title="Three distinct worlds of play."
              copy="Driving simulation, tactical action and open-world play come together in the JUT GAMING identity."
            />
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {gamingInterests.map((interest) => {
              const game = getGameProfile(interest.slug)
              if (!game) throw new Error(`Missing game profile: ${interest.slug}`)

              return (
                <article
                  key={interest.number}
                  data-reveal="image"
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink p-5 sm:p-7 lg:p-9"
                >
                  <GameArtwork game={game} className="aspect-video w-full rounded-lg" />
                  <div className="relative mt-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                      {interest.number} / {interest.category}
                    </p>
                    <h3 className="display-type mt-4 whitespace-pre-line text-3xl uppercase leading-[0.92] text-white md:text-[clamp(1.25rem,2.8vw,2.8rem)]">
                      {interest.title}
                    </h3>
                  </div>
                  <p className="relative mt-8 border-t border-white/10 pt-4 text-xs uppercase tracking-[0.1em] text-white/45">
                    {interest.detail}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section
        className="px-5 py-20 sm:px-8 md:py-28"
        aria-labelledby="about-setup-heading"
      >
        <div className="mx-auto grid max-w-[1720px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              03 / Racing &amp; Setup
            </p>
            <h2
              id="about-setup-heading"
              className="display-type max-w-3xl text-4xl uppercase leading-[0.94] sm:text-5xl lg:text-7xl"
            >
              The drive is part of the identity.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
              Racing simulation brings the road, the wheel and the setup into one experience. It
              sits alongside tactical action and open-world play in the JUT GAMING mix.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {[
              { label: 'Content interest', value: 'Racing simulation' },
              { label: 'Related focus', value: 'Gaming setup' },
              { label: 'Hardware interest', value: 'MOZA' },
            ].map((item) => (
              <div key={item.label} className="min-h-36 bg-[#101116] p-5 sm:min-h-48 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                  {item.label}
                </p>
                <p className="mt-8 display-type text-2xl uppercase leading-tight text-white sm:text-3xl">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-y border-white/10 bg-[#101116] px-5 py-16 sm:px-8 md:py-20"
        aria-labelledby="about-community-heading"
      >
        <div className="mx-auto flex max-w-[1720px] flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              04 / Creator Community
            </p>
            <h2
              id="about-community-heading"
              className="display-type text-4xl uppercase leading-[0.94] sm:text-5xl lg:text-6xl"
            >
              Follow JUT GAMING.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/55 sm:text-base">
              Visit the verified JUT GAMING TikTok profile for the public creator channel.
            </p>
          </div>
          <a
            href="https://www.tiktok.com/@jutshotit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit JUT GAMING on TikTok (opens in a new tab)"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full border border-white/20 px-6 text-xs font-black uppercase tracking-[0.13em] text-white transition-colors hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            TikTok / @jutshotit
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div
          className="mx-auto max-w-[1720px] rounded-2xl border border-white/10 bg-[linear-gradient(120deg,rgba(238,62,55,0.09),rgba(21,21,30,0.45)_42%,rgba(11,12,16,0.9))] p-6 sm:p-10 lg:p-14"
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
            Keep exploring
          </p>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="display-type max-w-4xl text-4xl uppercase leading-[0.94] sm:text-6xl lg:text-7xl">
                Find your next world of play.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-white/55 sm:text-base">
                Explore the dedicated JUT GAMING sections for games, gameplay, ETS2 maps and mods,
                and the gaming store.
              </p>
            </div>
            <nav aria-label="Explore JUT Gaming">
              <ul className="grid grid-cols-2 gap-2 lg:min-w-[360px]">
                {destinations.map((destination) => (
                  <li key={destination.to}>
                    <Link
                      to={destination.to}
                      className="flex min-h-12 items-center justify-between gap-2 rounded-xl border border-white/10 bg-ink/50 px-4 text-xs font-bold uppercase tracking-[0.08em] text-white/75 transition-colors hover:border-brand/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      {destination.label}
                      <ArrowRight size={15} className="shrink-0 text-brand" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>
    </div>
  )
}
