import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react'
import { getServiceBySlug, SERVICES_DATA } from '../data/services'
import { buildWhatsAppUrl, CONTACT_INFO, trackWhatsAppClick, updatePageSeo } from '../data/contact'
import { EgyptianDivider, RoseOfNileEmblem } from '../components/EgyptianOrnaments'
import { MagneticButton } from '../components/MagneticButton'
import { NailArtCursorRevealHero } from '../components/NailArtCursorRevealHero'
import { PmuCursorRevealHero } from '../components/PmuCursorRevealHero'
import ritualsHeroBg from '../images/rose-of-nile-egyptian-spa-ritual-indiranagar.webp'

interface ServiceDetailPageProps {
  onOpenBooking: (defaultService?: string) => void
}

function getServicePlateSpan(idx: number): string {
  switch (idx % 6) {
    case 0:
      return 'col-span-2 row-span-1 sm:col-span-2 lg:col-span-6 lg:row-span-2'
    case 1:
      return 'col-span-1 row-span-1 sm:col-span-1 lg:col-span-3 lg:row-span-1'
    case 2:
      return 'col-span-1 row-span-1 sm:col-span-1 lg:col-span-3 lg:row-span-1'
    case 3:
      return 'col-span-2 row-span-1 sm:col-span-2 lg:col-span-6 lg:row-span-1'
    case 4:
      return 'col-span-1 row-span-1 sm:col-span-1 lg:col-span-6 lg:row-span-1'
    default:
      return 'col-span-1 row-span-1 sm:col-span-1 lg:col-span-6 lg:row-span-1'
  }
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ onOpenBooking }) => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const service = getServiceBySlug(slug)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useEffect(() => {
    setLightboxIndex(null)
    setOpenFaq(0)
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

  const scrollToBlock = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="bg-site-gradient text-obsidian">
      {/* Category Hero */}
      {service.slug === 'nail-art' ? (
        <NailArtCursorRevealHero
          onBookNailArt={() => onOpenBooking(service.shortTitle)}
          onSeeGallery={() => scrollToBlock('service-gallery')}
        />
      ) : service.slug === 'pmu' ? (
        <PmuCursorRevealHero
          onBookPmu={() => onOpenBooking(service.shortTitle)}
          onViewServices={() => scrollToBlock('pmu-offerings')}
        />
      ) : (
        <section className="relative flex min-h-screen w-full items-end overflow-hidden border-b border-brass/20 bg-transparent pb-12 pt-24 lg:items-center lg:py-20">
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
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#86571D]">
                {service.eyebrow}
              </p>
              <h1 className="mt-3 font-cinzel text-4xl tracking-[0.12em] text-obsidian sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
              <p className="mt-4 font-cormorant text-2xl italic text-[#86571D]">
                {service.tagline}
              </p>
              <p className="mt-6 max-w-lg font-jost text-base font-normal leading-relaxed text-obsidian/95">
                {service.heroSummary}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton onClick={() => onOpenBooking(service.shortTitle)} variant="gold">
                  Book Your Ritual
                  <ArrowRight className="h-3.5 w-3.5" />
                </MagneticButton>
                <MagneticButton onClick={() => scrollToBlock('pmu-offerings')} variant="outline">
                  Explore Our Services
                  <ArrowRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Quick In-Page Sanctuary Navigation Strip */}
      <div className="border-b border-brass/20 bg-[#FFF8F0]/85">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium uppercase tracking-[0.22em] text-obsidian/80">
            <button
              type="button"
              onClick={() => scrollToBlock('pmu-offerings')}
              className="transition-colors hover:text-[#86571D]"
            >
              The Ceremony
            </button>
            <span aria-hidden="true" className="text-brass/50">·</span>
            <button
              type="button"
              onClick={() => scrollToBlock('service-steps')}
              className="transition-colors hover:text-[#86571D]"
            >
              Step-by-Step Ritual
            </button>
            <span aria-hidden="true" className="text-brass/50">·</span>
            <button
              type="button"
              onClick={() => scrollToBlock('service-gallery')}
              className="transition-colors hover:text-[#86571D]"
            >
              View Our Artistry
            </button>
            <span aria-hidden="true" className="text-brass/50">·</span>
            <button
              type="button"
              onClick={() => scrollToBlock('service-guidance')}
              className="transition-colors hover:text-[#86571D]"
            >
              Guest Guidance
            </button>
          </div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#86571D]">
            {CONTACT_INFO.location} · {CONTACT_INFO.hoursPlaceholder}
          </span>
        </div>
      </div>

      {/* Main Content Sections */}
      <section id="pmu-offerings" className="bg-transparent py-16 text-obsidian sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Section 1: Experience Overview + Care Recommendations (Left) | Sticky Curated Menu (Right) */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Column: What the Experience Includes & Beauty Care Recommendations */}
            <div className="space-y-10 lg:col-span-7">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#86571D]">
                  THE CEREMONY
                </p>
                <h2 className="mt-2 font-cormorant text-4xl text-obsidian sm:text-5xl">
                  What the Experience Includes
                </h2>
                <EgyptianDivider className="mt-5 max-w-xs justify-start" />
                <p className="mt-5 font-jost text-sm font-normal leading-relaxed text-obsidian/85 sm:text-base">
                  {service.description}
                </p>

                <ul className="mt-8 grid gap-3 sm:grid-cols-1">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 rounded-xl border border-brass/20 bg-[#FFF8F0]/75 px-5 py-3.5 text-sm text-obsidian shadow-[0_6px_18px_rgba(56,37,31,0.04)]"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 border border-[#86571D] bg-[#DDAA9B]/55" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Beauty Care Recommendations (Left Column) */}
              <div className="rounded-2xl border border-brass/30 bg-[#FFF8F0]/85 p-7 shadow-[0_14px_34px_rgba(56,37,31,0.06)] sm:p-8">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-[#86571D]" />
                  <h3 className="font-cinzel text-xs font-medium tracking-[0.24em] text-[#86571D]">
                    BEAUTY CARE RECOMMENDATIONS
                  </h3>
                </div>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-obsidian/90">
                  {service.careRecommendations.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-3 border-b border-brass/15 pb-3 last:border-b-0 last:pb-0"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#86571D]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Sticky Services Included Sanctuary Menu */}
            <aside className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="overflow-hidden rounded-t-3xl rounded-b-2xl border border-brass/35 bg-[#F4E0E3]/45 p-7 shadow-[0_22px_50px_rgba(56,37,31,0.08)] sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#86571D]">
                      CURATED MENU
                    </p>
                    <h3 className="mt-1 font-cinzel text-lg tracking-[0.16em] text-obsidian">
                      SERVICES INCLUDED
                    </h3>
                  </div>
                  <RoseOfNileEmblem className="h-10 w-10 shrink-0" />
                </div>

                <EgyptianDivider className="my-5" />

                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {service.subServices.map((sub, idx) => (
                    <div
                      key={sub}
                      className="flex items-center gap-3 rounded-xl border border-brass/25 bg-[#FFF8F0]/90 px-4 py-3 text-sm text-obsidian transition-colors hover:border-brass"
                    >
                      <span className="font-cinzel text-xs font-medium text-[#86571D]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-snug">{sub}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 border-t border-brass/25 pt-6">
                  <MagneticButton
                    onClick={() => onOpenBooking(service.shortTitle)}
                    variant="gold"
                    className="w-full"
                  >
                    Book Your Ritual
                    <ArrowRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Rose of Nile, I would like to enquire about ${service.shortTitle}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`service_menu_${service.slug}`, service.shortTitle)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-brass/45 bg-[#FFF8F0]/80 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian transition-colors hover:border-brass hover:bg-[#FFF8F0]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#86571D]" />
                    Speak With Our Team on WhatsApp
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* Section 2: Step-by-Step Sanctuary Journey */}
          <div id="service-steps" className="mt-24 border-t border-brass/25 pt-20">
            <div className="mx-auto max-w-2xl text-center">
              {service.stepsLabel && (
                <p className="font-jost text-[11px] font-medium uppercase tracking-[0.26em] text-obsidian/80">
                  {service.stepsLabel}
                </p>
              )}
              <p className={`${service.stepsLabel ? 'mt-1.5 ' : ''}text-[11px] font-medium uppercase tracking-[0.3em] text-[#86571D]`}>
                STEP-BY-STEP RITUAL
              </p>
              <h2 className="mt-2 font-cormorant text-4xl text-obsidian sm:text-5xl">
                {service.stepsTitle ?? 'The Sanctuary Process'}
              </h2>
              <EgyptianDivider className="mx-auto mt-6 max-w-xs" />
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.steps.map((step) => (
                <article
                  key={step.step}
                  className="flex flex-col rounded-t-3xl rounded-b-xl border border-brass/30 bg-[#FFF8F0]/80 p-6 shadow-[0_12px_30px_rgba(56,37,31,0.05)] transition-transform duration-300 hover:-translate-y-1 hover:border-brass"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brass/40 bg-[#F4E0E3]/55 font-cinzel text-lg text-[#86571D]">
                      {step.step}
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-r from-brass/35 to-transparent ml-3" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-cormorant text-2xl text-obsidian">{step.title}</h3>
                  <p className="mt-2.5 font-jost text-sm font-normal leading-relaxed text-obsidian/80">
                    {step.detail}
                  </p>
                </article>
              ))}
            </div>

            {service.extraStepGroups?.map((group) => (
              <div
                key={group.title}
                className="mt-14 rounded-3xl border border-brass/25 bg-[#F5EAD9]/55 p-6 shadow-[0_16px_40px_rgba(56,37,31,0.05)] sm:p-10"
              >
                <div className="mx-auto max-w-2xl text-center">
                  {group.label && (
                    <p className="font-jost text-[11px] font-medium uppercase tracking-[0.26em] text-obsidian/80">
                      {group.label}
                    </p>
                  )}
                  <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.3em] text-[#86571D]">
                    {group.eyebrow}
                  </p>
                  <h2 className="mt-2 font-cormorant text-3xl text-obsidian sm:text-4xl">
                    {group.title}
                  </h2>
                  <EgyptianDivider className="mx-auto mt-5 max-w-xs" />
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {group.steps.map((step) => (
                    <article
                      key={step.step}
                      className="flex flex-col rounded-t-3xl rounded-b-xl border border-brass/30 bg-[#FFF8F0]/85 p-6 shadow-[0_10px_24px_rgba(56,37,31,0.04)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brass/40 bg-[#F4E0E3]/55 font-cinzel text-lg text-[#86571D]">
                          {step.step}
                        </span>
                        <span className="h-px flex-1 bg-gradient-to-r from-brass/35 to-transparent ml-3" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-cormorant text-2xl text-obsidian">{step.title}</h3>
                      <p className="mt-2.5 font-jost text-sm font-normal leading-relaxed text-obsidian/80">
                        {step.detail}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Section 3: Bento Editorial Artistry Plates */}
          <div id="service-gallery" className="mt-24 border-t border-brass/25 pt-20">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#86571D]">
                CURATED PLATES
              </p>
              <h2 className="mt-2 font-cormorant text-4xl text-obsidian sm:text-5xl">
                View Our Artistry — {service.shortTitle}
              </h2>
              <EgyptianDivider className="mx-auto mt-6 max-w-xs" />
            </div>

            <div className="mt-12 grid auto-rows-[175px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-4 lg:grid-cols-12 lg:gap-5">
              {service.gallery.map((item, idx) => (
                <figure
                  key={item.id}
                  onClick={() => item.imageUrl && setLightboxIndex(idx)}
                  className={`group relative overflow-hidden rounded-2xl border border-brass/30 bg-[#FFF8F0]/60 text-obsidian transition-all duration-500 hover:border-gold hover:shadow-[0_20px_45px_rgba(23,17,13,0.14)] ${getServicePlateSpan(
                    idx
                  )} ${item.imageUrl ? 'cursor-pointer' : ''}`}
                >
                  {item.imageUrl ? (
                    <>
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        width={1000}
                        height={1000}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-2 hidden rounded-xl border border-gold/0 transition-all duration-500 group-hover:border-gold/75 sm:block" />
                      <div className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-obsidian/80 p-2 text-[#EAD7BD] opacity-90 backdrop-blur-sm transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </div>
                      <figcaption className="absolute inset-x-0 bottom-0 hidden translate-y-2 bg-gradient-to-t from-obsidian/90 via-obsidian/70 to-transparent p-5 text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:block">
                        <p className="font-cormorant text-xl text-ivory">{item.title}</p>
                        <p className="mt-1 text-xs font-light text-[#EAD7BD]/90">{item.caption}</p>
                      </figcaption>
                    </>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center p-5 text-center">
                      <RoseOfNileEmblem className="mb-3 h-10 w-10" />
                      <p className="font-cormorant text-xl text-obsidian">{item.title}</p>
                    </div>
                  )}
                </figure>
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
                <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-[#EAD7BD]">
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

          {/* Section 4: Split Frequently Asked Questions */}
          <div id="service-guidance" className="mt-24 border-t border-brass/25 pt-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#86571D]">
                  GUEST GUIDANCE
                </p>
                <h2 className="mt-2 font-cormorant text-4xl text-obsidian">
                  Frequently Asked Questions
                </h2>
                <EgyptianDivider className="mt-5 max-w-[180px] justify-start" />
                <p className="mt-4 font-jost text-sm leading-relaxed text-obsidian/80">
                  Questions on consultation, timings or preparation? Connect with our Indiranagar concierge team between {CONTACT_INFO.hoursPlaceholder}.
                </p>
                <div className="mt-6">
                  <MagneticButton onClick={() => onOpenBooking(service.shortTitle)} variant="gold">
                    Book Your Ritual
                    <ArrowRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-8">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-brass/25 bg-[#FFF8F0]/80 px-6 py-5 shadow-[0_6px_18px_rgba(56,37,31,0.04)] transition-colors hover:border-brass/45"
                    >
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
                          className={`h-4 w-4 shrink-0 text-[#86571D] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                            }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 border-t border-brass/15 pt-3 font-jost text-sm font-normal leading-relaxed text-obsidian/85">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Section 5: Related Services */}
          <div className="mt-24 border-t border-brass/25 pt-20">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#86571D]">
                EXPLORE OUR SERVICES
              </p>
              <h2 className="mt-2 font-cormorant text-4xl text-obsidian">Related Services</h2>
              <EgyptianDivider className="mx-auto mt-5 max-w-xs" />
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {relatedServices.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => navigate(`/services/${rel.slug}`)}
                  className="group relative flex items-center justify-between overflow-hidden rounded-t-3xl rounded-b-xl border border-brass/35 bg-obsidian p-8 text-left text-ivory shadow-[0_18px_42px_rgba(43,27,18,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-gold"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#EAD7BD]">
                      {rel.eyebrow}
                    </span>
                    <h3 className="mt-2 font-cinzel text-2xl tracking-wider text-ivory group-hover:text-gold-bright">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs font-light leading-relaxed text-sandstone-light/85">
                      {rel.description}
                    </p>
                  </div>
                  <ArrowRight className="ml-5 h-5 w-5 shrink-0 text-[#EAD7BD] transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
