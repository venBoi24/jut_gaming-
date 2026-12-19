import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, MapPinned, Route } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/ui/Reveal'
import { usePageMetadata } from '../hooks/usePageMetadata'

const mapProjects = [
  {
    name: 'Eldorado',
    region: 'Regional map project',
    description:
      'A map-exploration entry for routes beyond the base map. Exact coverage and current release details must be confirmed with the project maintainer.',
    accent: 'from-[#261817] to-[#101116]',
  },
  {
    name: 'EAA',
    region: 'Regional map project',
    description:
      'A separate map-project entry for broader route discovery. Project scope, dependencies and current status are not verified on this site.',
    accent: 'from-[#1b211b] to-[#101116]',
  },
  {
    name: 'Brazil map expansions',
    region: 'Regional route focus',
    description:
      'An interest in routes and landscapes beyond the standard map. No specific Brazilian expansion, city list or installation is being claimed.',
    accent: 'from-[#1b2025] to-[#101116]',
  },
  {
    name: 'ProMods',
    region: 'Map expansion project',
    description:
      'A project name to explore for additional map routes. Supported game versions and required content are unverified here.',
    accent: 'from-[#1b1b26] to-[#101116]',
  },
]

const modCategories = [
  { title: 'Maps & regions', detail: 'Route networks and geographic expansions.' },
  { title: 'Road environment', detail: 'Scenery, weather and visual changes.' },
  { title: 'Traffic & sound', detail: 'Driving atmosphere and sound changes.' },
  { title: 'Vehicles & cargo', detail: 'Truck, trailer and cargo additions.' },
]

const verificationItems = [
  'Check the ETS2 game version stated by the project maintainer.',
  'Confirm required map DLC, dependencies and load order.',
  'Use the project owner’s verified source and follow its terms.',
  'Re-check compatibility after game or mod updates.',
]

export function MapsModsPage() {
  const reduceMotion = useReducedMotion()

  usePageMetadata(
    'ETS2 Maps & Mods | JUT GAMING',
    'An honest guide to ETS2 map and mod interests including Eldorado, EAA, Brazil map expansions and ProMods. Compatibility is not verified.',
  )

  return (
    <div className="overflow-hidden">
      <section className="hero-fallback relative isolate min-h-svh overflow-hidden border-b border-white/10 px-5 pt-24 sm:px-8 sm:pt-32 md:min-h-[680px] lg:min-h-[740px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-36 top-12 h-[420px] w-[420px] rounded-full border border-white/[0.05] sm:right-[8%] sm:h-[580px] sm:w-[580px]" />
          <div className="absolute right-[5%] top-32 h-[280px] w-[280px] rounded-full border border-brand/15 sm:right-[17%] sm:h-[390px] sm:w-[390px]" />
        </div>
        <div className="relative mx-auto grid min-h-[600px] w-full max-w-[1720px] items-center gap-10 pb-16 pt-8 lg:min-h-[660px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
          <div className="max-w-4xl">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.45 }}
              className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/55 sm:text-xs"
            >
              <span className="h-px w-10 bg-brand" aria-hidden="true" />
              Euro Truck Simulator 2 / Route notes
            </motion.p>
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.06 }}
              className="display-type max-w-4xl text-[clamp(2.6rem,8.5vw,7.2rem)] uppercase leading-[0.86] tracking-[-0.05em]"
            >
              Routes beyond
              <span className="mt-2 block text-brand">the map.</span>
            </motion.h1>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.18 }}
              className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8"
            >
              An editorial guide to ETS2 map and mod interests. The entries below are not claims
              of installation, endorsement or compatibility.
            </motion.p>
            <div className="mt-7 inline-flex items-start gap-3 rounded-xl border border-brand/25 bg-brand/[0.06] p-4 text-xs leading-6 text-white/60">
              <MapPinned size={17} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <span>
                No verified project URLs or local map screenshots are available in this project,
                so none are linked or presented as gameplay.
              </span>
            </div>
          </div>

          <Reveal className="relative mx-auto hidden aspect-[4/3] w-full max-w-[600px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#101116] lg:flex">
            <div
              className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:48px_48px]"
              aria-hidden="true"
            />
            <svg
              viewBox="0 0 560 390"
              className="relative h-full w-full p-8 text-brand/75"
              role="img"
              aria-label="Original JUT route-line motif, not an ETS2 map screenshot"
            >
              <path
                d="M75 310 C110 260 100 205 160 185 S220 220 260 170 320 90 365 130 420 205 485 70"
                fill="none"
                stroke="currentColor"
                strokeDasharray="8 10"
                strokeWidth="3"
              />
              <circle cx="75" cy="310" r="8" fill="currentColor" />
              <circle cx="485" cy="70" r="8" fill="currentColor" />
              <path d="M95 330h120m155-250h90" stroke="white" strokeOpacity=".2" />
            </svg>
            <p className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
              Branded route motif / not map data
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="maps-in-focus-heading" className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              01 / Map interests
            </p>
            <h2
              id="maps-in-focus-heading"
              className="display-type max-w-5xl text-4xl uppercase leading-[0.94] sm:text-6xl lg:text-7xl"
            >
              Map projects to explore.
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-7 text-white/60 sm:text-lg">
              These names are a starting index, not a mod list. Verify each project&apos;s current
              release, author, requirements and compatibility before use.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {mapProjects.map((project, index) => (
              <Reveal key={project.name} delay={index * 0.04}>
                <article
                  className={`relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${project.accent} p-6 sm:min-h-[290px] sm:p-8`}
                >
                  <div
                    className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-white/[0.06]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                      {project.region}
                    </p>
                    <h3 className="display-type mt-8 text-3xl uppercase leading-tight sm:text-4xl">
                      {project.name}
                    </h3>
                    <p className="mt-4 max-w-xl text-sm leading-6 text-white/55">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                      Compatibility unverified
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/35">
                      Official link not verified
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1720px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              02 / Beyond map expansions
            </p>
            <h2 className="display-type max-w-2xl text-4xl uppercase leading-[0.94] sm:text-5xl lg:text-6xl">
              A broader mod landscape.
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              The categories below describe areas a future verified catalogue could cover. No
              specific mod is installed, recommended or linked here.
            </p>
          </Reveal>

          <div className="grid gap-2 sm:grid-cols-2">
            {modCategories.map((category, index) => (
              <Reveal key={category.title} delay={index * 0.04}>
                <article className="h-full rounded-xl border border-white/10 bg-ink p-5 sm:p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                    Category / 0{index + 1}
                  </p>
                  <h3 className="mt-5 text-sm font-black uppercase tracking-[0.12em] text-white">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/50">{category.detail}</p>
                  <p className="mt-5 border-t border-white/10 pt-4 text-[10px] font-bold uppercase tracking-[0.13em] text-white/35">
                    No verified entries yet
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="compatibility-heading" className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1720px] gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              03 / Before installing
            </p>
            <h2
              id="compatibility-heading"
              className="display-type max-w-3xl text-[clamp(1.75rem,8vw,3rem)] uppercase leading-[0.94] sm:text-5xl lg:text-6xl"
            >
              Compatibility is a check, not a guess.
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
              ETS2 updates and mod dependencies change. This site has not tested the projects
              listed above against a specific game version.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#101116] px-5 sm:px-7">
              {verificationItems.map((item) => (
                <li key={item} className="flex gap-4 py-5 text-sm leading-6 text-white/60">
                  <Check size={17} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#101116] px-5 py-16 sm:px-8 md:py-20">
        <Reveal className="mx-auto flex max-w-[1720px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              Keep exploring
            </p>
            <h2 className="display-type text-3xl uppercase leading-tight sm:text-4xl">
              Follow the routes into play.
            </h2>
            <p className="mt-3 text-sm text-white/50">
              Explore the game profiles and the authentic gameplay archive.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/games"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-xs font-bold uppercase tracking-[0.12em] text-white/75 hover:border-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              Games <Route size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/gameplay"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              Gameplay <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
