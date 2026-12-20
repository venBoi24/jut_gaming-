import { ArrowRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GameCard } from '../components/games/GameCard'
import { Reveal } from '../components/ui/Reveal'
import { gameProfiles } from '../data/games'
import { usePageMetadata } from '../hooks/usePageMetadata'

export function GamesPage() {
  usePageMetadata(
    'Games | JUT GAMING',
    'Explore the games featured in JUT GAMING: Euro Truck Simulator 2, Ghost Recon Breakpoint and Grand Theft Auto V.',
  )

  return (
    <div className="overflow-hidden">
      <section className="relative isolate border-b border-white/10 bg-[linear-gradient(120deg,#050604_0%,#0b0c10_58%,#15151e_100%)] px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_35%,rgba(238,62,55,0.12),transparent_35%)]" />
        <div className="relative mx-auto max-w-[1720px]">
          <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-brand sm:text-xs">
            <span className="h-px w-9 bg-brand" aria-hidden="true" />
            MY GAMES
          </p>
          <h1 className="display-type max-w-5xl text-[clamp(2.8rem,8vw,7.5rem)] uppercase leading-[0.85] tracking-[-0.04em]">
            THE WORLDS{' '}
            <span className="block text-white/55">JUT PLAYS</span>
          </h1>
          <p className="mt-7 max-w-3xl text-sm leading-7 text-white/65 sm:text-lg sm:leading-8">
            Gaming is more than just playing for JUT. It&apos;s about exploring new worlds, taking
            on challenges, discovering incredible experiences and enjoying every moment behind the
            screen.
          </p>
          <p className="mt-4 max-w-3xl text-xs leading-6 text-white/45 sm:text-sm">
            From long-haul trucking and tactical missions to open-world adventures, these are some
            of the games that keep me coming back.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#game-cards"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              Explore games <ArrowRight size={15} aria-hidden="true" />
            </a>
            <Link
              to="/gameplay"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-xs font-bold uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              <Play size={14} aria-hidden="true" /> JUT gameplay
            </Link>
          </div>
        </div>
      </section>

      <section id="game-cards" className="scroll-mt-24 bg-[#101116] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-[1720px]">
          <Reveal>
            <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                  Three interests. One creator.
                </p>
                <h2 className="display-type text-3xl uppercase sm:text-5xl">Choose a game</h2>
              </div>
              <p className="max-w-lg text-xs leading-6 text-white/45">
                Platform details and PC requirements link to official publisher or store listings.
                The art panels remain unfilled until reuse rights are confirmed.
              </p>
            </div>
          </Reveal>

          <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
            {gameProfiles.map((game, index) => (
              <Reveal key={game.slug} delay={index * 0.05} className="h-full">
                <GameCard game={game} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto flex max-w-[1720px] flex-col gap-6 rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              Authentic creator media
            </p>
            <h2 className="display-type text-3xl uppercase sm:text-4xl">
              Gameplay clips are coming soon.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">
              This collection does not substitute publisher trailers for JUT&apos;s own gameplay.
            </p>
          </div>
          <Link
            to="/gameplay"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-xs font-bold uppercase tracking-[0.12em] text-white/75 transition-colors hover:border-brand/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            Open gameplay page <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
