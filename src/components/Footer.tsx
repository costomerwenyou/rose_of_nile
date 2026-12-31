import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { buildWhatsAppUrl, CONTACT_INFO, trackWhatsAppClick } from '../data/contact'
import footerLogo from '../images/rose-of-nile-footer-logo-indiranagar.webp'
import footerBg from '../images/footer.webp'

export const Footer: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 160)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="site-footer relative overflow-hidden">
      <img
        src={footerBg}
        alt=""
        aria-hidden="true"
        width={1363}
        height={584}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#141712]/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141712]/60 via-transparent to-[#11140F]/80"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)] lg:px-10">
        <div className="footer-grid">
          {/* Column 1: Rose of Nile */}
          <div>
            <Link
              to="/"
              className="mb-3 inline-flex w-56 max-w-full items-center hover:!no-underline"
              aria-label="Rose of Nile Home"
            >
              <img
                src={footerLogo}
                alt="Rose of Nile — Nails · Beauty · Rituals"
                width={896}
                height={193}
                loading="lazy"
                decoding="async"
                className="-ml-1 h-auto w-full transition-all duration-500 [filter:drop-shadow(0_0_5px_rgba(234,198,130,0.5))_drop-shadow(0_0_14px_rgba(184,137,67,0.4))] hover:[filter:drop-shadow(0_0_8px_rgba(245,216,158,0.75))_drop-shadow(0_0_20px_rgba(217,178,111,0.65))]"
              />
            </Link>
            <div className="flex flex-col gap-[0.55rem] text-[0.92rem] leading-relaxed text-[#F5EFE6]">
              <p>{CONTACT_INFO.addressPlaceholder}</p>
              <p>
                Phone / WhatsApp:{' '}
                <a href={CONTACT_INFO.phoneHref} className="whitespace-nowrap">
                  {CONTACT_INFO.phonePlaceholder}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={CONTACT_INFO.emailHref}>{CONTACT_INFO.emailPlaceholder}</a>
              </p>
              <p>
                Hours:{' '}
                <span className="whitespace-nowrap">{CONTACT_INFO.hoursPlaceholder}</span>
              </p>
            </div>
          </div>

          {/* Column 2: Rituals */}
          <div>
            <h3>Services</h3>
            <ul className="footer-links">
              <li>
                <Link to="/services/nail-art">Nails</Link>
              </li>
              <li>
                <Link to="/services/beauty-rituals">Rituals (Manicure &amp; Pedicure)</Link>
              </li>
              <li>
                <Link to="/services/pmu">Lashes</Link>
              </li>
              <li>
                <Link to="/services/pmu">Permanent Makeup</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Studio */}
          <div>
            <h3>Studio</h3>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => scrollToSection('experience')}>
                  About Rose of Nile
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('gallery')}>
                  View Our Artistry
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('rituals')}>
                  Explore Our Services
                </button>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h3>Connect</h3>
            <ul className="footer-links">
              <li>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Rose of Nile, I would like to book a ritual or speak with your team.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('footer')}
                >
                  Speak With Our Team on WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram {CONTACT_INFO.instagramPlaceholder}
                </a>
              </li>
              <li>
                <Link to="/contact">Google Maps</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {CONTACT_INFO.registeredName}. All rights reserved.</p>
          <p>Indiranagar, Bengaluru · Hours: {CONTACT_INFO.hoursPlaceholder}</p>
        </div>
      </div>
    </footer>
  )
}
