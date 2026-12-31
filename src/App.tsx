import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'
import { CinematicIntro } from './components/CinematicIntro'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'
import type { ServiceCategory } from './data/services'
import { useReducedMotion } from './hooks/useReducedMotion'
import heroBgImg from './images/rose-of-nile-beauty-sanctuary-hero-indiranagar-bengaluru.webp'
import heroBgMobileImg from './images/rose-of-nile-beauty-sanctuary-hero-indiranagar-bengaluru-mobile.webp'

const Footer = lazy(() =>
  import('./components/Footer').then((mod) => ({ default: mod.Footer }))
)
const BookingModal = lazy(() =>
  import('./components/BookingModal').then((mod) => ({ default: mod.BookingModal }))
)
const ServiceTransitionOverlay = lazy(() =>
  import('./components/ServiceTransitionOverlay').then((mod) => ({
    default: mod.ServiceTransitionOverlay,
  }))
)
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

  // Warm only the appropriately sized hero background image once mounted
  useEffect(() => {
    const heroImg = new Image()
    heroImg.src = window.innerWidth < 1024 ? heroBgMobileImg : heroBgImg
  }, [])

  useEffect(() => {
    if (reducedMotion || !introDone) return
    let cancelled = false
    let cleanup: (() => void) | undefined

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      const lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        autoRaf: true,
      })

      cleanup = () => {
        lenis.destroy()
      }
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [reducedMotion, introDone])

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem('ron_intro_seen', 'true')
    setIntroDone(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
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
          <div className="flex min-h-screen items-center justify-center bg-ivory text-xs uppercase tracking-[0.28em] text-[#86571D]">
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

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {bookingOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={bookingOpen}
            defaultService={bookingService}
            onClose={() => setBookingOpen(false)}
          />
        </Suspense>
      )}

      {transitionService && (
        <Suspense fallback={null}>
          <ServiceTransitionOverlay
            service={transitionService}
            onMidpoint={handleTransitionMidpoint}
            onFinish={handleTransitionFinish}
          />
        </Suspense>
      )}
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
