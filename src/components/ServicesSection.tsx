import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { SERVICES_DATA, ServiceCategory } from '../data/services'
import { EgyptianDivider } from './EgyptianOrnaments'
import { EgyptianFloatingIcons } from './EgyptianFloatingIcons'
import { useReducedMotion } from '../hooks/useReducedMotion'
import colourRitualsImg from '../images/rose-of-nile-colour-rituals-nail-polish-wall-indiranagar.webp'
import beautyLoungeTwinImg from '../images/rose-of-nile-arched-pedicure-chairs-indiranagar-bengaluru.webp'
import pmuSuiteImg from '../images/rose-of-nile-private-lash-pmu-suite-indiranagar.webp'

gsap.registerPlugin(ScrollTrigger)

interface ServicesSectionProps {
  onSelectService: (service: ServiceCategory) => void
}

const SERVICE_IMAGES: Record<ServiceCategory['slug'], { src: string; alt: string }> = {
  'nail-art': {
    src: colourRitualsImg,
    alt: 'Rose of Nile bespoke nails and colour wall at the Indiranagar studio',
  },
  'beauty-rituals': {
    src: beautyLoungeTwinImg,
    alt: 'Rose of Nile Beauty Lounge manicure and luxury pedicure sanctuary in Bengaluru',
  },
  pmu: {
    src: pmuSuiteImg,
    alt: 'Rose of Nile private lash extensions and permanent makeup suite in Indiranagar',
  },
}

const ServiceVisualArt: React.FC<{ slug: ServiceCategory['slug'] }> = ({ slug }) => {
  const media = SERVICE_IMAGES[slug]
  return (
    <div className="relative h-56 w-full overflow-hidden border-b border-brass/25 bg-ivory-soft">
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/35 via-transparent to-transparent"
      />
    </div>
  )
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="rituals"
      className="bg-site-gradient relative overflow-hidden py-24 text-obsidian sm:py-32"
    >
      {/* Warm blush & gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,224,227,0.75)_0%,transparent_70%)] blur-2xl"
      />

      {/* Scattered Egyptian Gold & Turquoise Icons */}
      <EgyptianFloatingIcons
        placements={[
          { icon: 'wingedScarab', className: 'left-6 top-16 h-14 w-20 opacity-20 -rotate-6 hidden sm:block animate-float-slow' },
          { icon: 'falcon', className: 'right-8 top-24 h-16 w-12 opacity-20 rotate-6 hidden sm:block' },
          { icon: 'cartouche', className: 'left-10 bottom-14 h-16 w-9 opacity-20 rotate-3 hidden lg:block' },
          { icon: 'wingedSun', className: 'right-12 bottom-16 h-10 w-24 opacity-20 -rotate-3 hidden lg:block animate-float-slow' },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-brass">
            CURATED SERVICE CATEGORIES
          </p>
          <h2 className="mt-4 font-cormorant text-4xl font-normal tracking-wide text-obsidian sm:text-5xl lg:text-6xl">
            Explore Our Services
          </h2>
          <p className="mt-4 font-cormorant text-xl italic text-brass sm:text-2xl">
            Every detail is a ceremony. Every touch, an art.
          </p>
          <EgyptianDivider className="mx-auto mt-8 max-w-xs" />
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {SERVICES_DATA.map((service, idx) => (
            <article
              key={service.id}
              ref={(el) => {
                if (el) cardsRef.current[idx] = el as HTMLDivElement
              }}
              onClick={() => onSelectService(service)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-t-3xl border border-brass/30 bg-[#F4E0E3]/55 transition-all duration-500 hover:-translate-y-1.5 hover:border-brass hover:shadow-[0_24px_55px_rgba(184,138,73,0.16)]"
            >
              <ServiceVisualArt slug={service.slug} />

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-brass">
                    {service.eyebrow}
                  </span>
                  <h3 className="mt-3 font-cinzel text-2xl tracking-[0.12em] text-obsidian transition-colors group-hover:text-brass">
                    {service.title}
                  </h3>
                  <p className="mt-3 font-jost text-sm font-normal leading-relaxed text-obsidian/80">
                    {service.description}
                  </p>

                  {service.slug === 'beauty-rituals' && (
                    <ul className="mt-5 space-y-1.5 border-t border-brass/15 pt-4 text-xs tracking-wide text-obsidian/80">
                      <li>· Clean &amp; Coffee &amp; Cocoa Butter Rituals</li>
                      <li>· Clay Detox &amp; Royal Egyptian Rituals</li>
                      <li>· Gel Pedicure, Nail Art &amp; Premium Add-Ons</li>
                    </ul>
                  )}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-brass/20 pt-5">
                  <span className="rounded-full border border-brass/40 bg-desert-rose/35 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors group-hover:bg-brass group-hover:text-ivory">
                    {service.ctaLabel}
                  </span>
                  <ArrowRight className="h-4 w-4 text-brass transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
