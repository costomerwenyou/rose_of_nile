import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { getServiceBySlug, SERVICES_DATA } from '../data/services'
import { updatePageSeo } from '../data/contact'
import { RoseOfNileEmblem } from '../components/EgyptianOrnaments'
import { MagneticButton } from '../components/MagneticButton'
import { NailArtCursorRevealHero } from '../components/NailArtCursorRevealHero'
import { PmuCursorRevealHero } from '../components/PmuCursorRevealHero'
import ritualsHeroBg from '../images/rose-of-nile-egyptian-spa-ritual-indiranagar.webp'

interface ServiceDetailPageProps {
  onOpenBooking: (defaultService?: string) => void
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
      updatePageSeo(service.seoTitle, service.seoDescription, `/services/${service.slug}`)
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
        <section className="relative flex min-h-screen w-full items-end overflow-hidden border-b border-brass/20 bg-transparent pt-24 pb-12 lg:items-center lg:py-20">
          <img
            src={ritualsHeroBg}
            alt="Rose of Nile Egyptian rose spa manicure and pedicure ritual sanctuary in Indiranagar, Bengaluru"
            width={1440}
            height={810}
            loading="eager"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F9F0E7]/95 via-[#F9F0E7]/88 to-[#F9F0E7]/35 lg:bg-gradient-to-r lg:from-[#F9F0E7]/95 lg:via-[#F9F0E7]/85 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(251,218,218,0.45)_0%,transparent_70%)] blur-2xl"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
            <div className="max-w-xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#9C6029]">
                {service.eyebrow}
              </p>
              <h1 className="mt-3 font-cinzel text-4xl tracking-[0.12em] text-obsidian sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
              <p className="mt-4 font-cormorant text-2xl italic text-[#9C6029]">
                {service.tagline}
              </p>
              <p className="mt-6 max-w-lg font-jost text-base font-normal leading-relaxed text-obsidian/95">
                {service.heroSummary}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton onClick={() => onOpenBooking(service.shortTitle)} variant="gold">
                  Book Your Ritual
                </MagneticButton>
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
                  SERVICES INCLUDED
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

            {/* Right: Care Recommendations */}
            <div className="space-y-6 lg:col-span-5">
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
              {service.stepsLabel && (
                <p className="font-jost text-[11px] font-medium uppercase tracking-[0.26em] text-obsidian/70">
                  {service.stepsLabel}
                </p>
              )}
              <p className={`${service.stepsLabel ? 'mt-1.5 ' : ''}text-[11px] uppercase tracking-[0.28em] text-brass`}>
                STEP-BY-STEP RITUAL
              </p>
              <h2 className="mt-2 font-cormorant text-4xl text-obsidian">
                {service.stepsTitle ?? 'The Sanctuary Process'}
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

            {service.extraStepGroups?.map((group) => (
              <div key={group.title} className="mt-16 border-t border-brass/15 pt-14">
                <div className="max-w-xl">
                  {group.label && (
                    <p className="font-jost text-[11px] font-medium uppercase tracking-[0.26em] text-obsidian/70">
                      {group.label}
                    </p>
                  )}
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.28em] text-brass">
                    {group.eyebrow}
                  </p>
                  <h2 className="mt-2 font-cormorant text-4xl text-obsidian">
                    {group.title}
                  </h2>
                </div>

                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {group.steps.map((step) => (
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
            ))}
          </div>

          {/* Service Premium Gallery */}
          <div id="service-gallery" className="mt-20 border-t border-brass/20 pt-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-brass">
              CURATED PLATES
            </p>
            <h2 className="mt-2 font-cormorant text-4xl text-obsidian">
              View Our Artistry — {service.shortTitle}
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
                        width={1000}
                        height={1000}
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
                  width={1000}
                  height={1000}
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
              EXPLORE OUR SERVICES
            </p>
            <h2 className="mt-2 font-cormorant text-4xl text-obsidian">Related Services</h2>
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
