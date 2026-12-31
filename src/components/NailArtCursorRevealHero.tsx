import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import nailPlainImg from '../images/nail-art/rose-of-nile-natural-nail-prep-indiranagar.webp'
import nailArtImg from '../images/nail-art/rose-of-nile-bespoke-nail-art-indiranagar.webp'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface NailArtCursorRevealHeroProps {
  onBookNailArt: () => void
  onSeeGallery?: () => void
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

export const NailArtCursorRevealHero: React.FC<NailArtCursorRevealHeroProps> = ({
  onBookNailArt,
}) => {
  const sectionRef = useRef<HTMLElement>(null)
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
  const [overNails, setOverNails] = useState(false)
  const showFullAfter = revealAll || isMobileView
  const anyVisibleLoaded = showFullAfter ? afterLoaded : baseLoaded

  const targetRef = useRef({ x: 0, y: 0, r: 0, cursorX: 0, cursorY: 0 })
  const currentRef = useRef({ x: 0, y: 0, r: 0, cursorX: 0, cursorY: 0 })
  const sparklesRef = useRef<SparkleParticle[]>([])
  const autoDemoActiveRef = useRef(false)

  // Detect touch device & phone/mobile viewport (< 1024px)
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

  // Reduced motion: show finished art immediately
  useEffect(() => {
    if (reducedMotion) {
      setRevealAll(true)
    }
  }, [reducedMotion, isMobileView])

  // Auto-demo glide on non-mobile touch devices (e.g. tablets >= 1024px) on load
  useEffect(() => {
    if (!isTouchDevice || isMobileView || reducedMotion || !imagesLoaded || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    autoDemoActiveRef.current = true
    const startTime = performance.now()
    const duration = 2200

    let demoRaf = 0
    const step = (now: number) => {
      if (!autoDemoActiveRef.current) return
      const p = Math.min((now - startTime) / duration, 1)
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
      targetRef.current.x = rect.width * (0.38 + ease * 0.42)
      targetRef.current.y = rect.height * (0.58 - Math.sin(ease * Math.PI) * 0.16)
      targetRef.current.r = p < 0.92 ? 110 : 0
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

  // Main 60fps requestAnimationFrame loop for mask lerp, cursor ring lag, and <30 gold sparkles
  useEffect(() => {
    if (reducedMotion || isMobileView) return
    let rafId = 0

    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d') ?? null

    const resizeCanvas = () => {
      if (!canvas || !sectionRef.current) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = sectionRef.current.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const tick = () => {
      const cur = currentRef.current
      const tgt = targetRef.current

      // Lerp mask coordinates (factor ~0.15) & smooth radius
      cur.x += (tgt.x - cur.x) * 0.15
      cur.y += (tgt.y - cur.y) * 0.15
      cur.r += (tgt.r - cur.r) * 0.12

      // Slight lag for custom cursor ring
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

      // Render under 30 gold sparkle particles inside revealed area
      if (ctx && canvas && sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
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
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [reducedMotion, isMobileView])

  const spawnSparkle = (x: number, y: number) => {
    if (reducedMotion || revealAll) return
    if (sparklesRef.current.length >= 26) return
    sparklesRef.current.push({
      x: x + (Math.random() - 0.5) * 28,
      y: y + (Math.random() - 0.5) * 28,
      vx: (Math.random() - 0.5) * 0.7,
      vy: -0.35 - Math.random() * 0.55,
      life: 0,
      maxLife: 26 + Math.random() * 18,
      size: 1 + Math.random() * 1.8,
    })
  }

  const updatePointer = (clientX: number, clientY: number, pointerType: string) => {
    if (!sectionRef.current || reducedMotion || isMobileView) return
    autoDemoActiveRef.current = false
    const rect = sectionRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top
    const nx = x / Math.max(rect.width, 1)
    const ny = y / Math.max(rect.height, 1)

    // Hand/nails focal zone on right/center-right
    const inNailsZone = nx > 0.32 && nx < 0.96 && ny > 0.14 && ny < 0.92
    setOverNails(inNailsZone)

    if (pointerType === 'touch') {
      targetRef.current = { x, y, r: 110, cursorX: x, cursorY: y }
    } else {
      setCursorVisible(true)
      targetRef.current = {
        x,
        y,
        r: inNailsZone ? 200 : 140,
        cursorX: x,
        cursorY: y,
      }
    }

    if (!hasMoved) setHasMoved(true)
    if (Math.random() > 0.45) spawnSparkle(x, y)
  }

  const handlePointerLeave = () => {
    setCursorVisible(false)
    setOverNails(false)
    targetRef.current.r = 0
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={(e) => updatePointer(e.clientX, e.clientY, e.pointerType)}
      onPointerDown={(e) => updatePointer(e.clientX, e.clientY, e.pointerType)}
      onPointerLeave={handlePointerLeave}
      className={`relative flex min-h-screen w-full items-end overflow-hidden bg-[#FBF6EE] pt-24 pb-12 text-[#3A2A25] lg:items-center lg:py-20 ${
        !isTouchDevice && !showFullAfter ? 'cursor-none' : ''
      }`}
    >
      {/* Blurred Warm Placeholder Until Visible Image Loads */}
      {!anyVisibleLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 animate-pulse bg-gradient-to-br from-[#FBF6EE] via-[#F3E6D3] to-[#E6CDBB] blur-md"
        />
      )}

      {/* Layer 1: Base Bare Natural Nails */}
      <img
        ref={baseImgRef}
        src={nailPlainImg}
        alt="Natural nails prepared for nail care at Rose of Nile Indiranagar"
        width={1920}
        height={1072}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        onLoad={() => setBaseLoaded(true)}
        onError={() => setBaseLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
          baseLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Layer 2: Finished Nail Art Revealed by Cursor CSS Mask */}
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
          src={nailArtImg}
          alt="Finished Rose of Nile bespoke nail artistry with gold and botanical details"
          width={1920}
          height={1072}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          onLoad={() => setAfterLoaded(true)}
          onError={() => setAfterLoaded(true)}
          className={`h-full w-full object-cover object-center transition-opacity duration-300 ${
            afterLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Optional Gold Sparkle Canvas (<30 particles) */}
      {!reducedMotion && !showFullAfter && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      )}

      {/* Soft Cream-to-Transparent Readability Gradient Behind Left/Bottom Content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#FBF6EE]/95 via-[#FBF6EE]/60 to-transparent lg:bg-gradient-to-r lg:from-[#FBF6EE]/95 lg:via-[#FBF6EE]/65 lg:to-transparent"
      />

      {/* Content Overlay (Left / Bottom so Hands Stay Uncovered) */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-lg">
          <p className="font-jost text-[11px] font-medium uppercase tracking-[0.28em] text-[#86571D]">
            NAILS · ROSE OF NILE
          </p>

          <h1 className="mt-4 font-cormorant text-[clamp(2.6rem,5vw,4.6rem)] font-light leading-[1.04] tracking-tight text-[#3A2A25]">
            Bespoke nail artistry.
          </h1>

          <p className="mt-5 font-jost text-base font-normal leading-relaxed text-[#3A2A25]/85 sm:text-[17px]">
            Bespoke nail artistry ranging from understated refinement to high-fashion statement sets, tailored to your style, nail condition and lifestyle.
          </p>

          {isTouchDevice && !showFullAfter && (
            <div className="mt-4 inline-flex items-center rounded-full border border-[#86571D]/45 bg-[#FBF6EE]/85 px-4 py-1.5 font-jost text-[11px] uppercase tracking-[0.2em] text-[#86571D] backdrop-blur-sm">
              Touch and drag to reveal
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookNailArt}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#D9B26F] to-[#B8893F] px-7 py-3.5 font-jost text-xs font-semibold uppercase tracking-[0.18em] text-[#2B1B12] shadow-[0_10px_28px_rgba(184,137,63,0.28)] transition-all hover:shadow-[0_14px_34px_rgba(184,137,63,0.4)]"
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
      </div>

      {/* Accessibility Reveal All Toggle Button (Bottom Right) */}
      {!reducedMotion && !isMobileView && (
        <button
          type="button"
          onClick={() => setRevealAll((prev) => !prev)}
          aria-pressed={revealAll}
          className="absolute bottom-6 right-6 z-30 inline-flex items-center gap-2 rounded-full border border-[#B8893F]/60 bg-[#FBF6EE]/90 px-4 py-2 font-jost text-[11px] font-medium uppercase tracking-[0.2em] text-[#3A2A25] shadow-sm backdrop-blur-sm transition-colors hover:border-[#B8893F] hover:bg-[#B8893F] hover:text-[#FBF6EE]"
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

      {/* Custom Thin Gold Ring Cursor (Desktop Only) */}
      {!isTouchDevice && !reducedMotion && !showFullAfter && (
        <div
          ref={cursorRingRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-40 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-[#D9B26F] transition-opacity duration-200 ${
            cursorVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            marginTop: 0,
            marginLeft: 0,
          }}
        >
          <div
            className={`flex h-full w-full items-center justify-center rounded-full transition-transform duration-300 ${
              overNails ? 'scale-115' : 'scale-100'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D9B26F]" />
            <span
              className={`absolute -bottom-5 font-jost text-[9px] font-medium uppercase tracking-[0.26em] text-[#B8893F] transition-opacity duration-300 ${
                hasMoved ? 'opacity-0' : 'opacity-100'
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
