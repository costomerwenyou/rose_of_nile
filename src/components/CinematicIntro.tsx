import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { RoseOfNileEmblem } from './EgyptianOrnaments'
import { MagneticButton } from './MagneticButton'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface CinematicIntroProps {
  onComplete: () => void
}

const COLUMN_COUNT = 24

/**
 * Crisp vector Egyptian hieroglyphic motifs so every column renders
 * sharply in antique gold regardless of OS font support.
 */
const HieroglyphGlyph: React.FC<{ variant: number }> = ({ variant }) => {
  switch (variant % 6) {
    case 0:
      return (
        <svg viewBox="0 0 32 44" className="h-8 w-6 opacity-80" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="11" rx="5.5" ry="7.5" stroke="#9C6029" strokeWidth="1.5" />
          <path d="M7 22H25M16 18.5V40" stroke="#9C6029" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 1:
      return (
        <svg viewBox="0 0 32 36" className="h-7 w-6 opacity-75" fill="none" aria-hidden="true">
          <path d="M16 5C13 13 13 20 16 27C19 20 19 13 16 5Z" stroke="#9C6029" strokeWidth="1.3" />
          <path d="M16 27C10 23 6 17 5 10C10 13 13 19 16 27Z" stroke="#9C6029" strokeWidth="1.2" />
          <path d="M16 27C22 23 26 17 27 10C22 13 19 19 16 27Z" stroke="#9C6029" strokeWidth="1.2" />
          <path d="M9 30H23" stroke="#9C6029" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    case 2:
      return (
        <svg viewBox="0 0 36 28" className="h-6 w-7 opacity-75" fill="none" aria-hidden="true">
          <path d="M4 13C9 7 25 7 32 13C25 19 9 19 4 13Z" stroke="#9C6029" strokeWidth="1.3" />
          <circle cx="17" cy="13" r="3" stroke="#9C6029" strokeWidth="1.3" />
          <path d="M15 18L12 25M21 17C23 21 26 23 29 22" stroke="#9C6029" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    case 3:
      return (
        <svg viewBox="0 0 32 42" className="h-8 w-6 opacity-75" fill="none" aria-hidden="true">
          <rect x="8" y="4" width="16" height="30" rx="8" stroke="#9C6029" strokeWidth="1.3" />
          <circle cx="16" cy="13" r="3.5" stroke="#9C6029" strokeWidth="1.2" />
          <path d="M12 22H20M12 27H20M6 36H26" stroke="#9C6029" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    case 4:
      return (
        <svg viewBox="0 0 36 30" className="h-6 w-7 opacity-75" fill="none" aria-hidden="true">
          <circle cx="18" cy="15" r="4.5" stroke="#9C6029" strokeWidth="1.3" />
          <path d="M12 13C7 10 4 11 2 14C6 16 9 16 12 16M24 13C29 10 32 11 34 14C30 16 27 16 24 16" stroke="#9C6029" strokeWidth="1.2" />
          <path d="M14 21L18 26L22 21" stroke="#9C6029" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 32 36" className="h-7 w-6 opacity-75" fill="none" aria-hidden="true">
          <path d="M5 10L9 7L13 10L17 7L21 10L25 7L28 10" stroke="#9C6029" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M5 18L9 15L13 18L17 15L21 18L25 15L28 18" stroke="#9C6029" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M16 22C13 26 13 30 16 33C19 30 19 26 16 22Z" stroke="#9C6029" strokeWidth="1.2" />
        </svg>
      )
  }
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const columnsRef = useRef<HTMLDivElement[]>([])
  const logoWrapRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollCueRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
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

  // Keep page scrolling locked while intro is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  // Build paused GSAP timeline for the hieroglyphic curtain columns + center reveal
  useEffect(() => {
    if (reducedMotion || !containerRef.current) {
      setRevealed(true)
      return
    }

    const ctx = gsap.context(() => {
      const oddCols = columnsRef.current.filter((_, idx) => idx % 2 === 0)
      const evenCols = columnsRef.current.filter((_, idx) => idx % 2 === 1)

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'sine.inOut' },
      })

      tl.to(scrollCueRef.current, { opacity: 0, y: 10, duration: 0.25, ease: 'sine.out', force3D: true }, 0)
        .to(
          oddCols,
          {
            yPercent: -104,
            duration: 1.4,
            stagger: { amount: 0.55, from: 'center' },
            force3D: true,
          },
          0
        )
        .to(
          evenCols,
          {
            yPercent: 104,
            duration: 1.4,
            stagger: { amount: 0.55, from: 'center' },
            force3D: true,
          },
          0
        )
        .fromTo(
          logoWrapRef.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 1.0, ease: 'sine.out', force3D: true },
          0.42
        )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'sine.out', force3D: true },
          0.85
        )
        .fromTo(
          taglineRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'sine.out', force3D: true },
          1.05
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'sine.out', force3D: true },
          1.35
        )

      tl.progress(currentProgressRef.current)
      timelineRef.current = tl
    }, containerRef)

    return () => {
      timelineRef.current = null
      ctx.revert()
    }
  }, [reducedMotion])

  // Drive the hieroglyphic curtain smoothly with frame-rate-independent inertial scrolling
  useEffect(() => {
    if (reducedMotion) return

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const target = targetProgressRef.current
      const current = currentProgressRef.current
      const diff = target - current

      if (Math.abs(diff) > 0.0002) {
        const smooth = 1 - Math.exp(-7.5 * dt)
        const next = current + diff * smooth
        currentProgressRef.current = next
        timelineRef.current?.progress(next)

        const isOpen = next >= 0.78
        if (isOpen !== revealedRef.current) {
          revealedRef.current = isOpen
          setRevealed(isOpen)
        }
      } else if (current !== target) {
        currentProgressRef.current = target
        timelineRef.current?.progress(target)

        const isOpen = target >= 0.78
        if (isOpen !== revealedRef.current) {
          revealedRef.current = isOpen
          setRevealed(isOpen)
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    const addDelta = (rawDelta: number) => {
      targetProgressRef.current = Math.min(
        Math.max(targetProgressRef.current + rawDelta / 850, 0),
        1
      )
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
  }, [reducedMotion])

  const handleEnter = useCallback(() => {
    if (exiting) return
    setExiting(true)
    if (reducedMotion) {
      onComplete()
      return
    }
    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 0.75,
      ease: 'power2.inOut',
      onComplete,
    })
  }, [exiting, reducedMotion, onComplete])

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-label="Rose of Nile Sanctuary Introduction"
      className="fixed inset-0 z-50 flex h-screen w-full touch-none items-center justify-center overflow-hidden bg-gradient-to-b from-[#FBF2EB] via-[#F7E5D9] to-[#EED4C0] text-[#2B1B12]"
    >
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

        <h1
          ref={titleRef}
          className="font-cinzel text-3xl font-medium tracking-[0.24em] text-[#2B1B12] sm:text-5xl"
        >
          ROSE OF NILE
        </h1>

        <p
          ref={taglineRef}
          className="mt-3 font-jost text-xs font-medium uppercase tracking-[0.28em] text-[#9C6029] sm:text-sm"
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

      {/* 24 Vertical Egyptian Hieroglyphic Curtain Columns (scroll-controlled) */}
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
                idx >= 14 ? 'hidden sm:flex' : 'flex'
              }`}
            >
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#9C6029]/10" />

              {Array.from({ length: 11 }).map((_, glyphIdx) => (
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
          className="pointer-events-none absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1.5 rounded-full border border-[#9C6029]/40 bg-[#F7E5D9]/90 px-5 py-2 text-[#9C6029] backdrop-blur-sm"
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
        className="absolute right-6 top-6 z-30 rounded-full border border-[#9C6029]/45 bg-[#F7E5D9]/90 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#2B1B12] backdrop-blur-sm transition-colors hover:border-[#9C6029] hover:bg-[#9C6029] hover:text-[#F7E5D9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9C6029]"
      >
        Skip Intro
      </button>
    </div>
  )
}
