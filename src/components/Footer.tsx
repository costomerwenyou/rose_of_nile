import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CONTACT_INFO } from '../data/contact'
import { RoseOfNileEmblem } from './EgyptianOrnaments'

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
              className="mb-4 inline-flex items-center gap-3.5 hover:!no-underline"
              aria-label="Rose of Nile Home"
            >
              <RoseOfNileEmblem className="h-12 w-12 shrink-0" />
              <div>
                <h3 className="!mb-0">Rose of Nile</h3>
                <p className="mt-0.5 text-[0.88rem] tracking-[0.12em] text-[#E5DDD0]">
                  Nails · Beauty · Rituals
                </p>
              </div>
            </Link>
            <div className="space-y-1.5 text-[0.92rem] leading-relaxed text-[#E5DDD0]/85">
              <p>[Full Street Address]</p>
              <p>Indiranagar, Bengaluru, Karnataka [560038]</p>
              <p>Phone / WhatsApp: [+91 XXXXX XXXXX]</p>
            </div>
          </div>

          {/* Column 2: Rituals */}
          <div>
            <h3>Rituals</h3>
            <ul className="footer-links">
              <li>
                <Link to="/services/beauty-rituals">Traditional Manicure</Link>
              </li>
              <li>
                <Link to="/services/beauty-rituals">Traditional Pedicure</Link>
              </li>
              <li>
                <Link to="/services/nail-art">Premium Nail Art</Link>
              </li>
              <li>
                <Link to="/services/pmu">PMU (Permanent Makeup)</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Studio */}
          <div>
            <h3>Studio</h3>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => scrollToSection('experience')}>
                  About &amp; Hygiene
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('gallery')}>
                  Nail Art Portfolio
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('rituals')}>
                  Care Journal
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
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumberPlaceholder}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Concierge
                </a>
              </li>
              <li>
                <Link to="/contact">Instagram [@roseofnile]</Link>
              </li>
              <li>
                <Link to="/contact">Google Maps</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Rose of Nile. All rights reserved.</p>
          <p>Indiranagar, Bengaluru · Appointment-led studio</p>
        </div>
      </div>
    </footer>
  )
}
