import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useReducedMotion } from '../../lib/motion'
import './gameplay-gallery.css'

const videos = [
  { id: 'ets2-1', game: 'ETS 2', label: 'ETS 2 gameplay clip 1', image: '/images/games/ets2/ets%202%20update%202.jfif', src: '/videos/ets%202%20clip%201.mp4' },
  { id: 'ets2-2', game: 'ETS 2', label: 'ETS 2 gameplay clip 2', image: '/images/games/ets2/ets%202%20update%201.jfif', src: '/videos/ets%202%20clip%202%20optimized.mp4' },
  { id: 'gta-v', game: 'GTA V', label: 'GTA V gameplay', image: '/images/games/gta-v/gta%20v%20update.jfif', src: '/videos/gta%20v.mp4' },
  { id: 'breakpoint', game: 'Ghost Recon Breakpoint', label: 'Ghost Recon Breakpoint gameplay', image: '/images/games/ghost-recon/breakpoint%20update.jfif', src: '/videos/breakpoint.mp4', fallback: '/videos/breakpoint%20compatible.mp4' },
]

type GameplayVideo = (typeof videos)[number]

function GameplayModal({ video, trigger, onClose }: {
  video: GameplayVideo
  trigger: HTMLButtonElement
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const closingRef = useRef(false)
  const [failed, setFailed] = useState(false)
  const [playBlocked, setPlayBlocked] = useState(false)
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    const dialog = dialogRef.current
    const player = videoRef.current
    if (!dialog) return
    let active = true
    const bodyOverflow = document.body.style.overflow
    const htmlOverflow = document.documentElement.style.overflow
    const scrollX = window.scrollX
    const scrollY = window.scrollY
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()
    player?.play().catch(() => { if (active) setPlayBlocked(true) })
    return () => {
      active = false
      player?.pause()
      if (dialog.open) dialog.close()
      document.body.style.overflow = bodyOverflow
      document.documentElement.style.overflow = htmlOverflow
      trigger.focus({ preventScroll: true })
      if (window.scrollX !== scrollX || window.scrollY !== scrollY) {
        window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' })
      }
    }
  }, [trigger])

  const close = () => {
    closingRef.current = true
    const player = videoRef.current
    if (player) {
      player.pause()
      player.querySelectorAll('source').forEach((source) => source.removeAttribute('src'))
      player.load()
    }
    onClose()
  }

  return createPortal(
    <motion.dialog
      ref={dialogRef}
      className="about-video-dialog"
      aria-labelledby="about-video-dialog-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.18 }}
      onCancel={(event) => { event.preventDefault(); close() }}
      onClick={(event) => { if (event.target === event.currentTarget) close() }}
    >
      <div className="about-video-dialog__content">
        <div className="about-video-dialog__header">
          <h3 id="about-video-dialog-title" className="display-type text-2xl uppercase">{video.label}</h3>
          <button ref={closeRef} type="button" onClick={close} className="about-video-dialog__close" aria-label="Close gameplay video">
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <video ref={videoRef} controls autoPlay playsInline preload="none" onPlay={() => setPlayBlocked(false)} onError={() => { if (!closingRef.current) setFailed(true) }} className="about-video-dialog__player">
          <source src={video.src} type={'fallback' in video ? 'video/mp4; codecs="hvc1"' : 'video/mp4'} />
          {'fallback' in video && <source src={video.fallback} type="video/mp4" />}
          Your browser does not support HTML5 video.
        </video>
        {failed && <p role="alert" className="mt-3 text-sm text-white/75">This video could not be played in your browser.</p>}
        {!failed && playBlocked && <p role="status" className="mt-3 text-sm text-white/75">Press play to start the video.</p>}
      </div>
    </motion.dialog>,
    document.body,
  )
}
export function GameplayGallery({ galleryId }: { galleryId: string }) {
  const [active, setActive] = useState<{ video: GameplayVideo; trigger: HTMLButtonElement } | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const galleryRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return

    const updateCurrentIndex = () => {
      const maxScroll = gallery.scrollWidth - gallery.clientWidth
      if (maxScroll <= 1 || gallery.scrollLeft <= 1) {
        setCurrentIndex(0)
        return
      }
      if (gallery.scrollLeft >= maxScroll - 1) {
        setCurrentIndex(videos.length - 1)
        return
      }

      const center = gallery.getBoundingClientRect().left + gallery.clientLeft + gallery.clientWidth / 2
      let closestIndex = 0
      let closestDistance = Infinity
      Array.from(gallery.children).forEach((card, index) => {
        const bounds = card.getBoundingClientRect()
        const distance = Math.abs(bounds.left + bounds.width / 2 - center)
        if (distance < closestDistance) {
          closestIndex = index
          closestDistance = distance
        }
      })
      setCurrentIndex(closestIndex)
    }

    updateCurrentIndex()
    gallery.addEventListener('scroll', updateCurrentIndex, { passive: true })
    window.addEventListener('resize', updateCurrentIndex)
    return () => {
      gallery.removeEventListener('scroll', updateCurrentIndex)
      window.removeEventListener('resize', updateCurrentIndex)
    }
  }, [])

  const moveToCard = (index: number) => {
    const gallery = galleryRef.current
    const card = gallery?.children.item(index)
    if (!gallery || !card) return
    const galleryBounds = gallery.getBoundingClientRect()
    const cardBounds = card.getBoundingClientRect()
    gallery.scrollTo({
      left: gallery.scrollLeft + cardBounds.left + cardBounds.width / 2
        - (galleryBounds.left + gallery.clientLeft + gallery.clientWidth / 2),
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <>
      <div className="about-video-nav">
        <p>Swipe to explore gameplay</p>
        <div className="about-video-nav__controls">
          <button type="button" aria-label="Previous gameplay video" aria-controls={galleryId} disabled={currentIndex === 0} onClick={() => moveToCard(currentIndex - 1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <span aria-live="polite" aria-label={`Gameplay video ${currentIndex + 1} of ${videos.length}`}>{currentIndex + 1} / {videos.length}</span>
          <button type="button" aria-label="Next gameplay video" aria-controls={galleryId} disabled={currentIndex === videos.length - 1} onClick={() => moveToCard(currentIndex + 1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div ref={galleryRef} id={galleryId} className="about-video-grid" role="region" aria-label="Gameplay videos; scroll horizontally to see more" tabIndex={0}>
        {videos.map((video) => (
          <article key={video.id} className="about-video-card">
            <button type="button" className="about-video-card__button" aria-label={`Play ${video.label}`} onClick={(event) => setActive({ video, trigger: event.currentTarget })}>
              <span className={`about-video-card__image about-video-card__image--${video.id}`}>
                <img src={video.image} alt="" loading="lazy" decoding="async" />
                <span className="about-video-card__shade" aria-hidden="true" />
                <span className="about-video-card__play"><Play size={21} fill="currentColor" aria-hidden="true" /></span>
              </span>
              <span className="about-video-card__details">
                <span className="about-video-card__eyebrow">Gameplay</span>
                <span className="display-type mt-2 block text-2xl uppercase leading-none">{video.game}</span>
                <ArrowUpRight className="about-video-card__arrow" size={20} aria-hidden="true" />
              </span>
            </button>
          </article>
        ))}
      </div>
      <AnimatePresence>
        {active && <GameplayModal key={active.video.id} video={active.video} trigger={active.trigger} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </>
  )
}
