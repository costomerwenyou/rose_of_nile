import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EgyptianDivider, RoseOfNileEmblem } from './EgyptianOrnaments'
import { useReducedMotion } from '../hooks/useReducedMotion'
import goldenThroneImg from '../images/Golden Throne of Egypt.webp'

gsap.registerPlugin(ScrollTrigger)

export const BrandStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const bgImgRef = useRef<HTMLImageElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      )

      gsap.fromTo(
        bgImgRef.current,
        { scale: 1.08, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-y border-brass/30 bg-obsidian text-ivory"
    >
      {/* Full-screen royal Egyptian sanctuary artwork */}
      <img
        ref={bgImgRef}
        src={goldenThroneImg}
        alt="Ancient Egyptian royal sanctuary featuring a golden throne, carved lotus pillars, and Nile sunset"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      {/* Warm editorial scrims for crisp readability while keeping the full-screen scene vivid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/75 via-obsidian/45 to-obsidian/85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(43,27,18,0.52)_0%,rgba(43,27,18,0.22)_70%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 text-center lg:px-10 lg:py-32">
        <div ref={contentRef}>
          <div className="mx-auto mb-8 flex w-fit items-center justify-center rounded-t-full border border-gold/55 bg-ivory/90 px-8 py-5 shadow-[0_14px_40px_rgba(0,0,0,0.35)] backdrop-blur-sm">
            <RoseOfNileEmblem className="h-20 w-20" glow />
          </div>

          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-desert-rose">
            THE ROSE OF NILE EXPERIENCE
          </p>

          <h2 className="mt-4 font-cormorant text-4xl font-normal tracking-wide text-ivory drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl">
            Beauty, Rooted in <span className="italic text-desert-rose">Ritual</span>
          </h2>

          <EgyptianDivider className="mx-auto my-8 max-w-xs" />

          <p className="mx-auto max-w-2xl font-cormorant text-xl font-normal leading-relaxed text-ivory/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] sm:text-2xl">
            At Rose of Nile, beauty is more than a treatment. It is an experience shaped by
            artistry, thoughtful care, and timeless elegance. Inspired by the richness of ancient
            Egypt and refined through contemporary beauty techniques, every ritual is designed to
            celebrate your individuality.
          </p>

          <div className="mt-14 grid gap-6 text-left sm:grid-cols-3">
            {[
              {
                label: 'ARCHITECTURAL CALM',
                text: 'Sunlit limestone warmth, arched plaster walls, and unhurried one-on-one appointments.',
              },
              {
                label: 'ARTISANAL PRECISION',
                text: 'Curated pigments, sculptural nail structure, and bespoke golden-ratio mapping.',
              },
              {
                label: 'BOTANICAL SANCTUARY',
                text: 'Restorative lotuses, rosewater infusions, and gentle care for skin and nail health.',
              },
            ].map((pillar) => (
              <div
                key={pillar.label}
                className="rounded-2xl border border-gold/35 bg-obsidian/70 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-md"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-desert-rose">
                  {pillar.label}
                </p>
                <p className="mt-3 font-jost text-sm font-light leading-relaxed text-ivory/90">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
