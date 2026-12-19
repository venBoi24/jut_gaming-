import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/ui/SectionHeading'
import { usePageMetadata } from '../hooks/usePageMetadata'

const gamingInterests = [
  {
    number: '01',
    category: 'Simulation driving',
    title: 'Euro Truck\nSimulator 2',
    detail: 'A driving simulation interest.',
  },
  {
    number: '02',
    category: 'Tactical action',
    title: 'Ghost Recon\nBreakpoint',
    detail: 'A tactical action interest.',
  },
  {
    number: '03',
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
  const reduceMotion = useReducedMotion()
  usePageMetadata(
    'About JUT | JUT GAMING',
    'Meet JUT GAMING and explore its verified interests in Euro Truck Simulator 2, Ghost Recon Breakpoint, GTA V and racing simulation.',
  )

  const revealProps = {
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }

  return (
    <div className="overflow-hidden">
      <section className="hero-fallback relative isolate min-h-svh overflow-hidden border-b border-white/10 px-5 pt-20 sm:px-8 sm:pt-32 md:min-h-0 lg:min-h-[760px] lg:pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-32 top-12 h-[420px] w-[420px] rounded-full border border-white/[0.05] sm:right-[6%] sm:h-[580px] sm:w-[580px]" />
          <div className="absolute right-[6%] top-32 h-[280px] w-[280px] rounded-full border border-brand/15 sm:right-[15%] sm:h-[390px] sm:w-[390px]" />
          <div className="absolute inset-y-0 right-0 hidden w-[43%] bg-[linear-gradient(135deg,transparent_12%,rgba(238,62,55,0.055)_100%)] lg:block" />
        </div>

        <div className="relative mx-auto grid min-h-[620px] w-full max-w-[1720px] items-center gap-8 pb-16 pt-6 sm:pt-8 md:grid-cols-[1.08fr_0.92fr] lg:min-h-[740px] lg:gap-12 lg:py-20">
          <div className="min-w-0">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.45 }}
              className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/55 sm:text-xs"
            >
              <span className="h-px w-10 bg-brand" aria-hidden="true" />
              JUT SHOT IT / CREATOR PROFILE
            </motion.p>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: reduceMotion ? 0 : 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="display-type max-w-5xl text-[clamp(2.55rem,8.5vw,8rem)] uppercase leading-[0.85] tracking-[-0.055em]"
            >
              JUT GAMING
              <span className="mt-2 block text-brand">in focus.</span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.2 }}
              className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8"
            >
              Driving simulation, tactical action and open-world play — brought together under
              the JUT GAMING identity.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.32 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                to="/games"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Explore the games
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/gameplay"
                className="hidden min-h-12 items-center justify-center rounded-full border border-white/20 px-6 text-xs font-black uppercase tracking-[0.13em] text-white/85 transition-colors hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:inline-flex"
              >
                Explore gameplay
              </Link>
            </motion.div>
          </div>

          <motion.figure
            {...revealProps}
            className="order-first relative mx-auto flex aspect-square w-full max-w-[200px] items-center justify-center sm:max-w-[220px] md:order-none md:max-w-[390px] lg:ml-auto lg:max-w-[520px]"
            aria-label="JUT GAMING emblem"
          >
            <div className="absolute inset-[4%] rounded-full border border-white/[0.07]" aria-hidden="true" />
            <div className="absolute inset-[13%] rounded-full border border-brand/20" aria-hidden="true" />
            <div className="relative aspect-square w-[76%] overflow-hidden rounded-full border border-white/10">
              <img
                src="/branding/logo.png"
                alt="JUT Gaming emblem"
                className="h-full w-full rounded-full object-cover"
                style={{ borderRadius: '50%' }}
              />
            </div>
            <figcaption className="absolute bottom-[5%] right-0 rounded-full border border-white/10 bg-ink/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/55 backdrop-blur-sm">
              JUT SHOT IT
            </figcaption>
          </motion.figure>
        </div>
      </section>

      <motion.section
        {...revealProps}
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
              JUT GAMING brings together three confirmed gaming interests: the open roads of Euro
              Truck Simulator 2, the tactical action of Ghost Recon Breakpoint, and the open-world
              setting of Grand Theft Auto V. This page introduces those interests without
              inventing a personal biography or unverified achievements.
            </p>
          </div>
        </div>
      </motion.section>

      <section className="border-y border-white/10 bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <motion.div {...revealProps}>
            <SectionHeading
              eyebrow="02 / Gaming Identity"
              title="Three distinct worlds of play."
              copy="No approved game artwork or gameplay footage is currently present in the media folders, so these interests are presented through original JUT-branded typography instead."
            />
          </motion.div>

          <div className="grid gap-3 md:grid-cols-3">
            {gamingInterests.map((interest, index) => (
              <motion.article
                key={interest.number}
                {...revealProps}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  delay: reduceMotion ? 0 : index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-ink p-5 sm:min-h-[340px] sm:p-7 lg:p-9"
              >
                <div
                  className="pointer-events-none absolute -right-4 -top-8 select-none display-type text-[9rem] leading-none text-white/[0.035] transition-colors duration-500 group-hover:text-brand/[0.12] sm:text-[11rem]"
                  aria-hidden="true"
                >
                  {interest.number}
                </div>
                <div className="relative">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                    {interest.number} / {interest.category}
                  </p>
                  <h3 className="display-type mt-12 whitespace-pre-line text-3xl uppercase leading-[0.92] text-white md:text-[clamp(1.25rem,2.8vw,2.8rem)]">
                    {interest.title}
                  </h3>
                </div>
                <p className="relative mt-8 border-t border-white/10 pt-4 text-xs uppercase tracking-[0.1em] text-white/45">
                  {interest.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <motion.section
        {...revealProps}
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
              Racing simulation and the gaming setup behind play are areas of interest for JUT
              GAMING. MOZA racing hardware is an interest; no specific model, equipment
              specification or ownership is being claimed.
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
      </motion.section>

      <motion.section
        {...revealProps}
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
      </motion.section>

      <section className="px-5 py-20 sm:px-8 md:py-28">
        <motion.div
          {...revealProps}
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
        </motion.div>
      </section>
    </div>
  )
}
