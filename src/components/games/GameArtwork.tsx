import { ImageOff } from 'lucide-react'
import type { GameProfile } from '../../data/games'
import { publicAssetUrl } from '../../lib/media'

interface GameArtworkProps {
  game: Pick<GameProfile, 'title' | 'artwork'>
  className?: string
  priority?: boolean
}

export function GameArtwork({ game, className = '', priority = false }: GameArtworkProps) {
  if (game.artwork) {
    return (
      <div className={`relative overflow-hidden bg-[#101116] ${className}`}>
        <div className="absolute inset-0">
          <img
            src={publicAssetUrl(game.artwork.src)}
            alt={game.artwork.alt}
            width={game.artwork.width}
            height={game.artwork.height}
            loading={priority ? 'eager' : 'lazy'}
            {...(priority ? { fetchpriority: 'high' } : {})}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
          />
        </div>
      </div>
    )
  }

  return (
    <div
      role="note"
      aria-label={`Official ${game.title} artwork is awaiting confirmed reuse permission.`}
      className={`relative isolate flex items-center justify-center overflow-hidden border border-white/[0.08] bg-[linear-gradient(145deg,#191a20_0%,#0b0c10_58%,#160d0e_100%)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(250,250,248,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(250,250,248,0.04)_1px,transparent_1px)] [background-size:36px_36px]" />
      <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border border-brand/20 sm:h-56 sm:w-56" />
      <div className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full border border-white/[0.06]" />
      <div className="relative z-10 flex max-w-[18rem] flex-col items-center px-5 text-center">
        <span className="mb-4 grid h-11 w-11 place-items-center rounded-full border border-brand/25 bg-brand/[0.06] text-brand">
          <ImageOff size={19} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">
          Official artwork
        </span>
        <span className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-white/75">
          Awaiting reuse permission
        </span>
      </div>
    </div>
  )
}
