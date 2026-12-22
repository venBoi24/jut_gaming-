import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { storeCategories, type StoreProduct } from '../../data/store/catalogue'
import { ProductMedia } from './ProductMedia'
import { PlatformIndicators } from './PlatformIndicators'

export function ProductCard({ product, showDetailsLink = true }: { product: StoreProduct; showDetailsLink?: boolean }) {
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10] transition-colors duration-300 hover:border-white/20">
      <ProductMedia product={product} detail={!showDetailsLink} />
      <div className="flex flex-1 flex-col p-5 lg:p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand">{product.brand} / {product.subcategory}</p>
        <h3 className="mt-3 text-lg font-bold leading-snug text-white">{product.name}</h3>
        {showDetailsLink && product.description && storeCategories.some((category) => category === product.category) && (
          <p className="mt-3 text-sm leading-6 text-white/60">{product.description}</p>
        )}
        {product.lifecycleStatus && <p className="mt-2 text-xs leading-5 text-white/55">Catalogue status: {product.lifecycleStatus}</p>}
        {product.specifications.length > 0 ? (
          <ul className="mt-4 space-y-1 text-sm leading-6 text-white/65">
            {product.specifications.map((specification) => <li key={specification}>{specification}</li>)}
          </ul>
        ) : (
          <p className="mt-4 text-sm leading-6 text-white/50">Detailed specifications to be verified.</p>
        )}
        <PlatformIndicators product={product} />
        {product.platforms && <p className="mt-3 text-xs leading-5 text-white/55">Platforms: {product.platforms}</p>}
        {product.compatibility && <p className="mt-3 text-xs leading-5 text-white/55">{product.compatibility}</p>}
        <div className="mt-auto pt-5">
          <p className="border-t border-white/10 pt-4 text-sm font-bold text-white">
            {product.sellingPriceTZS === undefined
              ? 'Contact for Price'
              : `TZS ${new Intl.NumberFormat('en-TZ').format(product.sellingPriceTZS)}`}
          </p>
          {showDetailsLink && (
            <Link
              to={`/store/product/${product.id}`}
              className="mt-4 flex min-h-11 items-center justify-center rounded-full border border-white/25 px-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:border-brand hover:bg-brand/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              View model details
              <span className="sr-only"> for {product.name}</span>
            </Link>
          )}
          <a
            href={product.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-white/65 transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            Manufacturer details <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> for {product.name} (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  )
}
