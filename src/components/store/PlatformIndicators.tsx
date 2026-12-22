import type { StoreProduct } from '../../data/store/catalogue'
import { getPlatformInfo } from '../../data/store/collectionData'
import { platformLabel } from '../../data/store/collectionFilters'

export function PlatformIndicators({ product }: { product: StoreProduct }) {
  const info = getPlatformInfo(product)
  if (!info) return <p className="mt-4 text-xs leading-5 text-white/50">Platform compatibility not yet verified.</p>
  return (
    <div className="mt-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">Verified platforms</p>
      <ul className="mt-2 flex flex-wrap gap-2" aria-label="Verified platforms">
        {info.supported.map((platform) => <li key={platform} className="rounded border border-white/15 px-2 py-1 text-[11px] text-white/80">{platformLabel(platform, product)}</li>)}
      </ul>
      {info.note && <p className="mt-2 text-xs leading-5 text-white/55">{info.note}</p>}
    </div>
  )
}
