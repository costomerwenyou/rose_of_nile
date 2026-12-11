import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Clock, Expand, Sparkles, Tag, X } from 'lucide-react'
import { getServiceBySlug, SERVICES_DATA, ServiceCategory } from '../data/services'
import { EgyptianDivider, RoseOfNileEmblem } from '../components/EgyptianOrnaments'
import { MagneticButton } from '../components/MagneticButton'
import { NailArtCursorRevealHero } from '../components/NailArtCursorRevealHero'
import { PmuCursorRevealHero } from '../components/PmuCursorRevealHero'

interface ServiceDetailPageProps {
  onOpenBooking: (defaultService?: string) => void
}

const ServiceHeroMotif: React.FC<{ theme: ServiceCategory['heroTheme'] }> = ({ theme }) => {
  if (theme === 'brush') {
    return (
      <div className="relative flex h-64 w-full max-w-md items-center justify-center border border-gold/30 bg-[#1B1310]/80 p-8">
        <svg viewBox="0 0 320 120" className="h-32 w-full" fill="none" aria-hidden="true">
          <path
            d="M16 86C88 26 218 22 304 68"
            stroke="url(#detail-brush)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M42 98C124 48 214 48 286 84"
            stroke="#D8A09B"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />
          <defs>
            <linearGradient id="detail-brush" x1="16" y1="86" x2="304" y2="68" gradientUnits="userSpaceOnUse">
              <stop stopColor="#92703C" />
              <stop offset="0.5" stopColor="#F5E2B8" />
              <stop offset="1" stopColor="#D5AD68" />
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute bottom-4 text-[10px] uppercase tracking-[0.28em] text-gold/80">
          Sculptural Polish &amp; Gold Leaf Artistry
        </span>
      </div>
    )
  }

  if (theme === 'lotus') {
    return (
      <div className="relative flex h-64 w-full max-w-md flex-col items-center justify-center rounded-t-full border border-gold/35 bg-[#1B1612]/80 p-8">
        <RoseOfNileEmblem className="h-24 w-24 animate-float-slow" glow />
        <div className="mt-4 h-3 w-36 rounded-full border border-gold/45" />
        <div className="mt-1.5 h-2 w-24 rounded-full border border-sandstone/35" />
        <span className="mt-4 text-[10px] uppercase tracking-[0.28em] text-gold/80">
          Tranquil Water &amp; Botanical Immersion
        </span>
      </div>
    )
  }

  return (
    <div className="relative flex h-64 w-full max-w-md items-center justify-center rounded-t-full border border-gold/45 bg-gradient-to-b from-[#2A1A1C]/80 to-obsidian/90 p-8">
      <div className="flex h-44 w-36 flex-col items-center justify-center rounded-t-full border border-desert-rose/45">
        <Sparkles className="mb-3 h-5 w-5 text-gold" />
        <span className="font-cormorant text-2xl italic text-ivory">Golden Ratio</span>
        <span className="mt-1 text-[10px] uppercase tracking-[0.26em] text-desert-rose">
          Tailored Proportion
        </span>
      </div>
    </div>
  )
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ onOpenBooking }) => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const service = getServiceBySlug(slug)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useEffect(() => {
    setLightboxIndex(null)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (service) {
      document.title = service.seoTitle
      const metaDesc = document.querySelector('meta[name="description"]')
      if (metaDesc) metaDesc.setAttribute('content', service.seoDescription)
    }
  }, [service])

  useEffect(() => {
    if (lightboxIndex === null || !service) return
    const total = service.gallery.length
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total))
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex, service])

  if (!service) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center text-ivory">
        <h1 className="font-cormorant text-4xl text-gold">Ritual Not Found</h1>
        <p className="mt-3 text-sm text-sandstone-light">
          The requested service page could not be located.
        </p>
        <Link
          to="/"
          className="mt-6 border border-gold/50 px-6 py-3 text-xs uppercase tracking-[0.22em] text-gold hover:bg-gold hover:text-obsidian"
        >
          Return to Sanctuary
        </Link>
      </main>
    )
  }

  const relatedServices = SERVICES_DATA.filter((item) => item.slug !== service.slug)

  return (
    <main className="bg-site-gradient text-obsidian">
      {/* Nail Art or PMU Interactive Cursor Reveal Hero */}
      {service.slug === 'nail-art' ? (
        <NailArtCursorRevealHero
          onBookNailArt={() => onOpenBooking(service.shortTitle)}
          onSeeGallery={() =>
            document.getElementById('service-gallery')?.scrollIntoView({ behavior: 'smooth' })
          }
        />
      ) : service.slug === 'pmu' ? (
        <PmuCursorRevealHero
          onBookPmu={() => onOpenBooking(service.shortTitle)}
          onViewServices={() =>
            document.getElementById('pmu-offerings')?.scrollIntoView({ behavior: 'smooth' })
          }
        />
      ) : (
        <section className="relative overflow-hidden border-b border-brass/20 bg-transparent pt-32 pb-20 lg:pt-36 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(251,218,218,0.65)_0%,transparent_70%)] blur-2xl"
          />

          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brass">
                  {service.eyebrow}
                </p>
                <h1 className="mt-3 font-cinzel text-4xl tracking-[0.12em] text-obsidian sm:text-5xl lg:text-6xl">
                  {service.title}
                </h1>
                <p className="mt-4 font-cormorant text-2xl italic text-brass">
                  {service.tagline}
                </p>
                <p className="mt-6 max-w-2xl font-jost text-base font-normal leading-relaxed text-obsidian/80">
                  {service.heroSummary}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <MagneticButton onClick={() => onOpenBooking(service.shortTitle)} variant="gold">
                    RESERVE THIS RITUAL
                  </MagneticButton>
                </div>
              </div>

              <div className="flex justify-center lg:col-span-5">
                <ServiceHeroMotif theme={service.heroTheme} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Experience Details & Placeholders on Warm Gradient */}
      <section id="pmu-offerings" className="bg-transparent py-20 text-obsidian sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left: What the Experience Includes & Offerings */}
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.28em] text-brass">
                THE CEREMONY
              </p>
              <h2 className="mt-2 font-cormorant text-4xl text-obsidian">
                What the Experience Includes
              </h2>
              <p className="mt-4 font-jost text-sm font-light leading-relaxed text-obsidian/80 sm:text-base">
                {service.description}
              </p>

              <ul className="mt-8 space-y-3.5">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-brass/15 pb-3 text-sm text-obsidian/90"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brass" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Offerings list */}
              <div className="mt-10">
                <h3 className="font-cinzel text-sm tracking-[0.22em] text-brass">
                  SIGNATURE OFFERINGS
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.subServices.map((sub) => (
                    <div
                      key={sub}
                      className="border border-brass/25 bg-ivory-soft/50 px-4 py-3 text-sm text-obsidian"
                    >
                      {sub}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Duration & Price Placeholders + Care Recommendations */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-gold/60 bg-ivory-soft/60 p-7">
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                      Estimated Duration
                    </p>
                    <p className="mt-1 text-sm text-obsidian">{service.durationPlaceholder}</p>
                  </div>
                </div>

                <EgyptianDivider className="my-5" />

                <div className="flex items-start gap-3.5">
                  <Tag className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                      Investment
                    </p>
                    <p className="mt-1 text-sm text-obsidian">{service.pricePlaceholder}</p>
                  </div>
                </div>

                <div className="mt-7">
                  <MagneticButton
                    onClick={() => onOpenBooking(service.shortTitle)}
                    variant="gold"
                    className="w-full"
                  >
                    BOOK {service.shortTitle.toUpperCase()}
                  </MagneticButton>
                </div>
              </div>

              <div className="border border-brass/25 bg-white/60 p-7">
                <h3 className="font-cinzel text-xs tracking-[0.24em] text-brass">
                  BEAUTY CARE RECOMMENDATIONS
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm font-light text-obsidian/85">
                  {service.careRecommendations.map((tip) => (
                    <li key={tip} className="leading-relaxed">
                      · {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Step-by-Step Process */}
          <div className="mt-20 border-t border-brass/20 pt-16">
            <div className="max-w-xl">
              <p className="text-[11px] uppercase tracking-[0.28em] text-brass">
                STEP-BY-STEP RITUAL
              </p>
              <h2 className="mt-2 font-cormorant text-4xl text-obsidian">
                The Sanctuary Process
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {service.steps.map((step) => (
                <div
                  key={step.step}
                  className="border border-brass/25 bg-ivory-soft/45 p-6"
                >
                  <span className="font-cinzel text-2xl text-brass">{step.step}</span>
                  <h3 className="mt-3 font-cormorant text-2xl text-obsidian">{step.title}</h3>
                  <p className="mt-2 font-jost text-sm font-light leading-relaxed text-obsidian/80">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Service Premium Gallery */}
          <div id="service-gallery" className="mt-20 border-t border-brass/20 pt-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-brass">
              CURATED PLATES
            </p>
            <h2 className="mt-2 font-cormorant text-4xl text-obsidian">
              {service.shortTitle} Gallery
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.gallery.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => item.imageUrl && setLightboxIndex(idx)}
                  className={`group overflow-hidden border border-brass/30 bg-ivory-soft/50 text-obsidian transition-all duration-500 hover:border-gold hover:shadow-[0_18px_40px_rgba(23,17,13,0.12)] ${
                    item.imageUrl ? 'cursor-pointer' : ''
                  }`}
                >
                  {item.imageUrl ? (
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-2 border border-gold/0 transition-all duration-500 group-hover:border-gold/75" />
                      <div className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-obsidian/75 p-2 text-gold opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-64 flex-col items-center justify-center border border-gold/30 p-5 text-center">
                      <RoseOfNileEmblem className="mb-3 h-10 w-10" />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="font-cormorant text-2xl text-obsidian">{item.title}</p>
                    <p className="mt-1.5 text-xs font-normal text-obsidian/75">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {lightboxIndex !== null && service.gallery[lightboxIndex]?.imageUrl && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={service.gallery[lightboxIndex].title}
              className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 p-6 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery preview"
                className="absolute right-6 top-6 border border-gold/40 p-2.5 text-gold transition-colors hover:bg-gold hover:text-obsidian"
              >
                <X className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev - 1 + service.gallery.length) % service.gallery.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 border border-gold/30 p-3 text-gold transition-colors hover:bg-gold/15 sm:left-8"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="mx-auto w-full max-w-5xl border border-gold/40 bg-[#1B140F] p-4 text-center text-ivory sm:p-6">
                <img
                  src={service.gallery[lightboxIndex].imageUrl}
                  alt={service.gallery[lightboxIndex].title}
                  decoding="async"
                  className="mx-auto max-h-[75vh] w-full object-contain"
                />
                <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-gold">
                  {service.shortTitle}
                </p>
                <h3 className="mt-2 font-cormorant text-3xl text-ivory">
                  {service.gallery[lightboxIndex].title}
                </h3>
                <p className="mt-2 font-jost text-sm font-light text-sandstone-light/90">
                  {service.gallery[lightboxIndex].caption}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % service.gallery.length
                  )
                }
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 border border-gold/30 p-3 text-gold transition-colors hover:bg-gold/15 sm:right-8"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}

          {/* Frequently Asked Questions */}
          <div className="mt-20 border-t border-brass/20 pt-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-brass">
              GUEST GUIDANCE
            </p>
            <h2 className="mt-2 font-cormorant text-4xl text-obsidian">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-brass/20 border-y border-brass/20">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-cormorant text-2xl text-obsidian">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-brass transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 max-w-3xl font-jost text-sm font-light leading-relaxed text-obsidian/80">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Related Services */}
          <div className="mt-20 border-t border-brass/20 pt-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-brass">
              CONTINUE YOUR JOURNEY
            </p>
            <h2 className="mt-2 font-cormorant text-4xl text-obsidian">Related Rituals</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {relatedServices.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => navigate(`/services/${rel.slug}`)}
                  className="group flex items-center justify-between border border-brass/30 bg-obsidian p-7 text-left text-ivory transition-all hover:border-gold"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-gold">
                      {rel.eyebrow}
                    </span>
                    <h3 className="mt-2 font-cinzel text-2xl tracking-wider text-ivory group-hover:text-gold-bright">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs font-light text-sandstone-light/80">
                      {rel.description}
                    </p>
                  </div>
                  <ArrowRight className="ml-4 h-5 w-5 shrink-0 text-gold transition-transform group-hover:translate-x-1.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
