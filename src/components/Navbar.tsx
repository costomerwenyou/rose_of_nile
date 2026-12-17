import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, Menu, X } from 'lucide-react'
import { RoseOfNileEmblem } from './EgyptianOrnaments'
import { CONTACT_INFO } from '../data/contact'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface NavbarProps {
  onOpenBooking: (defaultService?: string) => void
}

type NavKey = 'home' | 'rituals' | 'nails' | 'pmu' | 'about' | 'gallery' | 'contact'

const baseNavItemClass =
  'relative text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:bg-[#B88943] after:transition-all after:duration-300 focus:outline-none focus-visible:text-[#B88943]'

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHomeSection, setActiveHomeSection] = useState<'home' | 'about' | 'gallery'>('home')
  const location = useLocation()
  const navigate = useNavigate()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const syncState = () => {
      setScrolled(window.scrollY > 28)

      if (location.pathname !== '/') return
      const galleryEl = document.getElementById('gallery')
      const aboutEl = document.getElementById('experience')
      const triggerLine = 220

      if (galleryEl && galleryEl.getBoundingClientRect().top <= triggerLine) {
        setActiveHomeSection('gallery')
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= triggerLine) {
        setActiveHomeSection('about')
      } else {
        setActiveHomeSection('home')
      }
    }

    syncState()
    window.addEventListener('scroll', syncState, { passive: true })
    return () => window.removeEventListener('scroll', syncState)
  }, [location.pathname])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const getActiveNavKey = (): NavKey => {
    if (location.pathname.startsWith('/services/beauty-rituals')) return 'rituals'
    if (location.pathname.startsWith('/services/nail-art')) return 'nails'
    if (location.pathname.startsWith('/services/pmu')) return 'pmu'
    if (location.pathname.startsWith('/contact')) return 'contact'
    return activeHomeSection
  }

  const activeKey = getActiveNavKey()

  const desktopLinkClass = (key: NavKey) =>
    `${baseNavItemClass} ${
      activeKey === key
        ? 'text-[#B88943] after:w-full'
        : 'text-[#38251F]/85 hover:text-[#B88943] after:w-0 hover:after:w-full'
    }`

  const mobileLinkClass = (key: NavKey) =>
    `text-left text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
      activeKey === key
        ? 'border-l-2 border-[#B88943] pl-3 text-[#B88943]'
        : 'text-[#38251F]'
    }`

  const scrollToSection = (id: string, sectionKey: 'home' | 'about' | 'gallery') => {
    setMenuOpen(false)
    setActiveHomeSection(sectionKey)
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
    <motion.header
      initial={reducedMotion ? false : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-500 ${
        scrolled
          ? 'border-[#EAD7BD] bg-[#FFF8F0]/92 py-2.5 shadow-[0_8px_32px_rgba(56,37,31,0.08)] backdrop-blur-md'
          : 'border-[#EAD7BD]/70 bg-[#FFF8F0]/75 py-3.5 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Left: Official Logo + Brand Name + Tagline */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B88943]"
          aria-label="Rose of Nile Home"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(184,137,67,0.28)_0%,transparent_70%)] blur-md transition-opacity duration-500 group-hover:opacity-100"
            />
            <RoseOfNileEmblem className="relative h-12 w-12 shrink-0 sm:h-14 sm:w-14" />
          </motion.div>
          <div className="flex flex-col">
            <span className="font-cinzel text-base font-medium tracking-[0.22em] text-[#38251F] sm:text-lg">
              {CONTACT_INFO.registeredName}
            </span>
            <span className="text-[9px] uppercase tracking-[0.26em] text-[#B88943]">
              {CONTACT_INFO.tagline}
            </span>
          </div>
        </Link>

        {/* Center: Primary Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => scrollToSection('sanctuary-hero', 'home')}
            aria-current={activeKey === 'home' ? 'page' : undefined}
            className={desktopLinkClass('home')}
          >
            HOME
          </button>
          <Link
            to="/services/beauty-rituals"
            aria-current={activeKey === 'rituals' ? 'page' : undefined}
            className={desktopLinkClass('rituals')}
          >
            RITUALS
          </Link>
          <Link
            to="/services/nail-art"
            aria-current={activeKey === 'nails' ? 'page' : undefined}
            className={desktopLinkClass('nails')}
          >
            NAILS
          </Link>
          <Link
            to="/services/pmu"
            aria-current={activeKey === 'pmu' ? 'page' : undefined}
            className={desktopLinkClass('pmu')}
          >
            LASHES &amp; PMU
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection('experience', 'about')}
            aria-current={activeKey === 'about' ? 'location' : undefined}
            className={desktopLinkClass('about')}
          >
            ABOUT
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('gallery', 'gallery')}
            aria-current={activeKey === 'gallery' ? 'location' : undefined}
            className={desktopLinkClass('gallery')}
          >
            GALLERY
          </button>
          <Link
            to="/contact"
            aria-current={activeKey === 'contact' ? 'page' : undefined}
            className={desktopLinkClass('contact')}
          >
            CONTACT
          </Link>
        </nav>

        {/* Right: Gold Rounded CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <motion.button
            type="button"
            whileHover={reducedMotion ? undefined : { y: -1 }}
            whileTap={reducedMotion ? undefined : { scale: 0.98 }}
            onClick={() => onOpenBooking()}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#B88943] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#FFF8F0] shadow-[0_8px_22px_rgba(184,137,67,0.3)] transition-colors duration-300 hover:bg-[#9D7234] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B88943]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gold-sheen transition-transform duration-700 group-hover:translate-x-full"
            />
            <Calendar className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10">BOOK YOUR RITUAL</span>
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="inline-flex items-center justify-center rounded-full border border-[#B88943]/45 bg-[#FFF8F0]/80 p-2 text-[#38251F] transition-colors hover:border-[#B88943] lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#EAD7BD] bg-[#FFF8F0]/98 px-6 pb-8 pt-4 backdrop-blur-lg lg:hidden"
          >
            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              <button
                type="button"
                onClick={() => scrollToSection('sanctuary-hero', 'home')}
                aria-current={activeKey === 'home' ? 'page' : undefined}
                className={mobileLinkClass('home')}
              >
                HOME
              </button>
              <Link
                to="/services/beauty-rituals"
                aria-current={activeKey === 'rituals' ? 'page' : undefined}
                className={mobileLinkClass('rituals')}
              >
                RITUALS
              </Link>
              <Link
                to="/services/nail-art"
                aria-current={activeKey === 'nails' ? 'page' : undefined}
                className={mobileLinkClass('nails')}
              >
                NAILS
              </Link>
              <Link
                to="/services/pmu"
                aria-current={activeKey === 'pmu' ? 'page' : undefined}
                className={mobileLinkClass('pmu')}
              >
                LASHES &amp; PMU
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection('experience', 'about')}
                aria-current={activeKey === 'about' ? 'location' : undefined}
                className={mobileLinkClass('about')}
              >
                ABOUT
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('gallery', 'gallery')}
                aria-current={activeKey === 'gallery' ? 'location' : undefined}
                className={mobileLinkClass('gallery')}
              >
                GALLERY
              </button>
              <Link
                to="/contact"
                aria-current={activeKey === 'contact' ? 'page' : undefined}
                className={mobileLinkClass('contact')}
              >
                CONTACT
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenBooking()
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#B88943] py-3 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#FFF8F0]"
              >
                <Calendar className="h-3.5 w-3.5" />
                BOOK YOUR RITUAL
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
