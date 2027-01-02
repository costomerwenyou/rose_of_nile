import React, { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/gallery'
import { EgyptianDivider, RoseOfNileEmblem } from './EgyptianOrnaments'
import { EgyptianFloatingIcons } from './EgyptianFloatingIcons'
import { useRevealInView } from '../hooks/useRevealInView'
import { useReducedMotion } from '../hooks/useReducedMotion'

const CATEGORIES: GalleryCategory[] = ['All', 'Nail Art', 'PMU', 'Studio']

const PALETTE_STYLES: Record<GalleryItem['palette'], string> = {
  'obsidian-gold': 'from-[#17110D] via-[#261B14] to-[#120D09] text-ivory',
  'ivory-brass': 'from-[#F7EFE4] via-[#EFE3D2] to-[#E4D1B8] text-obsidian',
  'burgundy-rose': 'from-[#54252E] via-[#3A171E] to-[#1A0D10] text-ivory',
  'sandstone-lotus': 'from-[#C5A078] via-[#A9825A] to-[#6E5134] text-ivory',
  'sage-marble': 'from-[#7B8870] via-[#5E6A54] to-[#2F372A] text-ivory',
}

function getSlidePresentation(offset: number): {
  wrapperClass: string
  transform: string
} {
  if (offset === 0) {
    return {
      wrapperClass:
        'z-20 h-[400px] w-[240px] sm:h-[450px] sm:w-[290px] lg:h-[500px] lg:w-[335px] opacity-100 shadow-[0_26px_65px_rgba(56,37,31,0.28)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
      transform: 'translate3d(-50%, -50%, 0) perspective(1200px) rotateY(0deg)',
    }
  }
  if (offset === -1) {
    return {
      wrapperClass:
        'z-10 h-[320px] w-[150px] sm:h-[370px] sm:w-[190px] lg:h-[415px] lg:w-[225px] opacity-90 hover:opacity-100 shadow-[0_14px_34px_rgba(56,37,31,0.16)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
      transform: 'translate3d(calc(-50% - var(--s1)), -50%, 0) perspective(1200px) rotateY(18deg)',
    }
  }
  if (offset === 1) {
    return {
      wrapperClass:
        'z-10 h-[320px] w-[150px] sm:h-[370px] sm:w-[190px] lg:h-[415px] lg:w-[225px] opacity-90 hover:opacity-100 shadow-[0_14px_34px_rgba(56,37,31,0.16)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
      transform: 'translate3d(calc(-50% + var(--s1)), -50%, 0) perspective(1200px) rotateY(-18deg)',
    }
  }
  if (offset === -2) {
    return {
      wrapperClass:
        'z-0 hidden md:block h-[300px] w-[155px] lg:h-[340px] lg:w-[180px] opacity-70 hover:opacity-95 shadow-[0_10px_24px_rgba(56,37,31,0.12)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
      transform:
        'translate3d(calc(-50% - var(--s2)), -50%, 0) perspective(1200px) rotateY(24deg) scale(0.94)',
    }
  }
  if (offset === 2) {
    return {
      wrapperClass:
        'z-0 hidden md:block h-[300px] w-[155px] lg:h-[340px] lg:w-[180px] opacity-70 hover:opacity-95 shadow-[0_10px_24px_rgba(56,37,31,0.12)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
      transform:
        'translate3d(calc(-50% + var(--s2)), -50%, 0) perspective(1200px) rotateY(-24deg) scale(0.94)',
    }
  }
  if (offset < -2) {
    return {
      wrapperClass:
        'pointer-events-none -z-10 h-[280px] w-[140px] opacity-0 transition-none',
      transform:
        'translate3d(calc(-50% - var(--s3)), -50%, 0) perspective(1200px) rotateY(28deg) scale(0.88)',
    }
  }
  return {
    wrapperClass:
      'pointer-events-none -z-10 h-[280px] w-[140px] opacity-0 transition-none',
    transform:
      'translate3d(calc(-50% + var(--s3)), -50%, 0) perspective(1200px) rotateY(-28deg) scale(0.88)',
  }
}

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All')
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartXRef = useRef<number | null>(null)
  const { ref: stageRef, visible } = useRevealInView<HTMLDivElement>()
  const reducedMotion = useReducedMotion()

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory)

  const total = filteredItems.length
  const safeActiveIndex = total > 0 ? activeIndex % total : 0
  const activeItem = filteredItems[safeActiveIndex]

  const goPrev = () => {
    if (total === 0) return
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const goNext = () => {
    if (total === 0) return
    setActiveIndex((prev) => (prev + 1) % total)
  }

  useEffect(() => {
    if (!visible || isPaused || lightboxIndex !== null || reducedMotion || total <= 1) return
    const timer = window.setInterval(() => {
      if (document.hidden) return
      setActiveIndex((prev) => (prev + 1) % total)
    }, 3800)
    return () => window.clearInterval(timer)
  }, [visible, isPaused, lightboxIndex, reducedMotion, total])

  useEffect(() => {
    if (lightboxIndex === null || total === 0) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total))
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex, total])

  const selectedItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null

  return (
    <section
      id="gallery"
      className="bg-site-gradient relative overflow-hidden border-t border-brass/25 py-20 text-obsidian sm:py-28"
    >
      {/* Subtle Light Ambient Backdrop Synced With Active Center Image */}
      {activeItem?.imageUrl && (
        <img
          key={activeItem.id}
          src={activeItem.imageUrl}
          alt=""
          aria-hidden="true"
          width={1200}
          height={900}
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-15 blur-2xl transition-opacity duration-700"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFF8F0]/90 via-[#F5EAD9]/80 to-[#E8D7C4]/95"
      />

      {/* Warm Blush & Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,224,227,0.75)_0%,transparent_70%)] blur-2xl"
      />

      {/* Scattered Egyptian Gold Decorative Elements */}
      <EgyptianFloatingIcons
        placements={[
          { icon: 'anubis', className: 'left-4 top-14 h-12 w-9 opacity-20 -rotate-6 sm:left-8 sm:top-16 sm:h-16 sm:w-12 animate-float-slow' },
          { icon: 'lotus', className: 'right-4 top-14 h-12 w-10 opacity-20 rotate-6 sm:right-8 sm:top-20 sm:h-14 sm:w-12' },
          { icon: 'eyeOfHorus', className: 'left-8 bottom-14 hidden h-11 w-14 opacity-20 -rotate-3 lg:block animate-float-slow' },
          { icon: 'ankh', className: 'right-10 bottom-14 hidden h-14 w-10 opacity-20 rotate-6 lg:block' },
          { icon: 'wingedScarab', className: 'left-1/4 top-12 hidden h-10 w-14 opacity-15 -rotate-6 xl:block' },
          { icon: 'cartouche', className: 'right-1/4 top-10 hidden h-14 w-8 opacity-15 rotate-6 xl:block' },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Editorial Header + Category Navigation */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#86571D]">
            EDITORIAL PORTFOLIO
          </p>
          <h2 className="mt-3 font-cormorant text-4xl font-normal tracking-wide text-obsidian sm:text-5xl">
            View Our Artistry
          </h2>
          <p className="mt-3 font-jost text-sm font-normal text-obsidian/80 sm:text-base">
            Curated nail artistry, restorative foot rituals, private lash and permanent makeup
            suite, and studio space in Indiranagar.
          </p>
          <EgyptianDivider className="mx-auto mt-6 max-w-xs" />
        </div>

        {/* Category Filter Tabs (Underline Sanctuary Style) */}
        <div
          role="tablist"
          aria-label="Gallery Categories"
          className="mt-8 flex flex-wrap items-center justify-center gap-6 border-b border-brass/25 pb-3"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setActiveCategory(cat)
                  setActiveIndex(0)
                  setLightboxIndex(null)
                }}
                className={`relative pb-2 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors after:absolute after:-bottom-[13px] after:left-0 after:h-[2px] after:bg-[#86571D] after:transition-all after:duration-300 ${
                  active
                    ? 'text-obsidian after:w-full'
                    : 'text-obsidian/65 hover:text-obsidian after:w-0'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* 5-Panel 3D Perspective Coverflow Showcase */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={(e) => {
            setIsPaused(true)
            touchStartXRef.current = e.touches[0]?.clientX ?? null
          }}
          onTouchEnd={(e) => {
            setIsPaused(false)
            if (touchStartXRef.current === null) return
            const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current
            const delta = touchStartXRef.current - endX
            touchStartXRef.current = null
            if (Math.abs(delta) > 36) {
              if (delta > 0) goNext()
              else goPrev()
            }
          }}
          onTouchCancel={() => setIsPaused(false)}
          className={`relative mt-10 flex items-center justify-center transition-all duration-700 sm:mt-14 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {/* Left Navigation Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous gallery showcase"
            className="absolute left-0 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-brass/35 bg-[#FFF8F0]/90 text-obsidian shadow-[0_8px_22px_rgba(56,37,31,0.12)] backdrop-blur-sm transition-all hover:border-brass hover:bg-[#D9B26F] hover:text-[#2B1B12] sm:left-3 lg:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Perspective Slide-In Fan Stage */}
          <div className="relative h-[430px] w-full overflow-hidden [--s1:205px] [--s2:350px] [--s3:470px] sm:h-[480px] sm:[--s1:255px] sm:[--s2:445px] sm:[--s3:610px] lg:h-[530px] lg:[--s1:298px] lg:[--s2:518px] lg:[--s3:710px]">
            {filteredItems.map((item, idx) => {
              let offset = idx - safeActiveIndex
              if (offset > total / 2) offset -= total
              if (offset <= -total / 2) offset += total
              if (Math.abs(offset) > 3) return null

              const isCenter = offset === 0
              const config = getSlidePresentation(offset)

              return (
                <figure
                  key={item.id}
                  style={{ transform: config.transform }}
                  onClick={() => {
                    if (isCenter) {
                      setLightboxIndex(idx)
                    } else {
                      setActiveIndex(idx)
                    }
                  }}
                  className={`group absolute left-1/2 top-1/2 cursor-pointer overflow-hidden rounded-xl border border-brass/30 bg-[#F5EAD9] will-change-transform ${
                    reducedMotion ? '!transition-none' : ''
                  } ${config.wrapperClass}`}
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      width={item.aspect === 'wide' ? 1200 : 1000}
                      height={item.aspect === 'tall' ? 1500 : item.aspect === 'square' ? 1000 : 900}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-6 text-center ${PALETTE_STYLES[item.palette]}`}
                    >
                      <RoseOfNileEmblem className="mb-3 h-12 w-12 opacity-85" />
                      <p className="font-cormorant text-xl">{item.title}</p>
                    </div>
                  )}

                  {/* Readability Gradient */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${
                      isCenter
                        ? 'bg-gradient-to-t from-black/85 via-black/30 to-black/15'
                        : 'bg-black/25 transition-colors duration-300 group-hover:bg-black/10'
                    }`}
                  />

                  {/* Center Active Card Details (matching Pinterest UI/UX) */}
                  {isCenter && (
                    <>
                      <span className="absolute right-4 top-4 rounded-full border border-white/25 bg-black/45 px-3 py-1 font-jost text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFF8F0] backdrop-blur-md">
                        {item.category}
                      </span>

                      <div className="absolute inset-x-0 bottom-0 p-5 text-left sm:p-6">
                        <figcaption className="font-cinzel text-xl font-medium uppercase leading-snug tracking-[0.1em] text-[#FFF8F0] drop-shadow-sm sm:text-2xl">
                          {item.title}
                        </figcaption>
                        <div className="my-3 h-px w-10 bg-[#D9B26F]" />
                        <p className="line-clamp-2 font-jost text-xs font-light leading-relaxed text-[#EAD7BD]/90 sm:text-sm">
                          {item.caption}
                        </p>
                        <div className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#D9B26F]">
                          <Expand className="h-3.5 w-3.5" />
                          <span>View Plate</span>
                        </div>
                      </div>
                    </>
                  )}
                </figure>
              )
            })}
          </div>

          {/* Right Navigation Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next gallery showcase"
            className="absolute right-0 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-brass/35 bg-[#FFF8F0]/90 text-obsidian shadow-[0_8px_22px_rgba(56,37,31,0.12)] backdrop-blur-sm transition-all hover:border-brass hover:bg-[#D9B26F] hover:text-[#2B1B12] sm:right-3 lg:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Minimal Center Pagination Dots + Counter */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 px-2">
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
            {filteredItems.map((item, idx) => {
              const isCurrent = idx === safeActiveIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${item.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'w-6 bg-[#86571D]'
                      : 'w-2 bg-obsidian/25 hover:bg-obsidian/55'
                  }`}
                />
              )
            })}
          </div>
          <span className="ml-2 font-jost text-[11px] font-medium tracking-[0.2em] text-[#86571D]">
            {String(safeActiveIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Full-Screen Gallery Lightbox */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 p-6 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-6 top-6 border border-gold/40 p-2.5 text-gold transition-colors hover:bg-gold hover:text-obsidian"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total))
            }
            aria-label="Previous gallery item"
            className="absolute left-4 top-1/2 -translate-y-1/2 border border-gold/30 p-3 text-gold transition-colors hover:bg-gold/15 sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="mx-auto w-full max-w-5xl border border-gold/40 bg-[#1B140F] p-4 text-center text-ivory sm:p-6">
            {selectedItem.imageUrl ? (
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.alt}
                width={selectedItem.aspect === 'wide' ? 1200 : 1000}
                height={selectedItem.aspect === 'tall' ? 1500 : selectedItem.aspect === 'square' ? 1000 : 900}
                decoding="async"
                className="mx-auto max-h-[75vh] w-full object-contain"
              />
            ) : (
              <div
                className={`mx-auto flex h-80 w-full flex-col items-center justify-center bg-gradient-to-br p-8 ${PALETTE_STYLES[selectedItem.palette]}`}
              >
                <RoseOfNileEmblem className="mb-4 h-16 w-16" glow />
                <p className="font-cormorant text-3xl">{selectedItem.title}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.26em] opacity-80">
                  Studio Photography
                </p>
              </div>
            )}

            <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-[#EAD7BD]">
              {selectedItem.category}
            </p>
            <h3 className="mt-2 font-cormorant text-3xl text-ivory">{selectedItem.title}</h3>
            <p className="mt-2 font-jost text-sm font-light text-sandstone-light/90">
              {selectedItem.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total))
            }
            aria-label="Next gallery item"
            className="absolute right-4 top-1/2 -translate-y-1/2 border border-gold/30 p-3 text-gold transition-colors hover:bg-gold/15 sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  )
}
