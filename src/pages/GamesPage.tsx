import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  Building2,
  Crosshair,
  Route,
  Truck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/ui/Reveal'
import { usePageMetadata } from '../hooks/usePageMetadata'

const gameIndex = [
  { number: '01', label: 'Euro Truck Simulator 2', href: '#ets2' },
  { number: '02', label: 'Ghost Recon Breakpoint', href: '#ghost-recon' },
  { number: '03', label: 'Grand Theft Auto V', href: '#gta-v' },
]

const skyline = [34, 58, 42, 76, 49, 64, 38, 71, 45, 57, 32, 68]

export function GamesPage() {
  const reduceMotion = useReducedMotion()

  usePageMetadata(
    'Games | JUT GAMING',
    'Explore JUT GAMING’s confirmed interests in Euro Truck Simulator 2, Ghost Recon Breakpoint and Grand Theft Auto V.',
  )

  return (
    <div className="overflow-hidden">
      <section className="hero-fallback relative isolate min-h-svh overflow-hidden border-b border-white/10 px-5 pt-24 sm:px-8 sm:pt-32 md:min-h-[720px] lg:min-h-[760px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-36 top-12 h-[420px] w-[420px] rounded-full border border-white/[0.05] sm:right-[8%] sm:h-[580px] sm:w-[580px]" />
          <div className="absolute right-[5%] top-32 h-[280px] w-[280px] rounded-full border border-brand/15 sm:right-[17%] sm:h-[390px] sm:w-[390px]" />
        </div>

        <div className="relative mx-auto grid min-h-[620px] w-full max-w-[1720px] items-center gap-10 pb-16 pt-8 lg:min-h-[700px] lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:py-20">
          <div className="max-w-4xl">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.45 }}
              className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/55 sm:text-xs"
            >
              <span className="h-px w-10 bg-brand" aria-hidden="true" />
              JUT GAMING / Game library
            </motion.p>
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.65,
                delay: reduceMotion ? 0 : 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="display-type max-w-4xl text-[clamp(2.7rem,9vw,7.5rem)] uppercase leading-[0.86] tracking-[-0.05em]"
            >
              Three worlds
              <span className="mt-2 block text-brand">of play.</span>
            </motion.h1>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.18 }}
              className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8"
            >
              A guide to JUT GAMING&apos;s confirmed interests in driving simulation, tactical
              action and open-world play. These profiles describe the games, not personal
              achievements or unverified gameplay.
            </motion.p>
            <nav aria-label="Jump to a game profile" className="mt-8 grid max-w-2xl gap-2 sm:grid-cols-3">
              {gameIndex.map((game) => (
                <a
                  key={game.href}
                  href={game.href}
                  className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-white/10 bg-ink/60 px-4 text-xs font-bold uppercase tracking-[0.08em] text-white/75 transition-colors hover:border-brand/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  <span>
                    <span className="mr-2 text-brand">{game.number}</span>
                    {game.label}
                  </span>
                  <ArrowDown size={14} className="shrink-0 text-brand" aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.12 }}
            className="relative mx-auto hidden aspect-square w-full max-w-[360px] items-center justify-center lg:flex"
            role="img"
            aria-label="JUT-branded game index graphic, not official game artwork"
          >
            <div className="absolute inset-0 rounded-full border border-white/10" />
            <div className="absolute inset-[13%] rounded-full border border-brand/20" />
            <div className="absolute inset-[27%] rounded-full border border-white/[0.08]" />
            <div className="relative text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/40">
                Confirmed interests
              </p>
              <p className="display-type mt-3 text-5xl text-white">03</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                one JUT identity
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="ets2"
        aria-labelledby="ets2-heading"
        className="scroll-mt-24 border-b border-white/10 px-5 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto grid max-w-[1720px] items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <div
              role="img"
              aria-label="Original JUT-branded road motif; not Euro Truck Simulator 2 artwork"
              className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(145deg,#17191e,#0b0c10_70%)] sm:min-h-[390px]"
            >
              <div className="absolute inset-y-0 left-1/2 w-24 -translate-x-1/2 skew-x-[-13deg] border-x border-white/10 bg-white/[0.025]" />
              <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-brand/70" />
              <div className="absolute left-[12%] top-[18%] h-2 w-2 rounded-full bg-brand shadow-[0_0_22px_rgba(238,62,55,0.5)]" />
              <div className="absolute bottom-[18%] right-[14%] h-2 w-2 rounded-full bg-white/70" />
              <div className="relative z-10 rounded-full border border-white/10 bg-ink/80 p-6 text-brand backdrop-blur">
                <Truck size={42} strokeWidth={1.2} aria-hidden="true" />
              </div>
              <p className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                Route / Simulation
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              01 / Driving simulation
            </p>
            <h2
              id="ets2-heading"
              className="display-type max-w-3xl text-4xl uppercase leading-[0.9] sm:text-6xl lg:text-7xl"
            >
              Euro Truck
              <span className="mt-2 block text-white/55">Simulator 2</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
              A driving-simulation interest built around long-haul routes, route planning and
              measured journeys. The JUT GAMING portfolio also has a dedicated place for ETS2 map
              and mod information.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {['Driving simulation', 'Long-haul routes', 'Map exploration'].map((theme) => (
                <span
                  key={theme}
                  className="rounded-full border border-white/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white/55"
                >
                  {theme}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <Link
                to="/maps-mods"
                className="inline-flex min-h-11 items-center gap-2 border-b border-brand/60 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-white/85 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              >
                ETS2 Maps &amp; Mods <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/gameplay"
                className="inline-flex min-h-11 items-center gap-2 border-b border-white/20 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-white/65 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              >
                Gameplay gallery <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="ghost-recon"
        aria-labelledby="ghost-recon-heading"
        className="scroll-mt-24 border-b border-white/10 bg-[#101116] px-5 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto grid max-w-[1720px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal className="lg:order-2">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              02 / Tactical action
            </p>
            <h2
              id="ghost-recon-heading"
              className="display-type max-w-3xl text-4xl uppercase leading-[0.9] sm:text-6xl lg:text-7xl"
            >
              Tom Clancy&apos;s
              <span className="mt-2 block text-white/55">Ghost Recon</span>
              <span className="mt-2 block">Breakpoint</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
              A tactical-action interest framed around deliberate movement, stealth and
              open-world missions. This is a game profile, not a claim about specific JUT
              missions, achievements or recorded play.
            </p>
            <Link
              to="/gameplay"
              className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-brand/60 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-white/85 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              Explore gameplay <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal className="lg:order-1" delay={0.06}>
            <div
              role="img"
              aria-label="Abstract JUT-branded tactical grid and reticle; not Ghost Recon Breakpoint artwork"
              className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10] sm:min-h-[390px]"
            >
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:42px_42px]" />
              <div className="absolute inset-[18%] rounded-full border border-brand/25" />
              <div className="absolute inset-[30%] rounded-full border border-white/10" />
              <div className="relative rounded-full border border-brand/40 bg-ink/85 p-7 text-brand">
                <Crosshair size={44} strokeWidth={1.1} aria-hidden="true" />
              </div>
              <p className="absolute bottom-5 right-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                Tactical / Open world
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="gta-v"
        aria-labelledby="gta-v-heading"
        className="scroll-mt-24 border-b border-white/10 px-5 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto grid max-w-[1720px] items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <div
              role="img"
              aria-label="Original abstract city skyline motif; not Grand Theft Auto V artwork"
              className="relative flex min-h-[280px] items-end overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(160deg,#191820,#0b0c10_72%)] px-5 pb-8 sm:min-h-[390px] sm:px-8"
            >
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgba(238,62,55,0.12),transparent)]" />
              <div className="relative z-10 flex h-48 w-full items-end justify-center gap-2 sm:h-64 sm:gap-3">
                {skyline.map((height, index) => (
                  <div
                    key={`${height}-${index}`}
                    className="relative w-full max-w-12 border border-white/10 bg-[#15161b]"
                    style={{ height: `${height}%` }}
                    aria-hidden="true"
                  >
                    <span className="absolute inset-x-1 top-2 h-px bg-brand/35" />
                    <span className="absolute inset-x-1 top-5 h-px bg-white/10" />
                  </div>
                ))}
              </div>
              <p className="absolute left-5 top-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                City / Open world
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              03 / Open world
            </p>
            <h2
              id="gta-v-heading"
              className="display-type max-w-3xl text-4xl uppercase leading-[0.9] sm:text-6xl lg:text-7xl"
            >
              Grand Theft
              <span className="mt-2 block text-white/55">Auto V</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
              An open-world interest with room for city driving, exploration and player-directed
              action. No JUT footage or personal milestones are implied by this profile.
            </p>
            <Link
              to="/gameplay"
              className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-brand/60 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-white/85 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              Explore gameplay <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 md:py-28">
        <Reveal className="mx-auto max-w-[1720px] rounded-2xl border border-white/10 bg-[#101116] p-6 sm:p-10 lg:p-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
                Keep exploring
              </p>
              <h2 className="display-type max-w-4xl text-4xl uppercase leading-[0.94] sm:text-6xl lg:text-7xl">
                The games are one part of the picture.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-white/55 sm:text-base">
                Continue to verified gameplay, ETS2 map information, the setup interests or the
                About JUT profile.
              </p>
            </div>
            <nav aria-label="More JUT Gaming pages" className="grid gap-2 sm:grid-cols-2 lg:min-w-[360px]">
              {[
                { label: 'Gameplay', to: '/gameplay', icon: Crosshair },
                { label: 'Maps & Mods', to: '/maps-mods', icon: Route },
                { label: 'Gaming Setup', to: '/setup', icon: Building2 },
                { label: 'About JUT', to: '/about', icon: Truck },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-white/10 px-4 text-xs font-bold uppercase tracking-[0.08em] text-white/75 transition-colors hover:border-brand/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    {item.label}
                    <Icon size={15} className="text-brand" aria-hidden="true" />
                  </Link>
                )
              })}
            </nav>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
