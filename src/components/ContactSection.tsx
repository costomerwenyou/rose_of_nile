import React from 'react'
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { buildWhatsAppUrl, CONTACT_INFO, trackWhatsAppClick } from '../data/contact'
import { useRevealInView } from '../hooks/useRevealInView'

export const ContactSection: React.FC = () => {
  const { ref: contactInfoRef, visible } = useRevealInView<HTMLDivElement>()
  return (
    <section
      id="contact"
      className="bg-site-gradient relative overflow-hidden border-t border-brass/25 py-24 text-obsidian"
    >
      {/* Subtle sunlit champagne plaster pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,215,189,0.45)_0%,transparent_68%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div
            ref={contactInfoRef}
            className={`transition-all duration-700 ease-out lg:col-span-6 ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#86571D]">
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
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#86571D]" />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#86571D]">
                    Address
                  </p>
                  <p className="mt-1 text-obsidian/85">{CONTACT_INFO.addressPlaceholder}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#86571D]" />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#86571D]">
                    Phone
                  </p>
                  <p className="mt-1 text-obsidian/85">
                    <a href={CONTACT_INFO.phoneHref} className="hover:text-[#86571D] hover:underline">
                      {CONTACT_INFO.phonePlaceholder}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#86571D]" />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#86571D]">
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
                      className="hover:text-[#86571D] hover:underline"
                    >
                      {CONTACT_INFO.whatsappDisplayPlaceholder} — Speak With Our Team on WhatsApp
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#86571D]" />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#86571D]">
                    Email
                  </p>
                  <p className="mt-1 text-obsidian/85">
                    <a href={CONTACT_INFO.emailHref} className="hover:text-[#86571D] hover:underline">
                      {CONTACT_INFO.emailPlaceholder}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#86571D]" />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#86571D]">
                    Instagram
                  </p>
                  <p className="mt-1 text-obsidian/85">
                    <a
                      href={CONTACT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#86571D] hover:underline"
                    >
                      {CONTACT_INFO.instagramPlaceholder}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#86571D]" />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#86571D]">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-obsidian/85">{CONTACT_INFO.hoursPlaceholder}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="lg:col-span-6">
            <div className="rounded-t-full border-2 border-brass/40 bg-[#FBF2EB] p-3 shadow-[0_20px_50px_rgba(43,27,18,0.1)]">
              <div className="relative h-[380px] w-full overflow-hidden rounded-t-full border border-brass/25 bg-[#EDE2D4] sm:h-[430px]">
                <iframe
                  src={CONTACT_INFO.mapsEmbedUrl}
                  title="Rose of Nile Indiranagar, Bengaluru Location Map"
                  style={{ border: 0, width: '100%', height: '100%' }}
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="block h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
