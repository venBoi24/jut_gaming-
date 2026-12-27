import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { StoreProduct } from '../../data/store/catalogue'
import { productCardSizes, productDetailSizes, productImageDimensions, productImageSrcSet, productLightboxSizes } from '../../data/store/productImageVariants'
import { useReducedMotion } from '../../lib/motion'
import { publicAssetSrcSet, publicAssetUrl } from '../../lib/media'

type ProductImage = NonNullable<StoreProduct['image']>

/** Store image that serves a WebP size tier when one exists and falls back to the original file if the tier fails. */
function StoreImage({
  image,
  sizes,
  eager = false,
  priority = false,
  className,
  onFatal,
}: {
  image: ProductImage
  sizes: string
  eager?: boolean
  priority?: boolean
  className?: string
  onFatal?: () => void
}) {
  const [tierless, setTierless] = useState(false)
  const srcSet = tierless ? undefined : publicAssetSrcSet(productImageSrcSet(image.src))
  const dimensions = productImageDimensions(image.src)
  return (
    <img
      src={publicAssetUrl(image.src)}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={dimensions?.width}
      height={dimensions?.height}
      alt={image.alt}
      loading={eager || priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? ({ fetchpriority: 'high' } as Record<string, string>) : null)}
      onError={(event) => {
        const requested = event.currentTarget.currentSrc || event.currentTarget.src
        if (!tierless && /\.w\d+\.webp$/i.test(requested)) {
          setTierless(true)
          return
        }
        onFatal?.()
      }}
      className={className}
    />
  )
}

function Lightbox({
  product,
  images,
  selected,
  onSelect,
  onClose,
}: {
  product: StoreProduct
  images: ProductImage[]
  selected: number
  onSelect: (index: number) => void
  onClose: () => void
}) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()
  const [failedSrc, setFailedSrc] = useState<string>()
  const controlsRef = useRef({ selected, onSelect, onClose })
  controlsRef.current = { selected, onSelect, onClose }

  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const background = Array.from(document.body.children).filter(
      (element): element is HTMLElement => element instanceof HTMLElement && element !== overlay,
    )
    const previousInert = background.map((element) => element.inert)
    const previousOverflow = document.body.style.overflow
    background.forEach((element) => { element.inert = true })
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        controlsRef.current.onClose()
      } else if (images.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault()
        const direction = event.key === 'ArrowLeft' ? -1 : 1
        controlsRef.current.onSelect((controlsRef.current.selected + direction + images.length) % images.length)
      } else if (event.key === 'Tab') {
        const controls = overlay.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (!first || !last) return
        if (event.shiftKey && (document.activeElement === first || !overlay.contains(document.activeElement))) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && (document.activeElement === last || !overlay.contains(document.activeElement))) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      background.forEach((element, index) => { element.inert = previousInert[index] })
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [images.length])

  const image = images[selected]
  return (
    <motion.div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} image viewer`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.18 }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close image viewer" className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/60 p-3 text-white hover:bg-white/10 sm:right-8 sm:top-8">
        <X size={20} aria-hidden="true" />
      </button>
      <div className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-4" onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
        <div className="flex min-h-0 w-full flex-1 items-center justify-center" onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
          {failedSrc === image.src ? (
            <p className="text-sm text-white/70">This image could not be loaded.</p>
          ) : (
            <StoreImage image={image} sizes={productLightboxSizes} eager onFatal={() => setFailedSrc(image.src)} className="max-h-full max-w-full object-contain" />
          )}
        </div>
        <div className="flex shrink-0 items-center gap-4">
          {images.length > 1 && (
            <button type="button" onClick={() => onSelect((selected - 1 + images.length) % images.length)} aria-label="Previous image" className="rounded-full border border-white/20 p-2 text-white hover:bg-white/10">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
          )}
          <p aria-live="polite" className="text-center text-xs text-white/70">{product.name}{images.length > 1 ? ` · ${selected + 1} / ${images.length}` : ''}</p>
          {images.length > 1 && (
            <button type="button" onClick={() => onSelect((selected + 1) % images.length)} aria-label="Next image" className="rounded-full border border-white/20 p-2 text-white hover:bg-white/10">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          )}
        </div>
        {images.length > 1 && (
          <div className="flex shrink-0 gap-2" role="group" aria-label="Choose image">
            {images.map((item, index) => (
              <button key={item.src} type="button" aria-label={`Show image ${index + 1}: ${item.alt}`} aria-pressed={selected === index} onClick={() => onSelect(index)} className={`h-14 w-14 overflow-hidden rounded-lg border bg-[#15151b] ${selected === index ? 'border-brand' : 'border-white/20'}`}>
                <StoreImage image={item} sizes="56px" className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function ProductMedia({ product, detail = false, priority = false, imageOverride }: { product: StoreProduct; detail?: boolean; priority?: boolean; imageOverride?: ProductImage }) {
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState(false)
  const [failedSrc, setFailedSrc] = useState<string>()
  const lead = imageOverride ?? product.image
  const images = lead
    ? [lead, ...(product.gallery ?? [])].filter((image) => image.identity === 'verified' && image.rights === 'confirmed')
    : []
  const image = images[selected]
  const imagePadding = product.category === 'Bundles' ? 'md:p-[2%]' : product.category === 'Pedals' ? 'md:p-[3%]' : 'md:p-[4%]'

  return (
    <>
      {image && failedSrc !== image.src ? (
        <button type="button" onClick={() => setOpen(true)} aria-label={`Enlarge image of ${product.name}`} className="group relative block aspect-square w-full overflow-hidden bg-[#101116] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
          <StoreImage
            image={image}
            sizes={detail ? productDetailSizes : productCardSizes}
            eager={detail}
            priority={priority}
            onFatal={() => setFailedSrc(image.src)}
            className={`h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.02] ${imagePadding} ${product.mobileImageZoom ? 'max-md:scale-125 max-md:group-hover:scale-125' : ''}`}
          />
          <span aria-hidden="true" className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/60 p-2 text-white/80 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"><Maximize2 size={16} /></span>
        </button>
      ) : (
        <div className="flex aspect-square items-center justify-center bg-[#15151b] text-white/55">
          <div className="flex flex-col items-center gap-3 text-center"><ImageOff size={24} className="text-brand/70" aria-hidden="true" /><span className="text-[10px] font-bold uppercase tracking-[0.16em]">{image ? 'Product image unavailable' : 'Product image coming soon'}</span></div>
        </div>
      )}
      {detail && images.length > 1 && (
        <div role="group" aria-label={`${product.name} image gallery`} className="flex flex-wrap gap-2 p-4">
          {images.map((item, index) => (
            <button key={item.src} type="button" aria-label={`Show ${item.alt}`} aria-pressed={selected === index} onClick={() => setSelected(index)} className={`h-16 w-16 overflow-hidden rounded-lg border bg-[#15151b] ${selected === index ? 'border-brand' : 'border-white/20'}`}>
              <StoreImage image={item} sizes="64px" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
      {createPortal(
        <AnimatePresence>
          {open && image && <Lightbox product={product} images={images} selected={selected} onSelect={setSelected} onClose={() => setOpen(false)} />}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
