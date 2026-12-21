import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GameArtwork } from './GameArtwork'
import type { GameProfile } from '../../data/games'

export function GameCard({ game }: { game: GameProfile }) {
  const platforms = game.platforms.map((platform) => platform.name).join(' · ')

  return (
    <Link
      data-reveal-card
      to={`/games/${game.slug}`}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10] transition-colors duration-300 hover:border-brand/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
      aria-label={`View game profile: ${game.title}`}
    >
      <GameArtwork
        game={game}
        className="aspect-[16/10] w-full transition-colors group-hover:border-brand/30"
      />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
          {game.category}
        </p>
        <h3 className="display-type mt-3 text-2xl uppercase leading-[0.95] text-white sm:text-3xl">
          {game.title}
        </h3>
        <p className="mt-4 flex-1 text-sm leading-6 text-white/60">{game.description}</p>
        <p className="mt-5 border-t border-white/[0.08] pt-4 text-[10px] font-semibold uppercase leading-5 tracking-[0.08em] text-white/40">
          {platforms}
        </p>
        <span className="mt-5 inline-flex min-h-11 items-center justify-between border-t border-white/[0.08] pt-4 text-xs font-bold uppercase tracking-[0.14em] text-white/80 transition-colors group-hover:text-brand">
          View game
          <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
