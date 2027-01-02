import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, Gamepad2, Headphones, Map, MessageCircle, Monitor, Settings2, Truck, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useHeroSlideshow } from '../hooks/useHeroSlideshow'
import { usePageMetadata } from '../hooks/usePageMetadata'
import './maps-mods.css'

const imageRoot = '/images/maps&mods/optimized'
const maps = [
  {
    id: 'eldorado',
    name: 'Eldorado Map PRO',
    region: 'Brazil',
    description: 'Explore a Brazilian map project and discover roads beyond the base game.',
    fee: 'TZS 19,684',
    estimated: true,
  },
  {
    id: 'eaa',
    name: 'EAA Map',
    region: 'Brazil',
    description: 'Discover the roads and routes of a Brazilian map project for ETS2.',
    fee: 'TZS 5,920',
    estimated: true,
  },
  {
    id: 'promods',
    name: 'ProMods Europe',
    region: 'Europe',
    description: 'Explore a map expansion focused on the roads and regions of Europe.',
    fee: 'TZS 5,000',
    estimated: false,
  },
  {
    id: 'rbr',
    name: 'Mapa RBR',
    region: 'Brazil',
    description: 'Explore a Brazilian map project with over 10,000 km of roads, according to its creators.',
    fee: 'TZS 23,181',
    estimated: true,
  },
] as const

type MapProject = (typeof maps)[number]
type RegionFilter = 'All' | MapProject['region']

const desktopSlides = maps.map((map) => `${imageRoot}/${map.id}-desktop.webp`)
const mobileSlides = maps.map((map) => `${imageRoot}/${map.id}-mobile.webp`)

function getWhatsAppUrl(project: MapProject) {
  const message = encodeURIComponent(`Hello JUT GAMING, I would like to enquire about ${project.name} setup assistance.`)
  return `https://wa.me/255715661778?text=${message}`
}

const modCategories = [
  { title: 'Trucks', detail: 'Vehicles and driving', icon: Truck },
  { title: 'Interiors', detail: 'Cabins and accessories', icon: Settings2 },
  { title: 'Graphics', detail: 'Visuals and atmosphere', icon: Monitor },
  { title: 'Sounds', detail: 'Engine and environment', icon: Headphones },
]

function MapsHeroImages({ slides, media }: { slides: readonly string[]; media: string }) {
  const { activeSlide, visibleSlides } = useHeroSlideshow(slides, media)
  return (
    <div className="maps-hero__images" aria-hidden="true">
      {slides.map((src, index) => visibleSlides.includes(index) && (
        <picture key={src}>
          <source media={media} srcSet={src} type="image/webp" />
          <img alt="" className={`maps-hero__image${index === activeSlide ? ' is-active' : ''}`} decoding="async" />
        </picture>
      ))}
    </div>
  )
}

function MapDetails({ project, onClose, trigger }: {
  project: MapProject
  onClose: () => void
  trigger: HTMLButtonElement
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
      trigger.focus({ preventScroll: true })
    }
  }, [trigger])

  return (
    <dialog
      ref={dialogRef}
      className="maps-dialog"
      aria-labelledby="map-details-title"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <div className="maps-dialog__panel">
        <button ref={closeRef} type="button" className="maps-dialog__close" onClick={onClose} aria-label="Close map details">
          <X size={20} aria-hidden="true" />
        </button>
        <img src={`${imageRoot}/${project.id}-desktop.webp`} alt="" className="maps-dialog__image" />
        <div className="maps-dialog__content">
          <p className="maps-eyebrow">{project.region} / ETS2 map project</p>
          <h2 id="map-details-title" className="display-type mt-3 text-4xl uppercase leading-none sm:text-5xl">{project.name}</h2>
          <p className="mt-4 text-sm leading-7 text-white/65">{project.description}</p>
          <dl className="maps-details">
            <div><dt>Game</dt><dd>Euro Truck Simulator 2</dd></div>
            <div><dt>Supported version</dt><dd>Confirm before installation</dd></div>
            <div><dt>Download size</dt><dd>Confirm before download</dd></div>
            <div><dt>Setup assistance</dt><dd>{project.estimated ? 'Approx. ' : ''}{project.fee}</dd></div>
          </dl>
          <p className="mt-5 text-xs leading-6 text-white/50">
            This is a fee for assistance, not a map download. Confirm the current version, required DLC, download size and final fee with JUT GAMING.
          </p>
          {project.estimated && <p className="mt-2 text-xs leading-6 text-white/45">Estimate converted from BRL on 2 Jan 2027; exchange rates may change.</p>}
          <a href={getWhatsAppUrl(project)} target="_blank" rel="noopener noreferrer" className="maps-button maps-button--primary mt-6">
            <MessageCircle size={17} aria-hidden="true" /> Enquire on WhatsApp <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </dialog>
  )
}

export function MapsModsPage() {
  const [filter, setFilter] = useState<RegionFilter>('All')
  const [selected, setSelected] = useState<{ project: MapProject; trigger: HTMLButtonElement } | null>(null)
  const { hash } = useLocation()
  const filteredMaps = maps.filter((project) => filter === 'All' || project.region === filter)

  useEffect(() => {
    if (hash !== '#featured-maps') return
    let secondFrame = 0
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        document.getElementById('featured-maps')?.scrollIntoView({ block: 'start' })
      })
    })
    return () => {
      window.cancelAnimationFrame(firstFrame)
      window.cancelAnimationFrame(secondFrame)
    }
  }, [hash])

  usePageMetadata(
    'ETS2 Maps & Mods | JUT GAMING',
    'Explore ETS2 map projects and enquire about map setup assistance with JUT GAMING.',
  )

  return (
    <div className="maps-page overflow-hidden">
      <section className="maps-hero site-section relative isolate overflow-hidden" aria-labelledby="maps-page-heading">
        <MapsHeroImages slides={desktopSlides} media="(min-width: 768px)" />
        <MapsHeroImages slides={mobileSlides} media="(max-width: 767px)" />
        <div className="maps-hero__shade" aria-hidden="true" />
        <div className="maps-hero__content relative z-10 mx-auto flex max-w-[1720px] items-center px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="maps-eyebrow mb-5 flex items-center gap-3"><span className="h-px w-10 bg-brand" aria-hidden="true" /> Discover / ETS2</p>
            <h1 id="maps-page-heading" className="maps-hero__title display-type uppercase leading-[0.85] tracking-[-0.045em]">
              Maps &amp; <span className="text-brand">Mods.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/75 sm:text-lg">
              Explore new roads. Discover new worlds.<br />Upgrade your gameplay.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#featured-maps" className="maps-button maps-button--primary"><Map size={17} aria-hidden="true" /> Explore maps</a>
              <a href="#mod-collection" className="maps-button maps-button--outline"><Settings2 size={17} aria-hidden="true" /> Browse mods</a>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-maps" className="site-section scroll-mt-24 px-5 py-16 sm:px-8 md:py-24" aria-labelledby="featured-maps-heading">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="maps-eyebrow mb-3">01 / Explore</p>
              <h2 id="featured-maps-heading" className="maps-section-title display-type uppercase">Featured maps</h2>
            </div>
            <div className="maps-filters" role="group" aria-label="Filter maps by region">
              {(['All', 'Brazil', 'Europe'] as const).map((region) => (
                <button key={region} type="button" aria-pressed={filter === region} onClick={() => setFilter(region)}>{region}</button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {filteredMaps.map((project) => (
              <article key={project.id} className="maps-card">
                <img
                  src={`${imageRoot}/${project.id}-card-720.webp`}
                  srcSet={`${imageRoot}/${project.id}-card-480.webp 480w, ${imageRoot}/${project.id}-card-720.webp 720w`}
                  sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                  width="480"
                  height="640"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="maps-card__image"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="maps-eyebrow">{project.region} / ETS2</p>
                  <h3 className="display-type mt-3 text-3xl uppercase leading-none">{project.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-white/55">{project.description}</p>
                  <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/60">Setup assistance: <strong className="text-white">{project.estimated ? 'Approx. ' : ''}{project.fee}</strong></p>
                  {project.id === 'eldorado' ? (
                    <Link to="/maps-mods/eldorado" className="maps-card__button mt-4">
                      View details <ArrowRight size={16} aria-hidden="true" /><span className="sr-only"> for {project.name}</span>
                    </Link>
                  ) : (
                    <button type="button" className="maps-card__button mt-4" onClick={(event) => setSelected({ project, trigger: event.currentTarget })}>
                      View details <ArrowRight size={16} aria-hidden="true" /><span className="sr-only"> for {project.name}</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-6 text-white/45">Illustrative artwork. Compatibility, download size and required DLC must be confirmed before installation.</p>
        </div>
      </section>

      <section id="mod-collection" className="site-section scroll-mt-24 border-y border-white/10 bg-[#101116] px-5 py-16 sm:px-8 md:py-24" aria-labelledby="mod-collection-heading">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="maps-eyebrow mb-3">02 / Coming later</p>
              <h2 id="mod-collection-heading" className="maps-section-title display-type uppercase">Mod collection</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/55">A preview of categories to explore in the future. No mods are listed yet.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {modCategories.map(({ title, detail, icon: Icon }) => (
              <article key={title} className="maps-mod-card">
                <Icon size={28} className="text-brand" aria-hidden="true" />
                <h3 className="display-type mt-6 text-2xl uppercase">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-white/50">{detail}</p>
                <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/35">Coming soon</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section px-5 py-16 sm:px-8">
        <div className="maps-cta mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <Gamepad2 size={36} className="shrink-0 text-brand" aria-hidden="true" />
            <div><h2 className="display-type text-3xl uppercase">Enhance your experience.</h2><p className="mt-1 text-sm text-white/55">Explore the games behind the journeys.</p></div>
          </div>
          <Link to="/games" className="maps-button maps-button--primary">Explore games <ArrowDown size={16} className="-rotate-90" aria-hidden="true" /></Link>
        </div>
      </section>
      {selected && <MapDetails project={selected.project} trigger={selected.trigger} onClose={() => setSelected(null)} />}
    </div>
  )
}

export function EldoradoPage() {
  const project = maps[0]
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  usePageMetadata(
    'Eldorado Map PRO | JUT GAMING',
    'Explore Eldorado Map PRO for ETS2 and enquire about version compatibility and setup assistance.',
  )

  return (
    <div className="maps-page overflow-hidden">
      <section className="site-section px-5 pb-16 pt-28 sm:px-8 md:pb-24 md:pt-36" aria-labelledby="eldorado-heading">
        <div className="mx-auto max-w-[1500px]">
          <Link to="/maps-mods#featured-maps" className="maps-back-link">
            <ArrowRight size={16} className="rotate-180" aria-hidden="true" /> Back to featured maps
          </Link>
          <div className="maps-project-layout mt-8">
            <div className="maps-project-art">
              <picture>
                <source media="(max-width: 767px)" srcSet={`${imageRoot}/eldorado-mobile.webp`} type="image/webp" />
                <img src={`${imageRoot}/eldorado-desktop.webp`} alt="" className="maps-project-art__image" />
              </picture>
              <p>Illustrative artwork</p>
            </div>
            <div className="maps-project-copy">
              <p className="maps-eyebrow">Brazil / ETS2 map project</p>
              <h1 id="eldorado-heading" className="display-type mt-4 text-5xl uppercase leading-none sm:text-6xl">Eldorado <span className="text-brand">Map PRO.</span></h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/65">{project.description}</p>
              <dl className="maps-details">
                <div><dt>Game</dt><dd>Euro Truck Simulator 2</dd></div>
                <div><dt>Region</dt><dd>Brazil</dd></div>
                <div><dt>Download size</dt><dd>Confirm before download</dd></div>
                <div><dt>Setup assistance</dt><dd>Approx. {project.fee}</dd></div>
              </dl>
              <div className="maps-compatibility">
                <h2 className="display-type text-2xl uppercase">Check your ETS2 version</h2>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  Ask us about these versions: compatibility depends on the specific Eldorado release and is not yet confirmed.
                </p>
                <ul className="maps-version-list" aria-label="ETS2 versions to check">
                  {['1.60', '1.61', '1.62'].map((version) => <li key={version}>ETS2 {version}</li>)}
                </ul>
                <p className="mt-3 text-xs leading-6 text-white/50">Send us your ETS2 version before installation so we can confirm the matching map release and required DLC.</p>
              </div>
              <p className="mt-5 text-xs leading-6 text-white/50">
                This is a fee for assistance, not a map download. Estimate converted from BRL on 2 Jan 2027; confirm the final fee with JUT GAMING.
              </p>
              <a href={getWhatsAppUrl(project)} target="_blank" rel="noopener noreferrer" className="maps-button maps-button--primary mt-6">
                <MessageCircle size={17} aria-hidden="true" /> Enquire on WhatsApp <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
