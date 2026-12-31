import React, { Suspense, lazy, useEffect } from 'react'
import { HeroSanctuary } from '../components/HeroSanctuary'
import { ServiceCategory } from '../data/services'
import { updatePageSeo } from '../data/contact'

const ServicesSection = lazy(() =>
  import('../components/ServicesSection').then((mod) => ({ default: mod.ServicesSection }))
)
const BrandStorySection = lazy(() =>
  import('../components/BrandStorySection').then((mod) => ({ default: mod.BrandStorySection }))
)
const GallerySection = lazy(() =>
  import('../components/GallerySection').then((mod) => ({ default: mod.GallerySection }))
)

interface HomePageProps {
  onOpenBooking: (defaultService?: string) => void
  onSelectService: (service: ServiceCategory) => void
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenBooking, onSelectService }) => {
  useEffect(() => {
    updatePageSeo(
      'Rose of Nile | Premium Nail Salon in Indiranagar',
      'Egyptian-inspired beauty sanctuary for bespoke nails, nail extensions in Indiranagar, luxury pedicure in Bengaluru, lashes & PMU.',
      '/'
    )
  }, [])

  return (
    <main>
      <HeroSanctuary onOpenBooking={() => onOpenBooking()} />
      <Suspense fallback={null}>
        <ServicesSection onSelectService={onSelectService} />
        <BrandStorySection />
        <GallerySection />
      </Suspense>
    </main>
  )
}
