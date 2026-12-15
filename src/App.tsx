import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CinematicIntro } from './components/CinematicIntro'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { BookingModal } from './components/BookingModal'
import { ServiceTransitionOverlay } from './components/ServiceTransitionOverlay'
import { HomePage } from './pages/HomePage'
import { ServiceCategory } from './data/services'
import { useReducedMotion } from './hooks/useReducedMotion'
import heroBgImg from './images/rose-of-nile-beauty-sanctuary-hero-indiranagar-bengaluru.webp'
import goldenThroneImg from './images/rose-of-nile-egyptian-sanctuary-interior-inspiration-bengaluru.webp'
import nailPlainImg from './images/nail-art/rose-of-nile-natural-nail-prep-indiranagar.webp'
import nailArtImg from './images/nail-art/rose-of-nile-bespoke-nail-art-indiranagar.webp'
import pmuBeforeImg from './images/PMU/rose-of-nile-natural-brow-lip-consultation-bengaluru.webp'
import pmuAfterImg from './images/PMU/rose-of-nile-permanent-makeup-definition-study-bengaluru.webp'

gsap.registerPlugin(ScrollTrigger)

const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((mod) => ({ default: mod.ServiceDetailPage }))
)
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((mod) => ({ default: mod.ContactPage }))
)

const AppShell: React.FC = () => {
  const navigate = useNavigate()
  const reducedMotion = useReducedMotion()

  const [introDone, setIntroDone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return sessionStorage.getItem('ron_intro_seen') === 'true'
  })
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingService, setBookingService] = useState<string>('Nails')
  const [transitionService, setTransitionService] = useState<ServiceCategory | null>(null)

  // Warm critical hero image during intro, then idle-preload secondary route heroes
  useEffect(() => {
    const heroImg = new Image()
    heroImg.src = heroBgImg

    if (!introDone) return
    const warmSecondary = () => {
      ;[goldenThroneImg, nailPlainImg, nailArtImg, pmuBeforeImg, pmuAfterImg].forEach((src) => {
        const img = new Image()
        img.decoding = 'async'
        img.src = src
      })
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(warmSecondary, { timeout: 2000 })
      return () => win.cancelIdleCallback?.(id)
    }
    const timer = window.setTimeout(warmSecondary, 400)
    return () => window.clearTimeout(timer)
  }, [introDone])

  useEffect(() => {
    if (reducedMotion || !introDone) return
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [reducedMotion, introDone])

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem('ron_intro_seen', 'true')
    setIntroDone(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
    setTimeout(() => ScrollTrigger.refresh(), 50)
  }, [])

  const handleOpenBooking = useCallback((defaultService?: string) => {
    if (defaultService) setBookingService(defaultService)
    setBookingOpen(true)
  }, [])

  const handleSelectService = useCallback((service: ServiceCategory) => {
    setTransitionService(service)
  }, [])

  const handleTransitionMidpoint = useCallback(
    (slug: ServiceCategory['slug']) => {
      navigate(`/services/${slug}`)
    },
    [navigate]
  )

  const handleTransitionFinish = useCallback(() => {
    setTransitionService(null)
  }, [])

  return (
    <div className="min-h-screen bg-ivory text-obsidian">
      {!introDone && <CinematicIntro onComplete={handleIntroComplete} />}

      <Navbar onOpenBooking={handleOpenBooking} />

      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-ivory text-xs uppercase tracking-[0.28em] text-brass">
            Entering Sanctuary...
          </div>
        }
      >
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenBooking={handleOpenBooking}
                onSelectService={handleSelectService}
              />
            }
          />
          <Route
            path="/services/:slug"
            element={<ServiceDetailPage onOpenBooking={handleOpenBooking} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="*"
            element={
              <HomePage
                onOpenBooking={handleOpenBooking}
                onSelectService={handleSelectService}
              />
            }
          />
        </Routes>
      </Suspense>

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        defaultService={bookingService}
        onClose={() => setBookingOpen(false)}
      />

      <ServiceTransitionOverlay
        service={transitionService}
        onMidpoint={handleTransitionMidpoint}
        onFinish={handleTransitionFinish}
      />
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
