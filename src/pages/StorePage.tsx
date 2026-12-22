import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CollectionFilters, filterLabel } from '../components/store/CollectionFilters'
import { ProductCard } from '../components/store/ProductCard'
import { storeCategories, wheelCategories, wheelProducts } from '../data/store/catalogue'
import { filterKeys, filterOptions, matchesFilters, readFilters, type FilterKey } from '../data/store/collectionFilters'
import { usePageMetadata } from '../hooks/usePageMetadata'
import { useReducedMotion } from '../lib/motion'

const pageSize = 12
export function StorePage() {
  usePageMetadata('Gaming Store | JUT GAMING', 'Explore MOZA and PXN sim racing equipment in the JUT GAMING Store catalogue.')
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedBrand = searchParams.get('brand')
  const brand = requestedBrand === 'MOZA' || requestedBrand === 'PXN' ? requestedBrand : 'All brands'
  const [visibleCount, setVisibleCount] = useState(pageSize)
  const [sort, setSort] = useState('catalogue')
  const reduceMotion = useReducedMotion()
  const publishedProducts = wheelProducts.filter((product) => product.publicationStatus === 'published')
  const brandProducts = publishedProducts.filter((product) => brand === 'All brands' || product.brand === brand)
  const options = filterOptions(brandProducts)
  const filters = readFilters(searchParams, filterOptions(publishedProducts))
  const category = filters.category[0] ?? 'All equipment'
  const matchingProducts = brandProducts.filter((product) => matchesFilters(product, filters))
  if (sort === 'name-asc') matchingProducts.sort((a, b) => a.name.localeCompare(b.name))
  if (sort === 'name-desc') matchingProducts.sort((a, b) => b.name.localeCompare(a.name))
  const heroImage = wheelProducts.find((product) => product.id === 'moza-r16s-bundle' && product.publicationStatus === 'published')?.image
  const query = searchParams.toString()
  useEffect(() => { setVisibleCount(pageSize) }, [query])
  const setValues = (key: FilterKey, values: string[]) => {
    const next = new URLSearchParams(searchParams)
    next.delete(key)
    values.forEach((value) => next.append(key, value))
    setSearchParams(next, { preventScrollReset: true })
    setVisibleCount(pageSize)
  }
  const toggleFilter = (key: FilterKey, value: string) => setValues(key, filters[key].includes(value) ? filters[key].filter((item) => item !== value) : [...filters[key], value])
  const clearFilters = () => {
    const next = new URLSearchParams(searchParams)
    filterKeys.forEach((key) => next.delete(key))
    setSearchParams(next, { preventScrollReset: true })
    setVisibleCount(pageSize)
  }
  const updateBrand = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'All brands') next.delete('brand')
    else next.set('brand', value)
    next.delete('series')
    next.delete('model')
    setSearchParams(next, { preventScrollReset: true })
    setVisibleCount(pageSize)
  }
  const hasFilters = filterKeys.some((key) => filters[key].length > 0)
  const hasAdvancedFilters = filters.series.length + filters.model.length + filters.platform.length > 0

  return (
    <div className="overflow-x-clip">
      <section className="relative isolate border-b border-white/10 bg-[linear-gradient(120deg,#050604_0%,#0b0c10_58%,#15151e_100%)] px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36 md:pt-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_35%,rgba(238,62,55,0.12),transparent_35%)]" />
        <div className="relative mx-auto max-w-[1720px] lg:grid lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-12">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-brand">JUT GAMING / Store</p>
            <h1 className="display-type text-[clamp(2.8rem,8vw,7.5rem)] uppercase leading-[0.88] tracking-[-0.04em]">
              Built for <span className="block text-white/55">the game.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-lg">
              Explore gaming equipment, starting with sim racing wheels and the gear around them.
            </p>
            <a href="#gaming-wheels" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-brand px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
              Explore gaming wheels
            </a>
          </div>
          {heroImage && <img src={heroImage.src} alt="" aria-hidden="true" className="hidden h-[340px] w-full object-contain lg:block xl:h-[400px]" />}
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#101116] px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-[1720px]">
          <h2 className="display-type text-3xl uppercase sm:text-4xl">Store categories</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {storeCategories.map((category, index) => (
              <li key={category}>
                {index === 0 ? (
                  <a href="#gaming-wheels" className="inline-flex min-h-11 items-center rounded-full border border-brand/60 bg-brand/10 px-4 text-xs font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">{category}</a>
                ) : (
                  <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 px-4 text-xs text-white/50">{category} <span className="text-[9px] uppercase tracking-wider">Soon</span></span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="gaming-wheels" className="scroll-mt-24 bg-[#101116] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-[1720px]">
          <div className="border-b border-white/10 pb-6">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">Phase 01 / Sim racing</p>
            <h2 className="display-type text-4xl uppercase sm:text-5xl">Gaming wheels</h2>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-white/55">
              MOZA and PXN racing equipment in one place. Listings are a product guide, not a confirmation of JUT stock or availability.
              Confirm compatibility and included components with the manufacturer before choosing a setup.
            </p>
          </div>
          <div className="my-7 flex flex-wrap items-end gap-4">
            <label className="flex min-w-[150px] flex-1 flex-col gap-2 text-xs font-bold uppercase tracking-wider text-white/60 sm:flex-none">
              Brand
              <select value={brand} onChange={(event) => updateBrand(event.target.value)} className="min-h-11 rounded-lg border border-white/20 bg-[#17181e] px-3 text-sm font-normal normal-case tracking-normal text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                <option>All brands</option><option value="MOZA">MOZA Racing</option><option>PXN</option>
              </select>
            </label>
            <label className="flex min-w-[170px] flex-1 flex-col gap-2 text-xs font-bold uppercase tracking-wider text-white/60 sm:flex-none lg:hidden">
              Product category
              <select value={category} onChange={(event) => setValues('category', event.target.value === 'All equipment' ? [] : [event.target.value])} className="min-h-11 rounded-lg border border-white/20 bg-[#17181e] px-3 text-sm font-normal normal-case tracking-normal text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                <option>All equipment</option>
                {wheelCategories.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="ml-auto hidden flex-col gap-2 text-xs font-bold uppercase tracking-wider text-white/60 lg:flex">
              Sort by
              <select value={sort} onChange={(event) => { setSort(event.target.value); setVisibleCount(pageSize) }} className="min-h-11 rounded-lg border border-white/20 bg-[#17181e] px-3 text-sm font-normal normal-case tracking-normal text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                <option value="catalogue">Catalogue order</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </label>
            <p aria-live="polite" className="pb-3 text-xs text-white/50"><motion.span key={matchingProducts.length} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.18 }}>{matchingProducts.length} {matchingProducts.length === 1 ? 'product' : 'products'}</motion.span></p>
          </div>
          <div className="lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[220px_minmax(0,1fr)] xl:gap-12">
            <CollectionFilters products={brandProducts} options={options} filters={filters} brand={brand} onToggle={toggleFilter} onClear={clearFilters} />
            <div className="min-w-0">
              {hasFilters && (
                <div className={`mb-4 flex-wrap items-center gap-2 ${hasAdvancedFilters ? 'flex' : 'hidden lg:flex'}`} aria-label="Active filters">
                  {filterKeys.flatMap((key) => filters[key].map((value) => (
                    <button key={`${key}-${value}`} type="button" onClick={() => toggleFilter(key, value)} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/20 px-3 text-xs text-white/75 transition-colors hover:border-brand hover:text-white">
                      {filterLabel(key, value, brand)} <span aria-hidden="true">×</span><span className="sr-only">: remove filter</span>
                    </button>
                  )))}
                  <button type="button" onClick={clearFilters} className="min-h-9 px-2 text-xs text-white/60 underline underline-offset-4 hover:text-white">Clear all</button>
                </div>
              )}
              {matchingProducts.length === 0 ? (
                <div className="py-8 text-sm text-white/60"><p>No products match these filters. Try another selection.</p><button type="button" onClick={clearFilters} className="mt-4 min-h-11 text-white underline underline-offset-4 hover:text-brand">Clear filters</button></div>
              ) : (
                <div key={`${brand}-${query}-${sort}`} data-reveal-stagger="" className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                  {matchingProducts.slice(0, visibleCount).map((product) => <ProductCard key={product.id} product={product} />)}
                </div>
              )}
              {visibleCount < matchingProducts.length && (
                <button type="button" onClick={() => setVisibleCount((count) => count + pageSize)} className="mt-8 inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                  Show more products
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
