import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Gauge, MonitorCog, Settings2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/ui/Reveal'
import { usePageMetadata } from '../hooks/usePageMetadata'

const confirmedInterests = [
  {
    label: 'Content interest',
    value: 'Racing simulation',
    note: 'Confirmed interest',
    icon: Gauge,
  },
  {
    label: 'Hardware interest',
    value: 'MOZA',
    note: 'Brand interest only',
    icon: Settings2,
  },
  {
    label: 'Specific equipment',
    value: 'Not documented',
    note: 'No verified models or specifications',
    icon: MonitorCog,
  },
]

const equipmentFields = [
  'Computer and graphics',
  'Displays',
  'Wheelbase and controls',
  'Pedals and cockpit',
  'Keyboard, mouse and audio',
]

export function SetupPage() {
  const reduceMotion = useReducedMotion()

  usePageMetadata(
    'Gaming Setup | JUT GAMING',
    'Explore JUT GAMING’s confirmed interest in racing simulation and MOZA hardware. Specific equipment ownership and specifications are not verified.',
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
              JUT GAMING / Driving &amp; setup
            </motion.p>
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.06 }}
              className="display-type max-w-4xl text-[clamp(2.6rem,8.5vw,7.2rem)] uppercase leading-[0.86] tracking-[-0.05em]"
            >
              The drive
              <span className="mt-2 block text-brand">is part of it.</span>
            </motion.h1>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.18 }}
              className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8"
            >
              Racing simulation is a confirmed interest for JUT GAMING. MOZA is a hardware brand
              interest only; no specific device, model or ownership is claimed here.
            </motion.p>
          </div>

          <Reveal className="relative mx-auto hidden aspect-square w-full max-w-[410px] items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#101116] lg:flex">
            <div className="absolute inset-[8%] rounded-full border border-brand/20" aria-hidden="true" />
            <div className="absolute inset-[20%] rounded-full border border-white/10" aria-hidden="true" />
            <div className="absolute inset-[32%] rounded-full border border-dashed border-white/15" aria-hidden="true" />
            <div
              className="relative grid h-28 w-28 place-items-center rounded-full border border-brand/40 bg-ink text-brand"
              role="img"
              aria-label="Abstract JUT racing-simulation motif; not a photograph of equipment"
            >
              <Gauge size={42} strokeWidth={1.1} aria-hidden="true" />
            </div>
            <p className="absolute bottom-[13%] text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
              Interest / not inventory
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="setup-interest-heading" className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              01 / Confirmed interests
            </p>
            <h2
              id="setup-interest-heading"
              className="display-type max-w-5xl text-4xl uppercase leading-[0.94] sm:text-6xl lg:text-7xl"
            >
              What can be stated today.
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-7 text-white/60 sm:text-lg">
              This page separates verified interests from an equipment inventory. No setup
              photographs were supplied, so the visual treatment is an original brand illustration
              rather than a depiction of JUT&apos;s actual desk or hardware.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-3 md:grid-cols-3">
            {confirmedInterests.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.label} delay={index * 0.05}>
                  <article className="h-full rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                        {item.label}
                      </p>
                      <Icon size={19} className="text-brand" aria-hidden="true" />
                    </div>
                    <p className="display-type mt-10 text-2xl uppercase leading-tight text-white sm:text-3xl">
                      {item.value}
                    </p>
                    <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-5 text-white/45">
                      {item.note}
                    </p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1720px] gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              02 / Equipment record
            </p>
            <h2 className="display-type max-w-3xl text-4xl uppercase leading-[0.94] sm:text-5xl lg:text-6xl">
              No specs without proof.
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
              Model names, ownership and technical specifications have not been confirmed. These
              fields are shown only to make future verified updates easy to organize.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink">
              {equipmentFields.map((field, index) => (
                <div
                  key={field}
                  className={`flex flex-col gap-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7 ${
                    index < equipmentFields.length - 1 ? 'border-b border-white/10' : ''
                  }`}
                >
                  <p className="text-sm font-bold text-white/75">{field}</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
                    Details not verified
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 md:py-28">
        <Reveal className="mx-auto max-w-[1720px] rounded-2xl border border-brand/20 bg-[linear-gradient(120deg,rgba(238,62,55,0.08),rgba(16,17,22,0.8)_48%,rgba(11,12,16,0.95))] p-6 sm:p-10 lg:p-14">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
            Follow the play
          </p>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="display-type max-w-4xl text-4xl uppercase leading-[0.94] sm:text-6xl">
                From the road to the next round.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-white/55 sm:text-base">
                Browse game interests or visit the gameplay archive for authentic JUT clips when
                available.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/games"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-xs font-bold uppercase tracking-[0.12em] text-white/75 hover:border-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              >
                Games <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/gameplay"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              >
                Gameplay <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
