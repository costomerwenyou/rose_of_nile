import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { buildWhatsAppUrl, CONTACT_INFO, trackWhatsAppClick } from '../data/contact'
import { RoseOfNileEmblem } from './EgyptianOrnaments'
import { EgyptianFloatingIcons } from './EgyptianFloatingIcons'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export const ContactSection: React.FC = () => {
  const contactGridRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      if (contactGridRef.current) {
        gsap.fromTo(
          contactGridRef.current,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contactGridRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        )
      }
    })
    return () => ctx.revert()
  }, [reducedMotion])
  return (
    <section
      id="contact"
      className="bg-site-gradient relative overflow-hidden border-t border-brass/25 py-24 text-obsidian"
    >
        <EgyptianFloatingIcons
          placements={[
            { icon: 'ankh', className: 'left-8 bottom-12 h-14 w-10 opacity-20 -rotate-12 hidden md:block animate-float-slow' },
            { icon: 'wingedScarab', className: 'right-10 top-12 h-12 w-20 opacity-20 rotate-6 hidden md:block' },
          ]}
        />
        {/* Subtle sunlit plaster pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,218,218,0.5)_0%,transparent_68%)]"
        />

        <div ref={contactGridRef} className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-brass">
                INDIRANAGAR · BENGALURU
              </p>
              <h1 className="mt-3 font-cormorant text-4xl font-normal text-obsidian sm:text-5xl">
                Visit &amp; Reserve
              </h1>
              <p className="mt-4 font-jost text-sm font-normal leading-relaxed text-obsidian/80 sm:text-base">
                Book your bespoke nail, foot ritual, lash or permanent makeup appointment, or
                connect directly with our Indiranagar sanctuary team.
              </p>

              <div className="mt-8 space-y-5 border-t border-brass/25 pt-8 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                      Address
                    </p>
                    <p className="mt-1 text-obsidian/85">{CONTACT_INFO.addressPlaceholder}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                      Phone
                    </p>
                    <p className="mt-1 text-obsidian/85">
                      <a href={CONTACT_INFO.phoneHref} className="hover:text-brass hover:underline">
                        {CONTACT_INFO.phonePlaceholder}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                      WhatsApp Concierge
                    </p>
                    <p className="mt-1 text-obsidian/85">
                      <a
                        href={buildWhatsAppUrl(
                          'Hello Rose of Nile, I would like to book a ritual or speak with your team.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick('contact_section')}
                        className="hover:text-brass hover:underline"
                      >
                        {CONTACT_INFO.whatsappDisplayPlaceholder} — Speak With Our Team on WhatsApp
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                      Email
                    </p>
                    <p className="mt-1 text-obsidian/85">
                      <a href={CONTACT_INFO.emailHref} className="hover:text-brass hover:underline">
                        {CONTACT_INFO.emailPlaceholder}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                      Instagram
                    </p>
                    <p className="mt-1 text-obsidian/85">
                      <a
                        href={CONTACT_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-brass hover:underline"
                      >
                        {CONTACT_INFO.instagramPlaceholder}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-obsidian/85">{CONTACT_INFO.hoursPlaceholder}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="lg:col-span-6">
              <div className="relative flex min-h-[360px] flex-col items-center justify-center rounded-t-full border-2 border-brass/40 bg-[#FBF2EB]/85 p-10 text-center shadow-[0_20px_50px_rgba(43,27,18,0.1)] backdrop-blur-sm">
                <div className="pointer-events-none absolute inset-3 rounded-t-full border border-brass/25" />
                <RoseOfNileEmblem className="mb-4 h-16 w-16" />
                <p className="font-cinzel text-lg tracking-[0.2em] text-brass">
                  INDIRANAGAR, BENGALURU
                </p>
                <p className="mt-3 max-w-sm font-jost text-sm font-normal text-obsidian/80">
                  {CONTACT_INFO.mapsEmbedPlaceholder}
                </p>
                <p className="mt-5 text-[11px] uppercase tracking-[0.24em] text-brass/80">
                  [TO CONFIRM — Google Maps embed &amp; landmark pin]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}
