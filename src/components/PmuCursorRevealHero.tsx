import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import pmuBeforeImg from '../images/PMU/rose-of-nile-natural-brow-lip-consultation-bengaluru.webp'
import pmuAfterImg from '../images/PMU/rose-of-nile-permanent-makeup-definition-study-bengaluru.webp'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface PmuCursorRevealHeroProps {
  onBookPmu: () => void
  onViewServices?: () => void
}

interface SparkleParticle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
}

export const PmuCursorRevealHero: React.FC<PmuCursorRevealHeroProps> = ({
  onBookPmu,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const revealLayerRef = useRef<HTMLDivElement>(null)
  const baseImgRef = useRef<HTMLImageElement>(null)
  const afterImgRef = useRef<HTMLImageElement>(null)
  const cursorRingRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const reducedMotion = useReducedMotion()
  const [baseLoaded, setBaseLoaded] = useState(false)
  const [afterLoaded, setAfterLoaded] = useState(false)
  const imagesLoaded = baseLoaded && afterLoaded
  const [revealAll, setRevealAll] = useState(reducedMotion)
  const [hasMoved, setHasMoved] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const [isMobileView, setIsMobileView] = useState(false)
  const [cursorVisible, setCursorVisible] = useState(false)
  const [inHotspot, setInHotspot] = useState(false)
  const showFullAfter = revealAll || isMobileView
  const anyVisibleLoaded = showFullAfter ? afterLoaded : baseLoaded

  const targetRef = useRef({ x: 0, y: 0, r: 0, cursorX: 0, cursorY: 0 })
  const currentRef = useRef({ x: 0, y: 0, r: 0, cursorX: 0, cursorY: 0 })
  const sparklesRef = useRef<SparkleParticle[]>([])
  const autoDemoActiveRef = useRef(false)

  useEffect(() => {
    const touch =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0)
    setIsTouchDevice(touch)

    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(max-width: 1023px)')
    const sync = () => setIsMobileView(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Immediately mark cached/preloaded images as ready on mount
  useEffect(() => {
    if (baseImgRef.current?.complete && baseImgRef.current.naturalWidth > 0) {
      setBaseLoaded(true)
    }
    if (afterImgRef.current?.complete && afterImgRef.current.naturalWidth > 0) {
      setAfterLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      setRevealAll(true)
    }
  }, [reducedMotion, isMobileView])

  // Auto-demo glide across brows, eyes, and lips on non-mobile touch devices (>= 1024px)
  useEffect(() => {
    if (!isTouchDevice || isMobileView || reducedMotion || !imagesLoaded || !wrapperRef.current) return
    const rect = wrapperRef.current.getBoundingClientRect()
    autoDemoActiveRef.current = true
    const start = performance.now()
    const duration = 2400

    let demoRaf = 0
    const step = (now: number) => {
      if (!autoDemoActiveRef.current) return
      const p = Math.min((now - start) / duration, 1)
      // Glide from brows (60%, 14%) -> eyes (59%, 20%) -> lips (61%, 29%)
      const xPct = 0.6 + Math.sin(p * Math.PI * 2) * 0.015
      const yPct = 0.14 + p * 0.16
      targetRef.current.x = rect.width * xPct
      targetRef.current.y = rect.height * yPct
      targetRef.current.r = p < 0.92 ? 90 : 0
      if (p < 1) {
        demoRaf = requestAnimationFrame(step)
      } else {
        autoDemoActiveRef.current = false
      }
    }
    demoRaf = requestAnimationFrame(step)

    return () => {
      autoDemoActiveRef.current = false
      cancelAnimationFrame(demoRaf)
    }
  }, [isTouchDevice, reducedMotion, imagesLoaded])

  // 60fps requestAnimationFrame loop for mask lerp, cursor ring lag, and <25 gold sparkles
  useEffect(() => {
    if (reducedMotion || isMobileView) return
    let rafId = 0

    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d') ?? null

    const resize = () => {
      if (!canvas || !wrapperRef.current) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = wrapperRef.current.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const tick = () => {
      const cur = currentRef.current
      const tgt = targetRef.current

      cur.x += (tgt.x - cur.x) * 0.15
      cur.y += (tgt.y - cur.y) * 0.15
      cur.r += (tgt.r - cur.r) * 0.12

      cur.cursorX += (tgt.cursorX - cur.cursorX) * 0.22
      cur.cursorY += (tgt.cursorY - cur.cursorY) * 0.22

      if (revealLayerRef.current) {
        revealLayerRef.current.style.setProperty('--x', `${cur.x.toFixed(1)}px`)
        revealLayerRef.current.style.setProperty('--y', `${cur.y.toFixed(1)}px`)
        revealLayerRef.current.style.setProperty('--r', `${Math.max(cur.r, 0).toFixed(1)}px`)
      }

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${(cur.cursorX - 28).toFixed(1)}px, ${(cur.cursorY - 28).toFixed(1)}px, 0)`
      }

      if (ctx && canvas && wrapperRef.current) {
        const rect = wrapperRef.current.getBoundingClientRect()
        ctx.clearRect(0, 0, rect.width, rect.height)
        const list = sparklesRef.current

        for (let i = list.length - 1; i >= 0; i -= 1) {
          const p = list[i]
          p.x += p.vx
          p.y += p.vy
          p.life += 1
          if (p.life >= p.maxLife) {
            list.splice(i, 1)
            continue
          }
          const alpha = (1 - p.life / p.maxLife) * 0.85
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(217, 178, 111, ${alpha.toFixed(2)})`
          ctx.fill()
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [reducedMotion, isMobileView])

  const spawnSparkle = (x: number, y: number) => {
    if (reducedMotion || revealAll) return
    if (sparklesRef.current.length >= 22) return
    sparklesRef.current.push({
      x: x + (Math.random() - 0.5) * 24,
      y: y + (Math.random() - 0.5) * 24,
      vx: (Math.random() - 0.5) * 0.65,
      vy: -0.35 - Math.random() * 0.5,
      life: 0,
      maxLife: 24 + Math.random() * 18,
      size: 1 + Math.random() * 1.6,
    })
  }

  const updatePointer = (
    clientX: number,
    clientY: number,
    pointerType: string,
    hotspotActive: boolean
  ) => {
    if (!wrapperRef.current || reducedMotion || isMobileView) return
    autoDemoActiveRef.current = false
    const rect = wrapperRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top

    if (pointerType === 'touch') {
      targetRef.current = { x, y, r: 90, cursorX: clientX, cursorY: clientY }
    } else {
      setCursorVisible(true)
      const r = hotspotActive ? 170 : 60
      targetRef.current = { x, y, r, cursorX: clientX, cursorY: clientY }
    }

    if (!hasMoved) setHasMoved(true)
    if (Math.random() > 0.48) spawnSparkle(x, y)
  }

  const handleLeave = () => {
    setCursorVisible(false)
    setInHotspot(false)
    targetRef.current.r = 0
  }

  return (
    <section className="relative w-full bg-[#FBF6EE] pt-20 text-[#3A2A25]">
      {/* Shared Full-Screen Wrapper for Identical Stacked Before & After Images */}
      <div
        ref={wrapperRef}
        onPointerMove={(e) => updatePointer(e.clientX, e.clientY, e.pointerType, inHotspot)}
        onPointerDown={(e) => updatePointer(e.clientX, e.clientY, e.pointerType, inHotspot)}
        onPointerLeave={handleLeave}
        className={`relative flex min-h-[calc(100vh-5rem)] w-full items-end overflow-hidden bg-[#F3E6D3] pt-12 pb-12 lg:items-center lg:py-0 ${!isTouchDevice && !showFullAfter ? 'cursor-none' : ''
          }`}
      >
        {/* Blurred Placeholder Until Visible Image Loads */}
        {!anyVisibleLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 animate-pulse bg-gradient-to-br from-[#FBF6EE] via-[#F3E6D3] to-[#E6CDBB] blur-md"
          />
        )}

        {/* Layer 1: Base "Before" Image */}
        <img
          ref={baseImgRef}
          src={pmuBeforeImg}
          alt="Rose of Nile lash artistry and permanent makeup consultation study in Indiranagar"
          width={1600}
          height={893}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          onLoad={() => setBaseLoaded(true)}
          onError={() => setBaseLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover object-[65%_top] transition-opacity duration-300 ${baseLoaded ? 'opacity-100' : 'opacity-0'
            }`}
        />

        {/* Layer 2: Reveal "After" Image with CSS Mask */}
        <div
          ref={revealLayerRef}
          aria-hidden="true"
          style={
            showFullAfter
              ? undefined
              : ({
                '--x': '0px',
                '--y': '0px',
                '--r': '0px',
                willChange: 'mask-position',
                maskImage:
                  'radial-gradient(circle var(--r) at var(--x) var(--y), #000 0%, #000 55%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(circle var(--r) at var(--x) var(--y), #000 0%, #000 55%, transparent 100%)',
              } as React.CSSProperties)
          }
          className="pointer-events-none absolute inset-0"
        >
          <img
            ref={afterImgRef}
            src={pmuAfterImg}
            alt=""
            width={1600}
            height={893}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onLoad={() => setAfterLoaded(true)}
            onError={() => setAfterLoaded(true)}
            className={`absolute inset-0 h-full w-full object-cover object-[65%_top] transition-opacity duration-300 ${afterLoaded ? 'opacity-100' : 'opacity-0'
              }`}
          />
        </div>

        {/* Optional Gold Sparkle Canvas (<25 particles) */}
        {!reducedMotion && !showFullAfter && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          />
        )}

        {/* Invisible Face Hotspot (left 52%, top 0%, width 20%, height 42%) */}
        <div
          aria-hidden="true"
          onPointerEnter={() => setInHotspot(true)}
          onPointerLeave={() => setInHotspot(false)}
          onPointerMove={(e) => {
            e.stopPropagation()
            setInHotspot(true)
            updatePointer(e.clientX, e.clientY, e.pointerType, true)
          }}
          style={{ left: '52%', top: '0%', width: '20%', height: '42%' }}
          className="absolute z-20"
        />

        {/* Soft Cream-to-Transparent Readability Gradient (Bottom-to-Top on Mobile, Left-to-Right on Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#FBF6EE]/95 via-[#FBF6EE]/60 to-transparent lg:w-[54%] lg:bg-gradient-to-r lg:from-[#FBF6EE]/95 lg:via-[#FBF6EE]/70 lg:to-transparent"
        />
        <div className="relative z-20 max-w-lg px-6 lg:max-w-2xl lg:px-12 xl:px-20">
          <p className="font-jost text-[11px] font-medium uppercase tracking-[0.28em] text-[#86571D]">
            LASHES &amp; PMU · ROSE OF NILE
          </p>
          <h1 className="mt-4 font-cormorant text-[clamp(2.6rem,5vw,4.1rem)] font-light leading-[1.04] tracking-tight text-[#3A2A25]">
            Balanced, natural looking definition.
          </h1>
          <p className="mt-5 font-jost text-base font-normal leading-relaxed text-[#3A2A25]/85 sm:text-[17px]">
            Refined lash enhancements designed around eye shape and comfort, alongside precision-led permanent makeup with consultation-led planning and clear aftercare.
          </p>
          {isTouchDevice && !showFullAfter && (
            <div className="mt-4 inline-flex items-center rounded-full border border-[#86571D]/45 bg-[#FBF6EE]/85 px-4 py-1.5 font-jost text-[11px] uppercase tracking-[0.2em] text-[#86571D] backdrop-blur-sm">
              Touch and drag to reveal
            </div>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBookPmu}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#D9B26F] to-[#B8893F] px-6 py-3 font-jost text-xs font-semibold uppercase tracking-[0.18em] text-[#2B1B12] shadow-[0_8px_24px_rgba(184,137,63,0.28)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative z-10 flex items-center gap-2">
                Book Your Ritual <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Accessibility Reveal All Toggle Button (Bottom Right) */}
        {!reducedMotion && !isMobileView && (
          <button
            type="button"
            onClick={() => {
              setRevealAll(!revealAll)
            }}
            aria-pressed={revealAll}
            className="absolute bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full border border-[#B8893F]/60 bg-[#FBF6EE]/90 px-4 py-1.5 font-jost text-[10px] font-medium uppercase tracking-[0.2em] text-[#3A2A25] shadow-sm backdrop-blur-sm transition-colors hover:border-[#B8893F] hover:bg-[#B8893F] hover:text-[#FBF6EE]"
          >
            {revealAll ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Hide Reveal
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Reveal all
              </>
            )}
          </button>
        )}
      </div>

      {/* Custom Thin Gold Ring Cursor (Desktop Only) */}
      {!isTouchDevice && !reducedMotion && !showFullAfter && (
        <div
          ref={cursorRingRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-50 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-[#D9B26F] transition-opacity duration-200 ${cursorVisible ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <div
            className={`flex h-full w-full items-center justify-center rounded-full transition-transform duration-300 ${inHotspot ? 'scale-115' : 'scale-100'
              }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D9B26F]" />
            <span
              className={`absolute -bottom-5 font-jost text-[9px] font-medium uppercase tracking-[0.26em] text-[#B8893F] transition-opacity duration-300 ${hasMoved ? 'opacity-0' : 'opacity-100'
                }`}
            >
              Reveal
            </span>
          </div>
        </div>
      )}
    </section>
  )
}
