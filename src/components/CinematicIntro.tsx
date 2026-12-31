import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { RoseOfNileEmblem } from './EgyptianOrnaments'
import { MagneticButton } from './MagneticButton'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface CinematicIntroProps {
  onComplete: () => void
}

const COLUMN_COUNT = 16
const GLYPHS_PER_COLUMN = 8

/**
 * Shared SVG sprite of Egyptian hieroglyphic motifs so columns reuse
 * lightweight <use> references instead of hundreds of inline path nodes.
 */
const HieroglyphSpriteDefs: React.FC = () => (
  <svg width="0" height="0" className="pointer-events-none absolute opacity-0" aria-hidden="true">
    <defs>
      <g id="ron-glyph-0">
        <ellipse cx="16" cy="11" rx="5.5" ry="7.5" stroke="#86571D" strokeWidth="1.5" fill="none" />
        <path d="M7 22H25M16 18.5V40" stroke="#86571D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </g>
      <g id="ron-glyph-1">
        <path d="M16 5C13 13 13 20 16 27C19 20 19 13 16 5Z" stroke="#86571D" strokeWidth="1.3" fill="none" />
        <path d="M16 27C10 23 6 17 5 10C10 13 13 19 16 27Z" stroke="#86571D" strokeWidth="1.2" fill="none" />
        <path d="M16 27C22 23 26 17 27 10C22 13 19 19 16 27Z" stroke="#86571D" strokeWidth="1.2" fill="none" />
        <path d="M9 30H23" stroke="#86571D" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </g>
      <g id="ron-glyph-2">
        <path d="M4 13C9 7 25 7 32 13C25 19 9 19 4 13Z" stroke="#86571D" strokeWidth="1.3" fill="none" />
        <circle cx="17" cy="13" r="3" stroke="#86571D" strokeWidth="1.3" fill="none" />
        <path d="M15 18L12 25M21 17C23 21 26 23 29 22" stroke="#86571D" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </g>
      <g id="ron-glyph-3">
        <rect x="8" y="4" width="16" height="30" rx="8" stroke="#86571D" strokeWidth="1.3" fill="none" />
        <circle cx="16" cy="13" r="3.5" stroke="#86571D" strokeWidth="1.2" fill="none" />
        <path d="M12 22H20M12 27H20M6 36H26" stroke="#86571D" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </g>
      <g id="ron-glyph-4">
        <circle cx="18" cy="15" r="4.5" stroke="#86571D" strokeWidth="1.3" fill="none" />
        <path d="M12 13C7 10 4 11 2 14C6 16 9 16 12 16M24 13C29 10 32 11 34 14C30 16 27 16 24 16" stroke="#86571D" strokeWidth="1.2" fill="none" />
        <path d="M14 21L18 26L22 21" stroke="#86571D" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </g>
      <g id="ron-glyph-5">
        <path d="M5 10L9 7L13 10L17 7L21 10L25 7L28 10" stroke="#86571D" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        <path d="M5 18L9 15L13 18L17 15L21 18L25 15L28 18" stroke="#86571D" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        <path d="M16 22C13 26 13 30 16 33C19 30 19 26 16 22Z" stroke="#86571D" strokeWidth="1.2" fill="none" />
      </g>
    </defs>
  </svg>
)

const HieroglyphGlyph: React.FC<{ variant: number }> = ({ variant }) => {
  const id = variant % 6
  const viewBox = id === 2 ? '0 0 36 28' : id === 4 ? '0 0 36 30' : id === 0 ? '0 0 32 44' : id === 3 ? '0 0 32 42' : '0 0 32 36'
  return (
    <svg viewBox={viewBox} className="h-7 w-6 opacity-80" fill="none" aria-hidden="true">
      <use href={`#ron-glyph-${id}`} />
    </svg>
  )
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const columnsRef = useRef<HTMLDivElement[]>([])
  const logoWrapRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLParagraphElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollCueRef = useRef<HTMLDivElement>(null)
  const targetProgressRef = useRef(0)
  const currentProgressRef = useRef(0)
  const touchStartYRef = useRef<number | null>(null)
  const revealedRef = useRef(false)

  const reducedMotion = useReducedMotion()
  const [exiting, setExiting] = useState(false)
  const [revealed, setRevealed] = useState(reducedMotion)

  const columns = useMemo(
    () =>
      Array.from({ length: COLUMN_COUNT }, (_, colIdx) => ({
        id: colIdx,
        glyphOffset: (colIdx * 3) % 6,
      })),
    []
  )

  const applyCurtainProgress = useCallback((p: number) => {
    const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
    const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2
    const easeOutSine = (t: number) => Math.sin((t * Math.PI) / 2)

    if (scrollCueRef.current) {
      const cueP = clamp01(p / 0.14)
      scrollCueRef.current.style.opacity = String(1 - easeOutSine(cueP))
      scrollCueRef.current.style.transform = `translate3d(-50%, ${cueP * 10}px, 0)`
    }

    const half = (COLUMN_COUNT - 1) / 2
    columnsRef.current.forEach((col, idx) => {
      if (!col) return
      const centerDist = Math.abs(idx - half) / half
      const start = centerDist * 0.28
      const colP = easeInOutSine(clamp01((p - start) / 0.72))
      const dir = idx % 2 === 0 ? -104 : 104
      col.style.transform = `translate3d(0, ${dir * colP}%, 0)`
    })

    if (logoWrapRef.current) {
      const lp = easeOutSine(clamp01((p - 0.22) / 0.5))
      logoWrapRef.current.style.opacity = String(lp)
      logoWrapRef.current.style.transform = `scale(${0.94 + 0.06 * lp})`
    }
    if (titleRef.current) {
      const tp = easeOutSine(clamp01((p - 0.44) / 0.38))
      titleRef.current.style.opacity = String(tp)
      titleRef.current.style.transform = `translate3d(0, ${(1 - tp) * 14}px, 0)`
    }
    if (taglineRef.current) {
      const gp = easeOutSine(clamp01((p - 0.54) / 0.34))
      taglineRef.current.style.opacity = String(gp)
      taglineRef.current.style.transform = `translate3d(0, ${(1 - gp) * 10}px, 0)`
    }
    if (ctaRef.current) {
      const bp = easeOutSine(clamp01((p - 0.7) / 0.3))
      ctaRef.current.style.opacity = String(bp)
      ctaRef.current.style.transform = `translate3d(0, ${(1 - bp) * 12}px, 0)`
    }
  }, [])

  // Keep page scrolling locked while intro is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  // Initialize starting element states without GSAP
  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true)
      return
    }
    applyCurtainProgress(currentProgressRef.current)
  }, [reducedMotion, applyCurtainProgress])

  // Drive the hieroglyphic curtain only while actively easing toward target progress
  useEffect(() => {
    if (reducedMotion) return

    let rafId = 0
    let lastTime = 0

    const tick = (now: number) => {
      if (!lastTime) lastTime = now
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const target = targetProgressRef.current
      const current = currentProgressRef.current
      const diff = target - current

      if (Math.abs(diff) > 0.0005) {
        const smooth = 1 - Math.exp(-7.5 * dt)
        const next = current + diff * smooth
        currentProgressRef.current = next
        applyCurtainProgress(next)

        const isOpen = next >= 0.78
        if (isOpen !== revealedRef.current) {
          revealedRef.current = isOpen
          setRevealed(isOpen)
        }
        rafId = requestAnimationFrame(tick)
      } else {
        currentProgressRef.current = target
        applyCurtainProgress(target)

        const isOpen = target >= 0.78
        if (isOpen !== revealedRef.current) {
          revealedRef.current = isOpen
          setRevealed(isOpen)
        }
        rafId = 0
        lastTime = 0
      }
    }

    const addDelta = (rawDelta: number) => {
      targetProgressRef.current = Math.min(
        Math.max(targetProgressRef.current + rawDelta / 850, 0),
        1
      )
      if (!rafId) {
        lastTime = 0
        rafId = requestAnimationFrame(tick)
      }
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const multiplier = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1
      addDelta(e.deltaY * multiplier)
    }

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null
    }

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return
      e.preventDefault()
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current
      const deltaY = (touchStartYRef.current - currentY) * 2.1
      touchStartYRef.current = currentY
      addDelta(deltaY)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [reducedMotion, applyCurtainProgress])

  const handleEnter = useCallback(() => {
    if (exiting) return
    setExiting(true)
    if (reducedMotion) {
      onComplete()
      return
    }
    window.setTimeout(onComplete, 650)
  }, [exiting, reducedMotion, onComplete])

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-label="Rose of Nile Sanctuary Introduction"
      className={`fixed inset-0 z-50 flex h-screen w-full touch-none items-center justify-center overflow-hidden bg-gradient-to-b from-[#FBF2EB] via-[#F7E5D9] to-[#EED4C0] text-[#2B1B12] transition-opacity duration-700 ease-in-out ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <HieroglyphSpriteDefs />
      {/* Warm sunlit sandstone backdrop behind the curtain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,218,218,0.65)_0%,rgba(247,229,217,0.92)_55%,rgba(232,201,179,0.98)_100%)]"
      />

      {/* Centered Sanctuary Reveal Behind Columns */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div ref={logoWrapRef} className="relative mb-6 p-2">
          <RoseOfNileEmblem className="h-28 w-28 sm:h-36 sm:w-36" />
        </div>

        <p
          ref={titleRef}
          className="font-cinzel text-3xl font-medium tracking-[0.24em] text-[#2B1B12] sm:text-5xl"
        >
          ROSE OF NILE
        </p>

        <p
          ref={taglineRef}
          className="mt-3 font-jost text-xs font-medium uppercase tracking-[0.28em] text-[#7C4A1C] sm:text-sm"
        >
          NAILS · BEAUTY · RITUALS
        </p>

        <div
          ref={ctaRef}
          className={`mt-10 ${revealed ? 'pointer-events-auto' : 'pointer-events-none'}`}
        >
          <MagneticButton onClick={handleEnter} variant="gold">
            Enter the Sanctuary
            <ArrowRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </div>

      {/* Vertical Egyptian Hieroglyphic Curtain Columns (scroll-controlled) */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex h-full w-full overflow-hidden"
        >
          {columns.map((col, idx) => (
            <div
              key={col.id}
              ref={(el) => {
                if (el) columnsRef.current[idx] = el
              }}
              className={`relative flex h-full flex-1 flex-col items-center justify-around overflow-hidden border-r border-[#9C6029]/30 bg-gradient-to-b from-[#F7E5D9] via-[#EFE0D0] to-[#E6CDBB] py-4 shadow-[inset_0_0_12px_rgba(156,96,41,0.12)] will-change-transform ${
                idx >= 10 ? 'hidden sm:flex' : 'flex'
              }`}
            >
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#9C6029]/10" />

              {Array.from({ length: GLYPHS_PER_COLUMN }).map((_, glyphIdx) => (
                <div key={glyphIdx} className="relative z-10 flex items-center justify-center">
                  <HieroglyphGlyph variant={col.glyphOffset + glyphIdx} />
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Scroll Cue on top of the closed hieroglyphic curtain */}
      {!reducedMotion && (
        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1.5 rounded-full border border-[#86571D]/45 bg-[#F7E5D9]/95 px-5 py-2 text-[#7C4A1C]"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.28em]">
            Scroll to Open
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </div>
      )}

      {/* Small Skip Intro button in top-right corner */}
      <button
        type="button"
        onClick={handleEnter}
        className="absolute right-6 top-6 z-30 rounded-full border border-[#86571D]/45 bg-[#F7E5D9]/95 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#2B1B12] transition-colors hover:border-[#86571D] hover:bg-[#86571D] hover:text-[#FFF8F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#86571D]"
      >
        Skip Intro
      </button>
    </div>
  )
}
