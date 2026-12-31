import { useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { ProductCard } from '../components/store/ProductCard'
import { ProductMedia } from '../components/store/ProductMedia'
import { PlatformIndicators } from '../components/store/PlatformIndicators'
import { storeCategoryPath, wheelProducts, type ProductComponent, type ProductImage } from '../data/store/catalogue'
import { buildProductEnquiryUrl, productEnquiryText } from '../data/store/enquiry'
import { priceFor, priceLabelFor } from '../data/store/pricing'
import { getPlatformInfo } from '../data/store/collectionData'
import { peripheralProducts } from '../data/store/peripheralProducts'
import { usePageMetadata } from '../hooks/usePageMetadata'
import { ProtectedProductDetails } from '../components/store/ProtectedProductDetails'
import { useAuth } from '../lib/auth'
import { publicAssetUrl } from '../lib/media'

function ComponentList({ title, items, empty }: { title: string; items?: ProductComponent[]; empty: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-6">
      <h2 className="display-type text-2xl uppercase">{title}</h2>
      {items?.length ? (
        <ul className="mt-4 space-y-3 text-sm leading-6 text-white/70">
          {items.map((item) => (
            <li key={`${item.productId ?? item.name}-${item.note ?? ''}`}>
              {item.productId && wheelProducts.some((product) => product.id === item.productId && product.publicationStatus === 'published') ? (
                <Link className="text-white underline decoration-brand/60 underline-offset-4 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand" to={`/store/product/${item.productId}`}>{item.name}</Link>
              ) : item.name}
              {item.note && <span className="block text-xs text-white/50">{item.note}</span>}
            </li>
          ))}
        </ul>
      ) : <p className="mt-4 text-sm leading-6 text-white/50">{empty}</p>}
    </div>
  )
}

export function StoreProductPage() {
  const { id } = useParams()
  const location = useLocation()
  const { user, loading } = useAuth()
  const [variantName, setVariantName] = useState<string>()
  const product = [...wheelProducts, ...peripheralProducts].find((item) => item.id === id && item.publicationStatus === 'published')
  const peripheralProduct = peripheralProducts.find((item) => item.id === product?.id)
  usePageMetadata(
    product ? `${product.name} | JUT GAMING` : 'Product not found | JUT GAMING',
    product ? `Explore ${product.name} and its verified product details.` : 'This Store product is not available.',
  )
  if (!product) {
    return (
      <section className="site-section min-h-[60vh] px-5 pb-16 pt-32 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="display-type text-4xl uppercase">Product not found</h1>
          <Link to="/store" className="mt-6 inline-flex min-h-11 items-center text-sm text-brand underline">Return to Store</Link>
        </div>
      </section>
    )
  }
  if (loading) {
    return <p role="status" className="min-h-[60vh] px-5 pt-32 text-center text-sm text-white/45">Checking your session…</p>
  }
  if (!user) {
    const categoryPath = peripheralProduct ? storeCategoryPath(peripheralProduct.category) : '/store/gaming-wheels'
    return <Navigate to={`${categoryPath}?returnTo=${encodeURIComponent(`${location.pathname}${location.search}`)}`} replace />
  }

  const activeVariant = product.variants?.find((variant) => variant.name === variantName) ?? product.variants?.[0]
  const variantImage: ProductImage | undefined = activeVariant?.image
  const price = priceFor(product)
  const priceLabel = priceLabelFor(product)
  const enquiryUrl = buildProductEnquiryUrl()

  const bundles = wheelProducts
    .filter((item) => item.id !== product.id && item.brand === product.brand && item.publicationStatus === 'published' && item.includedComponents?.some((component) => component.productId === product.id))
    .map((item) => ({ name: item.name, productId: item.id }))
  const backParams = new URLSearchParams({ brand: product.brand, category: product.category })
  const platformInfo = getPlatformInfo(product)
  const peripheral = peripheralProducts.find((item) => item.id === product.id)

  return (
    <div className="overflow-hidden">
      <section className="site-section bg-[linear-gradient(120deg,#050604_0%,#0b0c10_58%,#15151e_100%)] px-5 pb-14 pt-28 sm:px-8 sm:pt-36 md:pt-10">
        <div className="mx-auto max-w-[1720px]">
          <nav aria-label="Breadcrumb" className="text-xs leading-6 text-white/55">
            <Link to="/store" className="hover:text-brand">Store</Link>
            {' / '}
            {peripheral ? (
              <Link to={storeCategoryPath(peripheral.category)} className="hover:text-brand">{peripheral.category}</Link>
            ) : (
              <>
                <Link to="/store/gaming-wheels" className="hover:text-brand">Gaming Wheels</Link>
                {' / '}
                <Link to={`/store/gaming-wheels?${backParams.toString()}`} className="hover:text-brand">{product.brand === 'MOZA' ? 'MOZA Racing' : product.brand} / {product.category}</Link>
              </>
            )}
            {' / '}<span aria-current="page">{product.model}</span>
          </nav>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div className="lg:order-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{product.brand} / {product.productType}</p>
              <h1 className="display-type mt-4 break-words text-4xl uppercase leading-[0.95] sm:text-6xl">{product.name}</h1>
              {product.description && <p className="mt-5 max-w-3xl text-sm leading-7 text-white/65">{product.description}</p>}
              <p className="mt-6 max-w-3xl text-sm leading-6 text-white/55">A product guide, not confirmation of JUT stock. Check the manufacturer source for current details and compatibility.</p>
              <div className="hidden lg:block">
                {product.lifecycleStatus && <p className="mt-3 text-xs leading-5 text-white/55">Catalogue status: {product.lifecycleStatus}</p>}
                <div className="mt-7 border-t border-white/10 pt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">Price</p>
                  {price ? (
                    <>
                      <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                        <div>
                          <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">USD</dt>
                          <dd className={`text-base font-bold ${price.verifiedCurrency === 'USD' ? 'text-white' : 'text-white/70'}`}>{price.usd}{price.verifiedCurrency === 'USD' && <span className="ml-2 align-middle text-[10px] font-bold uppercase tracking-[0.12em] text-brand">Verified</span>}</dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">Tanzanian Shillings</dt>
                          <dd className={`text-base font-bold ${price.verifiedCurrency === 'TZS' ? 'text-white' : 'text-white/70'}`}>{price.tzs}{price.verifiedCurrency === 'TZS' && <span className="ml-2 align-middle text-[10px] font-bold uppercase tracking-[0.12em] text-brand">Verified</span>}</dd>
                        </div>
                      </dl>
                      <p className="mt-3 text-xs leading-5 text-white/50">{price.note}</p>
                    </>
                  ) : (
                    <p className="mt-3 text-base font-bold text-white">{priceLabel}</p>
                  )}
                </div>
              </div>
              {product.variants && product.variants.length > 1 && (
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">Available colours</p>
                  <div role="group" aria-label={`${product.name} colour variants`} className="mt-3 flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.name}
                        type="button"
                        aria-pressed={variant.name === activeVariant?.name}
                        onClick={() => setVariantName(variant.name)}
                        className={`inline-flex min-h-11 items-center gap-3 rounded-full border px-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${variant.name === activeVariant?.name ? 'border-brand bg-brand/10' : 'border-white/20'}`}
                      >
                        <img src={publicAssetUrl(variant.image.src)} alt="" aria-hidden="true" className="h-7 w-7 rounded-full border border-white/15 bg-[#15151b] object-contain p-0.5" />
                        {variant.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-8 rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-6">
                <h2 className="display-type text-2xl uppercase">Model overview</h2>
                <p className="mt-4 text-sm text-white/70">Product type: {product.productType}</p>
                {product.specifications.length ? (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-white/70">
                    {product.specifications.map((specification) => <li key={specification}>{specification}</li>)}
                  </ul>
                ) : <p className="mt-3 text-sm text-white/50">Detailed specifications have not yet been verified.</p>}
                <p className="mt-4 text-sm leading-6 text-white/60">Platforms: {product.platforms ?? 'Not yet verified'}</p>
              </div>
              <ProtectedProductDetails productId={product.id} />
            </div>
            <div className="lg:hidden">
              <ProductCard key={product.id} product={product} showDetailsLink={false} imageOverride={variantImage} />
            </div>
            <div data-reveal-card="" className="hidden overflow-hidden rounded-2xl border border-white/10 bg-[#101116] lg:order-1 lg:block">
              <ProductMedia key={product.id} product={product} detail priority imageOverride={variantImage} />
            </div>
          </div>
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-6">
            <h2 className="display-type text-2xl uppercase">Enquire about this product</h2>
            <p className="mt-4 text-sm leading-6 text-white/65">
              {enquiryUrl
                ? 'Message JUT GAMING on WhatsApp with the product details below.'
                : 'WhatsApp ordering is not configured for JUT GAMING yet. Use the Contact page to send an enquiry; the product details below are ready to copy.'}
            </p>
            <p className="mt-4 rounded-xl border border-white/10 bg-[#0b0c10] p-4 text-sm leading-6 text-white/75">
              {productEnquiryText(product, activeVariant?.name, priceLabel)}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {enquiryUrl && (
                <a
                  href={`${enquiryUrl}?text=${encodeURIComponent(productEnquiryText(product, activeVariant?.name, priceLabel))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full bg-brand px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  Enquire on WhatsApp<span className="sr-only"> about {product.name} (opens in a new tab)</span>
                </a>
              )}
              <Link to="/contact" className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                Contact JUT GAMING
              </Link>
            </div>
          </div>
        </div>
      </section>
      {!peripheral && <section className="bg-[#0b0c10] px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-[1720px]">
          <div className="grid gap-4 md:grid-cols-2">
            <ComponentList
              title={product.category === 'Bundles' ? 'Included components / bundle contents' : 'Included in the box'}
              items={product.includedComponents}
              empty="Box contents have not yet been verified. Consult the manufacturer before purchasing."
            />
            <ComponentList title="Compatible components — sold separately" items={product.compatibleComponents} empty="Compatible components have not yet been verified. An empty list does not imply incompatibility." />
            <ComponentList title="Optional accessories — sold separately" items={product.optionalAccessories} empty="No optional accessories have been verified for this model yet." />
            <ComponentList title="Required accessories" items={product.requiredAccessories} empty="Required accessories and conditions have not yet been verified." />
            <ComponentList title="Official bundles and sets containing this model" items={bundles} empty="No containing bundles or sets have been verified in this catalogue yet." />
          </div>
          {product.includedComponents?.length && !product.includedComponentsComplete && (
            <p className="mt-4 text-xs leading-6 text-white/55">Only confirmed components are shown; the complete box contents have not been verified.</p>
          )}
          <p className="mt-4 text-xs leading-6 text-white/55">Only individually verified relationships are shown. Other compatible products or bundles may exist.</p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-6">
            <h2 className="display-type text-2xl uppercase">Platform compatibility</h2>
            {platformInfo ? (
              <PlatformIndicators product={product} />
            ) : <p className="mt-4 text-sm text-white/60">Platform compatibility for this exact configuration has not been verified.</p>}
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-6">
            <h2 className="display-type text-2xl uppercase">Compatibility limitations</h2>
            <p className="mt-4 text-sm leading-6 text-white/65">{product.compatibility ?? 'Platform, connection, mounting and ecosystem limitations have not yet been verified.'}</p>
          </div>
        </div>
      </section>}
    </div>
  )
}
