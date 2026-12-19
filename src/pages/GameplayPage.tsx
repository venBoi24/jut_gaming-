import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Clapperboard, ExternalLink, Gamepad2, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/ui/Reveal'
import { usePageMetadata } from '../hooks/usePageMetadata'

interface GameplayVideo {
  id: string
  title: string
  game: string
  description: string
  source: string
  mimeType: string
  poster?: string
}

const gameplayVideos: GameplayVideo[] = []

export function GameplayPage() {
  const reduceMotion = useReducedMotion()

  usePageMetadata(
    'Gameplay | JUT GAMING',
    'A gallery for verified JUT GAMING gameplay clips. No unverified videos or external trailers are presented as JUT footage.',
  )

  return (
    <div className="overflow-hidden">
      <section className="hero-fallback relative isolate min-h-svh overflow-hidden border-b border-white/10 px-5 pt-24 sm:px-8 sm:pt-32 md:min-h-[680px] lg:min-h-[740px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-28 top-16 h-[380px] w-[380px] rounded-full border border-white/[0.06] sm:right-[10%] sm:h-[540px] sm:w-[540px]" />
          <div className="absolute right-[8%] top-32 h-[250px] w-[250px] rounded-full border border-brand/20 sm:right-[18%] sm:h-[360px] sm:w-[360px]" />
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
              JUT GAMING / Gameplay archive
            </motion.p>
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.06 }}
              className="display-type max-w-4xl text-[clamp(2.7rem,9vw,7.5rem)] uppercase leading-[0.86] tracking-[-0.05em]"
            >
              Play,
              <span className="mt-2 block text-brand">as captured.</span>
            </motion.h1>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.18 }}
              className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8"
            >
              A home for genuine JUT gameplay clips across the games featured on this site.
              Promotional trailers and unrelated footage are kept out of this archive.
            </motion.p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#gameplay-library"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                View the archive <Play size={15} aria-hidden="true" />
              </a>
              <Link
                to="/games"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/20 px-6 text-xs font-black uppercase tracking-[0.13em] text-white/80 transition-colors hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Browse games <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <Reveal className="relative mx-auto hidden aspect-video w-full max-w-[620px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#101116] lg:flex">
            <div
              className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:44px_44px]"
              aria-hidden="true"
            />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-brand/50 bg-ink/80 text-brand">
              <Clapperboard size={36} strokeWidth={1.2} aria-hidden="true" />
            </div>
            <p className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
              Archive / Verified clips only
            </p>
          </Reveal>
        </div>
      </section>

      <section
        id="gameplay-library"
        aria-labelledby="gameplay-library-heading"
        className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto max-w-[1720px]">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              JUT footage / Local media
            </p>
            <h2
              id="gameplay-library-heading"
              className="display-type max-w-5xl text-4xl uppercase leading-[0.94] sm:text-6xl lg:text-7xl"
            >
              The gameplay gallery.
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-7 text-white/60 sm:text-lg">
              Clips are published here only when an authentic JUT video file and its details are
              available. No game trailer, placeholder clip, title, date or description is presented
              as creator footage.
            </p>
          </Reveal>

          {gameplayVideos.length > 0 ? (
            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {gameplayVideos.map((video) => (
                <article
                  key={video.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#101116]"
                >
                  <video
                    className="aspect-video w-full bg-black"
                    controls
                    playsInline
                    preload="metadata"
                    poster={video.poster}
                  >
                    <source src={video.source} type={video.mimeType} />
                    Your browser does not support embedded video.
                  </video>
                  <div className="p-5">
                    <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                      <Gamepad2 size={14} aria-hidden="true" />
                      {video.game}
                    </p>
                    <h3 className="mt-3 text-lg font-bold text-white">{video.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/55">{video.description}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#101116] p-6 sm:p-10 lg:p-14">
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/5 bg-[radial-gradient(circle_at_60%_50%,rgba(238,62,55,0.12),transparent_60%)] md:block"
                  aria-hidden="true"
                />
                <div className="relative max-w-3xl">
                  <p className="inline-flex min-h-8 items-center gap-2 rounded-full border border-brand/30 bg-brand/[0.07] px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                    Footage not supplied
                  </p>
                  <h3 className="display-type mt-6 text-3xl uppercase leading-[0.96] sm:text-5xl">
                    Waiting for authentic JUT clips.
                  </h3>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
                    The inspected <code className="text-white/75">public/videos/</code> folder has
                    no gameplay files. This is an intentional empty state, not a missing player:
                    no third-party trailer or invented footage is substituted.
                  </p>
                  <p className="mt-4 max-w-2xl text-xs leading-6 text-white/40">
                    The gallery accepts local video sources, a verified game label, an optional
                    authentic thumbnail and a confirmed caption when clips are supplied.
                  </p>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#101116] px-5 py-16 sm:px-8 md:py-20">
        <Reveal className="mx-auto flex max-w-[1720px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              Follow the creator
            </p>
            <h2 className="display-type text-3xl uppercase leading-tight sm:text-4xl">
              Updates live on verified channels.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">
              The archive will only show confirmed JUT recordings. The verified TikTok profile is
              linked separately; this page does not embed external promotional footage.
            </p>
          </div>
          <a
            href="https://www.tiktok.com/@jutshotit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit the verified JUT GAMING TikTok profile in a new tab"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full border border-white/20 px-6 text-xs font-black uppercase tracking-[0.12em] text-white/80 transition-colors hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            TikTok / @jutshotit <ExternalLink size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </section>
    </div>
  )
}
