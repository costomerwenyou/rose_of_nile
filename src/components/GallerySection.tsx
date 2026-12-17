import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/gallery'
import { EgyptianDivider, RoseOfNileEmblem } from './EgyptianOrnaments'
import { EgyptianFloatingIcons } from './EgyptianFloatingIcons'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Nail Art',
  'PMU',
  'Studio',
]

const PALETTE_STYLES: Record<GalleryItem['palette'], string> = {
  'obsidian-gold': 'from-[#17110D] via-[#261B14] to-[#120D09] text-ivory',
  'ivory-brass': 'from-[#F7EFE4] via-[#EFE3D2] to-[#E4D1B8] text-obsidian',
  'burgundy-rose': 'from-[#54252E] via-[#3A171E] to-[#1A0D10] text-ivory',
  'sandstone-lotus': 'from-[#C5A078] via-[#A9825A] to-[#6E5134] text-ivory',
  'sage-marble': 'from-[#7B8870] via-[#5E6A54] to-[#2F372A] text-ivory',
}

function getBentoSpanClass(idx: number, total: number): string {
  const rem = total % 6
  const tailStart = total - rem

  if (idx >= tailStart) {
    const offset = idx - tailStart
    if (rem === 1) return 'sm:col-span-2 lg:col-span-4 lg:row-span-1'
    if (rem === 2) return 'sm:col-span-1 lg:col-span-2 lg:row-span-1'
    if (rem === 3) {
      return offset === 0
        ? 'sm:col-span-2 lg:col-span-2 lg:row-span-1'
        : 'sm:col-span-1 lg:col-span-1 lg:row-span-1'
    }
    if (rem === 4) return 'sm:col-span-1 lg:col-span-1 lg:row-span-1'
    if (rem === 5) {
      return offset === 0
        ? 'sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2'
        : 'sm:col-span-1 lg:col-span-1 lg:row-span-1'
    }
  }

  switch (idx % 6) {
    case 0:
      return 'sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2'
    case 1:
      return 'sm:col-span-1 sm:row-span-1 lg:col-span-1 lg:row-span-1'
    case 2:
      return 'sm:col-span-1 sm:row-span-2 lg:col-span-1 lg:row-span-2'
    case 3:
      return 'sm:col-span-1 sm:row-span-1 lg:col-span-1 lg:row-span-1'
    default:
      return 'sm:col-span-1 sm:row-span-1 lg:col-span-2 lg:row-span-1'
  }
}

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory)

  useEffect(() => {
    if (reducedMotion || !gridRef.current) return
    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll('figure')
      if (!items?.length) return
      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )
    }, gridRef)
    return () => ctx.revert()
  }, [activeCategory, reducedMotion])

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight')
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        )
      if (e.key === 'ArrowLeft')
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        )
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, filteredItems.length])

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] : null

  return (
    <section id="gallery" className="bg-site-gradient relative overflow-hidden py-24 text-obsidian sm:py-32">
      <EgyptianFloatingIcons
        placements={[
          { icon: 'eyeOfHorus', className: 'left-8 top-14 h-10 w-14 opacity-20 -rotate-6 hidden md:block' },
          { icon: 'lotus', className: 'right-10 top-20 h-14 w-14 opacity-20 rotate-6 hidden md:block animate-float-slow' },
          { icon: 'anubis', className: 'right-8 bottom-12 h-16 w-14 opacity-15 hidden lg:block' },
        ]}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] uppercase tracking-[0.32em] text-brass">
            EDITORIAL PORTFOLIO
          </p>
          <h2 className="mt-4 font-cormorant text-4xl font-normal tracking-wide text-obsidian sm:text-5xl">
            View Our Artistry
          </h2>
          <p className="mt-4 font-jost text-sm font-light text-obsidian/75 sm:text-base">
            Curated nail artistry, restorative foot rituals, private lash and permanent makeup
            suites, and studio spaces in Indiranagar.
          </p>
          <EgyptianDivider className="mx-auto mt-7 max-w-xs" />
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Gallery Categories"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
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
                  setSelectedIndex(null)
                }}
                className={`border px-4 py-2 text-[11px] uppercase tracking-[0.22em] transition-all ${
                  active
                    ? 'border-brass bg-obsidian text-gold'
                    : 'border-brass/30 bg-transparent text-obsidian/75 hover:border-brass hover:text-obsidian'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Luxury Bento Grid Layout */}
        <div
          ref={gridRef}
          className="mt-12 grid auto-rows-[240px] grid-flow-dense grid-cols-1 gap-4 sm:auto-rows-[220px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          {filteredItems.map((item, idx) => (
            <figure
              key={item.id}
              onClick={() => setSelectedIndex(idx)}
              className={`group relative cursor-pointer overflow-hidden border border-brass/25 bg-obsidian/5 transition-all duration-500 hover:border-gold hover:shadow-[0_20px_45px_rgba(23,17,13,0.16)] ${getBentoSpanClass(
                idx,
                filteredItems.length
              )}`}
            >
              <div className="relative h-full w-full overflow-hidden">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-8 text-center transition-transform duration-700 group-hover:scale-105 ${PALETTE_STYLES[item.palette]}`}
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center border border-gold/35 p-5">
                      <RoseOfNileEmblem className="mb-4 h-12 w-12 opacity-85" />
                      <span className="text-[10px] uppercase tracking-[0.28em] opacity-75">
                        {item.category} · Studio Plate
                      </span>
                      <p className="mt-2 font-cormorant text-2xl">{item.title}</p>
                    </div>
                  </div>
                )}

                {/* Hover gold frame & caption */}
                <div className="pointer-events-none absolute inset-2 border border-gold/0 transition-all duration-500 group-hover:border-gold/75" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-obsidian/90 via-obsidian/65 to-transparent p-5 text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                        {item.category}
                      </p>
                      <figcaption className="mt-1 font-cormorant text-lg">
                        {item.title}
                      </figcaption>
                    </div>
                    <Expand className="h-4 w-4 shrink-0 text-gold" />
                  </div>
                </div>
              </div>
            </figure>
          ))}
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
            onClick={() => setSelectedIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-6 top-6 border border-gold/40 p-2.5 text-gold transition-colors hover:bg-gold hover:text-obsidian"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setSelectedIndex((prev) =>
                prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
              )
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
                  [TO CONFIRM — Studio Photography]
                </p>
              </div>
            )}

            <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-gold">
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
              setSelectedIndex((prev) =>
                prev === null ? null : (prev + 1) % filteredItems.length
              )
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
