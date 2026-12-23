import { Link } from 'react-router-dom'
import { storeCategories, type ProductImage, type StoreProduct } from '../../data/store/catalogue'
import { ProductMedia } from './ProductMedia'
import { PlatformIndicators } from './PlatformIndicators'
import { priceFor } from '../../data/store/pricing'

export function ProductCard({ product, showDetailsLink = true, priority = false, imageOverride }: { product: StoreProduct; showDetailsLink?: boolean; priority?: boolean; imageOverride?: ProductImage }) {
  const price = priceFor(product)
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10] transition-colors duration-300 hover:border-white/20">
      <ProductMedia product={product} detail={!showDetailsLink} priority={priority} imageOverride={imageOverride} />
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
          {price ? (
            <div className="border-t border-white/10 pt-4">
              <p className="text-sm font-bold text-white">{price.primary}</p>
              <p className="mt-1 text-xs font-semibold text-white/60">{price.secondary}</p>
              <p className="mt-2 text-[10px] leading-4 text-white/40">{price.tier === 'tz-verified' ? 'Verified TSh · USD converted' : 'Verified USD · TSh converted'}</p>
            </div>
          ) : (
            <p className="border-t border-white/10 pt-4 text-sm font-bold text-white">Contact for Price</p>
          )}
          {showDetailsLink && (
            <Link
              to={`/store/product/${product.id}`}
              className="mt-4 flex min-h-11 items-center justify-center rounded-full border border-white/25 px-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:border-brand hover:bg-brand/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              View model details
              <span className="sr-only"> for {product.name}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
