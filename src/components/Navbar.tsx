import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Calendar, Menu, X } from 'lucide-react'
import { RoseOfNileEmblem } from './EgyptianOrnaments'

interface NavbarProps {
  onOpenBooking: (defaultService?: string) => void
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const scrollToSection = (id: string) => {
    setMenuOpen(false)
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
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled
        ? 'border-b border-brass/25 bg-ivory/95 py-3 shadow-[0_6px_28px_rgba(43,27,18,0.08)] backdrop-blur-md'
        : 'border-b border-brass/15 bg-ivory/80 py-4 backdrop-blur-sm'
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-brass"
          aria-label="Rose of Nile Home"
        >
          <RoseOfNileEmblem className="h-11 w-11" />
          <div className="flex flex-col">
            <span className="font-cinzel text-base font-medium tracking-[0.2em] text-obsidian sm:text-lg">
              ROSE OF NILE
            </span>
            <span className="text-[9px] uppercase tracking-[0.26em] text-brass">
              NAILS · BEAUTY · RITUALS
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => scrollToSection('sanctuary-hero')}
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian/85 transition-colors hover:text-brass"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('rituals')}
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian/85 transition-colors hover:text-brass"
          >
            Services
          </button>
          <Link
            to="/services/nail-art"
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian/85 transition-colors hover:text-brass"
          >
            Nail Art
          </Link>
          <Link
            to="/services/pmu"
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian/85 transition-colors hover:text-brass"
          >
            PMU
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection('experience')}
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian/85 transition-colors hover:text-brass"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('gallery')}
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian/85 transition-colors hover:text-brass"
          >
            Gallery
          </button>
          <Link
            to="/contact"
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian/85 transition-colors hover:text-brass"
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Action Pills */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-1.5 rounded-full bg-brass px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-ivory shadow-[0_6px_18px_rgba(156,96,41,0.28)] transition-all hover:bg-[#855020]"
          >
            <Calendar className="h-3.5 w-3.5" />
            Book
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="inline-flex items-center justify-center rounded-full border border-brass/40 p-2 text-obsidian lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-b border-brass/25 bg-ivory/98 px-6 pb-8 pt-4 backdrop-blur-lg lg:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            <button
              type="button"
              onClick={() => scrollToSection('sanctuary-hero')}
              className="text-left text-xs font-medium uppercase tracking-[0.2em] text-obsidian"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('rituals')}
              className="text-left text-xs font-medium uppercase tracking-[0.2em] text-obsidian"
            >
              Services &amp; Rituals
            </button>
            <Link
              to="/services/nail-art"
              className="text-left text-xs font-medium uppercase tracking-[0.2em] text-obsidian"
            >
              Nail Art
            </Link>
            <Link
              to="/services/pmu"
              className="text-left text-xs font-medium uppercase tracking-[0.2em] text-obsidian"
            >
              PMU
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('experience')}
              className="text-left text-xs font-medium uppercase tracking-[0.2em] text-obsidian"
            >
              About Sanctuary
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('gallery')}
              className="text-left text-xs font-medium uppercase tracking-[0.2em] text-obsidian"
            >
              Gallery
            </button>
            <Link
              to="/contact"
              className="text-left text-xs font-medium uppercase tracking-[0.2em] text-obsidian"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onOpenBooking()
              }}
              className="mt-2 rounded-full bg-brass py-3 text-center text-xs font-medium uppercase tracking-[0.2em] text-ivory"
            >
              Book Appointment
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
