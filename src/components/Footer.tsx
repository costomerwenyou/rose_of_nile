import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { buildWhatsAppUrl, CONTACT_INFO, trackWhatsAppClick } from '../data/contact'
import footerLogo from '../images/rose-of-nile-footer-logo-indiranagar.png'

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
    <footer className="site-footer">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="footer-grid">
          {/* Column 1: Rose of Nile */}
          <div>
            <Link
              to="/"
              className="mb-3 inline-flex h-11 w-56 max-w-full items-center overflow-hidden hover:!no-underline"
              aria-label="Rose of Nile Home"
            >
              <img
                src={footerLogo}
                alt="Rose of Nile — Nails · Beauty · Rituals"
                loading="lazy"
                decoding="async"
                className="-ml-2 h-auto w-full max-w-none shrink-0"
              />
            </Link>
            <div className="flex flex-col gap-[0.55rem] text-[0.92rem] leading-relaxed text-[#E5DDD0]/85">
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
