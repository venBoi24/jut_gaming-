import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import type { StoreProduct } from '../../data/store/catalogue'
import { filterKeys, optionCount, type FilterKey, type FilterState } from '../../data/store/collectionFilters'
import { useReducedMotion } from '../../lib/motion'

const titles: Record<FilterKey, string> = {
  category: 'Product type',
  series: 'Wheelbase series',
  model: 'Model / series',
  platform: 'Platform compatibility',
}

export function filterLabel(key: FilterKey, value: string, brand: string): string {
  if (key !== 'category') return value
  if (value === 'Bundles') return 'Racing Bundles'
  if (value === 'Accessories') return 'Racing Accessories'
  if (value === 'Steering Wheels' && brand === 'PXN') return 'Racing Wheel Sets'
  if (value === 'Steering Wheels' && brand === 'All brands') return 'Steering Wheels / Wheel Sets'
  return value
}

export function CollectionFilters({ products, options, filters, brand, onToggle, onClear }: {
  products: StoreProduct[]
  options: Record<FilterKey, string[]>
  filters: FilterState
  brand: string
  onToggle: (key: FilterKey, value: string) => void
  onClear: () => void
}) {
  const [expanded, setExpanded] = useState<FilterKey[]>(filterKeys)
  const reduceMotion = useReducedMotion()
  const active = filterKeys.some((key) => filters[key].length > 0)

  return (
    <aside aria-label="Collection filters" className="hidden border-t border-white/10 [color-scheme:dark] lg:sticky lg:top-28 lg:block lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pr-2">
      <div className="flex items-center justify-between gap-2 py-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">Filters</h3>
        {active && <button type="button" onClick={onClear} className="text-xs text-white/60 underline underline-offset-4 hover:text-white">Clear all</button>}
      </div>
      {filterKeys.map((key) => options[key].length > 0 && (
        <div key={key} className="border-t border-white/10">
          <button type="button" aria-expanded={expanded.includes(key)} aria-controls={`store-filter-${key}`} onClick={() => setExpanded((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key])} className="flex min-h-14 w-full items-center justify-between gap-2 text-left text-xs font-bold uppercase tracking-[0.12em] text-white/85 hover:text-white">
            {titles[key]}
            <ChevronDown size={16} aria-hidden="true" className={`shrink-0 transition-transform motion-reduce:transition-none ${expanded.includes(key) ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {expanded.includes(key) && (
              <motion.div id={`store-filter-${key}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }} className="overflow-hidden">
                <div className="space-y-1 pb-4">
                  {key === 'platform' && <p className="pb-2 text-xs leading-5 text-white/45">Only verified configurations are included.</p>}
                  {options[key].map((value) => {
                    const count = optionCount(products, filters, key, value)
                    const checked = filters[key].includes(value)
                    return (
                      <label key={value} className={`flex min-h-10 items-center gap-3 text-sm ${count || checked ? 'cursor-pointer text-white/75 hover:text-white' : 'text-white/30'}`}>
                        <span className="relative grid h-4 w-4 shrink-0 place-items-center">
                          <input type="checkbox" checked={checked} disabled={!count && !checked} onChange={() => onToggle(key, value)} className="peer h-4 w-4 appearance-none rounded-sm border border-white/35 checked:border-brand checked:bg-brand motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand disabled:border-white/15" />
                          <Check size={12} strokeWidth={3} aria-hidden="true" className="pointer-events-none absolute text-white opacity-0 motion-safe:transition-opacity peer-checked:opacity-100" />
                        </span>
                        <span className="min-w-0 flex-1">{filterLabel(key, value, brand)}</span>
                        <span className="text-xs tabular-nums text-white/40">{count}</span>
                      </label>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </aside>
  )
}
