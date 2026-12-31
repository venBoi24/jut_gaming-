import { ArrowLeft, ArrowRight, ExternalLink, Gamepad2, Play, ShieldCheck } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { GameArtwork } from '../components/games/GameArtwork'
import { GameCard } from '../components/games/GameCard'
import { gameProfiles, getGameProfile, type GameProfile, type GameRequirementTier } from '../data/games'
import { usePageMetadata } from '../hooks/usePageMetadata'
import { NotFoundPage } from './NotFoundPage'

function RequirementTier({
  label,
  requirements,
}: {
  label: string
  requirements: GameRequirementTier
}) {
  const rows = [
    { label: 'Operating system', value: requirements.operatingSystem },
    { label: 'Processor', value: requirements.processor },
    { label: 'Memory', value: requirements.memory },
    { label: 'Graphics', value: requirements.graphics },
    { label: 'Storage', value: requirements.storage },
  ]

  return (
    <div className="min-w-0 rounded-xl border border-white/[0.08] bg-black/20 p-4 sm:p-5">
      <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-brand">{label}</h4>
      <dl className="mt-4 divide-y divide-white/[0.07]">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/40">
              {row.label}
            </dt>
            <dd className="break-words text-xs leading-5 text-white/75">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function GameInformation({ game }: { game: GameProfile }) {
  const rows = [
    { label: 'Developer', value: game.developer },
    { label: 'Publisher', value: game.publisher },
    { label: 'Initial release', value: game.initialRelease },
    { label: 'Genre', value: game.category },
    { label: 'Game engine', value: game.engine },
  ]

  return (
    <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-1">
      {rows.map((row) => (
        <div key={row.label} className="min-w-0 bg-[#101116] px-5 py-4">
          <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
            {row.label}
          </dt>
          <dd className="mt-2 break-words text-sm leading-6 text-white/80">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

function ExternalAction({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-[10px] font-bold uppercase tracking-[0.11em] text-white/75 transition-colors hover:border-brand/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand sm:px-5 sm:text-xs"
    >
      {children}
      <ExternalLink size={13} aria-hidden="true" />
    </a>
  )
}

function RelatedGames({ game }: { game: GameProfile }) {
  const related = gameProfiles.filter((entry) => entry.slug !== game.slug)

  return (
    <section className="site-section border-t border-white/10 bg-[#101116] px-5 py-16 sm:px-8 md:py-20">
      <div className="mx-auto max-w-[1720px]">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
          Keep exploring
        </p>
        <h2 className="display-type text-3xl uppercase sm:text-5xl">More worlds to play</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {related.map((entry) => (
            <div key={entry.slug} className="h-full">
              <GameCard game={entry} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function GameDetailPage() {
  const { slug } = useParams()
  const game = getGameProfile(slug)

  usePageMetadata(
    game ? `${game.title} | JUT GAMING` : 'Game not found | JUT GAMING',
    game
      ? `Explore the ${game.title} profile in the JUT GAMING portfolio, including verified platforms, PC requirements and official media sources.`
      : 'The requested game profile was not found in the JUT GAMING portfolio.',
  )

  if (!game) {
    return slug ? <NotFoundPage /> : <Navigate to="/games" replace />
  }

  return (
    <div className="overflow-hidden">
      <section className="site-section relative isolate border-b border-white/10 bg-[linear-gradient(120deg,#050604_0%,#0b0c10_58%,#15151e_100%)] px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(238,62,55,0.12),transparent_38%)]" />
        <div className="relative mx-auto max-w-[1720px]">
          <Link
            to="/games"
            className="inline-flex min-h-10 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/55 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to games
          </Link>
          <div className="mt-7 grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
            <div className="max-w-3xl">
              <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                <span aria-hidden="true">{game.number} /</span>
                {game.category}
              </p>
              <h1 className="display-type text-[clamp(2.7rem,8vw,6.6rem)] uppercase leading-[0.88] tracking-[-0.035em]">
                {game.title}
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                {game.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {game.storeLinks.slice(0, 2).map((link) => (
                  <ExternalAction key={link.label} href={link.url}>
                    {link.label}
                  </ExternalAction>
                ))}
                <a
                  href="#gameplay-media"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 text-[10px] font-bold uppercase tracking-[0.11em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand sm:text-xs"
                >
                  <Play size={14} fill="currentColor" aria-hidden="true" />
                  Gameplay media
                </a>
              </div>
            </div>
            <GameArtwork
              game={game}
              priority
              className="aspect-[16/10] w-full rounded-2xl lg:aspect-[16/9]"
            />
          </div>
        </div>
      </section>

      <section className="site-section px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-[1720px] gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="grid content-start gap-8">
            <div>
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                  About the game
                </p>
                <h2 className="display-type text-3xl uppercase sm:text-5xl">The experience</h2>
                <p className="mt-5 max-w-3xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
                  {game.about}
                </p>
              </div>
            </div>
            <div>
              <div className="rounded-2xl border border-brand/20 bg-[linear-gradient(135deg,rgba(238,62,55,0.08),rgba(21,21,30,0.5)_55%)] p-5 sm:p-7">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                  Why it is featured
                </p>
                <h2 className="display-type text-2xl uppercase sm:text-4xl">A JUT perspective</h2>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-white/65">{game.whyJut}</p>
                <p className="mt-4 flex items-start gap-2 text-[10px] leading-5 text-white/40">
                  <ShieldCheck size={14} className="mt-0.5 shrink-0 text-brand/75" aria-hidden="true" />
                  This is an editorial introduction, not a claim about personal milestones,
                  playtime or recorded gameplay.
                </p>
              </div>
            </div>
          </div>
          <div>
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                Game information
              </p>
              <GameInformation game={game} />
            </div>
          </div>
        </div>
      </section>

      <section className="site-section border-y border-white/10 bg-[#101116] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-[1720px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              Verified availability
            </p>
            <h2 className="display-type text-3xl uppercase sm:text-5xl">Platforms</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/55">
              Availability can differ by edition and region. Follow the platform’s official
              listing for current options.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {game.platforms.map((platform) => (
              <li
                key={platform.name}
                className="flex min-w-0 items-start gap-3 rounded-xl border border-white/10 bg-black/20 p-4"
              >
                <Gamepad2 size={17} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-white">
                    {platform.name}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-white/50">{platform.details}</p>
                  {platform.storeUrl && (
                    <a
                      href={platform.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-8 items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white/65 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      Official listing <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {game.requirements.length > 0 && (
        <section className="site-section px-5 py-14 sm:px-8 md:py-20">
          <div className="mx-auto max-w-[1720px]">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              Official PC store listings
            </p>
            <h2 className="display-type text-3xl uppercase sm:text-5xl">PC system requirements</h2>
            <p className="mt-4 max-w-3xl text-xs leading-6 text-white/45">
              Requirements are shown for the exact operating system or edition named in each
              panel. Store listings can change; confirm them before installing. DirectX, network,
              account and extra notes are omitted here where they are not requested.
            </p>
            <div className="mt-8 grid gap-5 xl:grid-cols-2">
              {game.requirements.map((set) => (
                <article
                  key={set.edition}
                  className="min-w-0 rounded-2xl border border-white/10 bg-[#101116] p-4 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white/80">
                      {set.edition}
                    </h3>
                    <a
                      href={set.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-8 items-center gap-1 text-[9px] font-bold uppercase tracking-[0.1em] text-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      Source listing <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="mt-4 grid gap-3 lg:grid-cols-2">
                    <RequirementTier label="Minimum" requirements={set.minimum} />
                    <RequirementTier label="Recommended" requirements={set.recommended} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        id="gameplay-media"
        className="site-section scroll-mt-24 border-y border-white/10 bg-[#101116] px-5 py-14 sm:px-8 md:py-20"
      >
        <div className="mx-auto grid max-w-[1720px] items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              Gameplay media
            </p>
            <h2 className="display-type text-3xl uppercase sm:text-5xl">Real clips, when ready</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
              No authentic JUT gameplay video or approved screenshot is currently available for
              this profile. Publisher media is not presented as JUT footage.
            </p>
          </div>
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-black/20 px-6 py-10 text-center sm:min-h-[280px]">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-brand/30 bg-brand/[0.06] text-brand">
              <Play size={20} aria-hidden="true" />
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-white/80">
              JUT gameplay clips coming soon
            </p>
            <a
              href={game.officialMediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-10 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white/50 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              Open official game media <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {(game.modifications?.length || game.addOns?.length) && (
        <section className="site-section px-5 py-14 sm:px-8 md:py-20">
          <div className="mx-auto grid max-w-[1720px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                Community and official content
              </p>
              <h2 className="display-type text-3xl uppercase sm:text-5xl">Mods &amp; add-ons</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
                Links point to the source platform. Compatibility and contents should be checked
                on the linked creator or store page before use.
              </p>
            </div>
            <div className="grid content-start gap-3">
              {[...(game.modifications ?? []), ...(game.addOns ?? [])].map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 items-start justify-between gap-5 rounded-xl border border-white/10 bg-[#101116] p-5 transition-colors hover:border-brand/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                      {item.label}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-white/50">{item.description}</p>
                  </div>
                  <ExternalLink
                    size={15}
                    className="mt-0.5 shrink-0 text-brand transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="border-t border-white/10 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-[1720px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-white/45">
            Game names and trademarks belong to their respective owners. JUT GAMING is an
            independent creator portfolio and is not affiliated with the publishers.
          </p>
          <Link
            to="/games"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-white/70 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            All games <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <RelatedGames game={game} />
    </div>
  )
}
