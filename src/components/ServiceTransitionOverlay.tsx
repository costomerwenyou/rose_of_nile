import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ServiceCategory } from '../data/services'
import { RoseOfNileEmblem } from './EgyptianOrnaments'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface ServiceTransitionOverlayProps {
  service: ServiceCategory | null
  onMidpoint: (slug: ServiceCategory['slug']) => void
  onFinish: () => void
}

export const ServiceTransitionOverlay: React.FC<ServiceTransitionOverlayProps> = ({
  service,
  onMidpoint,
  onFinish,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null)
  const strokeRef = useRef<SVGPathElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!service) return
    if (reducedMotion) {
      onMidpoint(service.slug)
      onFinish()
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.fromTo(
        overlayRef.current,
        { opacity: 0, scaleY: 0.96 },
        { opacity: 1, scaleY: 1, duration: 0.42, ease: 'power3.out' }
      )
      if (strokeRef.current) {
        tl.fromTo(
          strokeRef.current,
          { strokeDashoffset: 360 },
          { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' },
          '-=0.25'
        )
      }
      tl.add(() => {
        onMidpoint(service.slug)
      })
      tl.to(overlayRef.current, {
        opacity: 0,
        duration: 0.45,
        delay: 0.12,
        ease: 'power2.inOut',
        onComplete: onFinish,
      })
    }, overlayRef)

    return () => ctx.revert()
  }, [service, reducedMotion, onMidpoint, onFinish])

  if (!service) return null

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian text-ivory"
    >
      <RoseOfNileEmblem className="mb-5 h-16 w-16" glow />
      <p className="text-[11px] uppercase tracking-[0.3em] text-gold">{service.eyebrow}</p>
      <h2 className="mt-2 font-cinzel text-3xl tracking-[0.18em] text-gold-metallic sm:text-4xl">
        {service.title}
      </h2>
      <svg viewBox="0 0 360 20" className="mt-4 h-4 w-64" fill="none">
        <path
          ref={strokeRef}
          d="M8 10C100 3 260 3 352 10"
          stroke="#D5AD68"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="360"
        />
      </svg>
    </div>
  )
}
