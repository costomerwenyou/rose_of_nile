import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, MapPin } from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { EgyptianDivider } from './EgyptianOrnaments'
import { EgyptianFloatingIcons } from './EgyptianFloatingIcons'
import { useReducedMotion } from '../hooks/useReducedMotion'
import heroBgImg from '../images/home image.webp'

gsap.registerPlugin(ScrollTrigger)

interface HeroSanctuaryProps {
  onOpenBooking: () => void
}

const TinyLotus: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-4' }) => (
  <svg viewBox="0 0 24 18" className={className} fill="none" aria-hidden="true">
    <path d="M12 2C10 7 10 11 12 15C14 11 14 7 12 2Z" stroke="#B88A49" strokeWidth="1.2" fill="#D991A0" fillOpacity="0.25" />
    <path d="M12 15C8 13 5 9 4 5C8 7 10 10 12 15Z" stroke="#B88A49" strokeWidth="1.1" />
    <path d="M12 15C16 13 19 9 20 5C16 7 14 10 12 15Z" stroke="#B88A49" strokeWidth="1.1" />
  </svg>
)

export const HeroSanctuary: React.FC<HeroSanctuaryProps> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  const bgImgRef = useRef<HTMLImageElement>(null)
  const h1LinesRef = useRef<HTMLSpanElement[]>([])
  const copyRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)

  const [reducedMotionSafeTilt, setTilt] = useState({ x: 0, y: 0 })
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        h1LinesRef.current,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.14 }
      )
        .fromTo(
          copyRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.45'
        )
        .fromTo(
          buttonsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.45'
        )

      gsap.to(leftColRef.current, {
        y: -44,
        opacity: 0.76,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: nx * 8, y: ny * 8 })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  const scrollToRituals = () => {
    document.getElementById('rituals')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      id="sanctuary-hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="bg-site-gradient relative flex min-h-screen w-full items-end overflow-hidden pt-24 pb-12 text-[#483039] lg:items-center"
    >
      {/* Full-bleed Hero Background Image: full-screen cover framed on sanctuary arch on mobile, full uncropped fit on desktop */}
      <div
        aria-hidden="true"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(${reducedMotionSafeTilt.x}px, ${reducedMotionSafeTilt.y}px, 0)`,
        }}
        className="pointer-events-none absolute inset-0 pt-20 transition-transform duration-300 ease-out"
      >
        <img
          ref={bgImgRef}
          src={heroBgImg}
          alt=""
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-[76%_top] lg:object-contain lg:object-right"
        />
      </div>

      {/* Seamless readability veil (Bottom-to-Top on Mobile, Left-to-Right on Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F9F0E7]/95 via-[#F9F0E7]/70 to-transparent lg:bg-gradient-to-r lg:from-[#F9F0E7]/85 lg:via-[#F9F0E7]/25 lg:to-transparent"
      />

      {/* Subtle Egyptian Gold & Turquoise Icons */}
      <EgyptianFloatingIcons
        placements={[
          { icon: 'ankh', className: 'left-6 top-28 h-10 w-10 opacity-25 rotate-[-8deg] animate-float-slow' },
          { icon: 'lotus', className: 'left-[44%] top-28 hidden h-11 w-11 opacity-25 lg:block animate-float-slow' },
          { icon: 'eyeOfHorus', className: 'left-[41%] bottom-20 hidden h-9 w-12 opacity-20 lg:block' },
        ]}
      />

      {/* Editorial Content Over Left Alabaster Area */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div ref={leftColRef} className="max-w-xl">
          <div className="mb-6 flex items-center gap-2.5">
            <span className="h-px max-w-[36px] flex-1 bg-gradient-to-r from-transparent to-[#B88A49]" />
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B88A49]" />
            <span className="font-jost text-[11px] font-medium uppercase tracking-[0.26em] text-[#B88A49]">
              INDIRANAGAR · BENGALURU
            </span>
            <TinyLotus className="h-3.5 w-4 shrink-0" />
            <span className="h-px max-w-[36px] flex-1 bg-gradient-to-l from-transparent to-[#B88A49]" />
          </div>

          <h1 className="font-cormorant text-[clamp(2.6rem,4.9vw,4.75rem)] font-light leading-[1.04] tracking-tight text-[#483039]">
            <span
              ref={(el) => {
                if (el) h1LinesRef.current[0] = el
              }}
              className="block"
            >
              Where Ancient
            </span>
            <span
              ref={(el) => {
                if (el) h1LinesRef.current[1] = el
              }}
              className="block"
            >
              Elegance Meets
            </span>
            <span
              ref={(el) => {
                if (el) h1LinesRef.current[2] = el
              }}
              className="block bg-gradient-to-r from-[#B88A49] to-[#D991A0] bg-clip-text italic text-transparent"
            >
              Modern Beauty.
            </span>
          </h1>

          <p
            ref={copyRef}
            className="mt-6 max-w-lg font-jost text-base font-normal leading-relaxed text-[#483039]/90 sm:text-[17px]"
          >
            Where care becomes craft. An Egyptian-inspired nail care, beauty rituals, and permanent
            makeup sanctuary in Indiranagar, Bengaluru, built around calm ceremonies, arched plaster
            walls, and luxurious precision.
          </p>

          <div ref={buttonsRef} className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton onClick={onOpenBooking} variant="gold">
              Book Appointment
              <ArrowRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <MagneticButton onClick={scrollToRituals} variant="outline">
              Explore Rituals
              <ArrowRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-3">
        <EgyptianDivider className="mx-auto max-w-6xl opacity-75" />
      </div>
    </section>
  )
}
