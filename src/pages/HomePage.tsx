import React, { useEffect } from 'react'
import { HeroSanctuary } from '../components/HeroSanctuary'
import { ServicesSection } from '../components/ServicesSection'
import { BrandStorySection } from '../components/BrandStorySection'
import { GallerySection } from '../components/GallerySection'
import { ServiceCategory } from '../data/services'
import { updatePageSeo } from '../data/contact'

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
      <ServicesSection onSelectService={onSelectService} />
      <BrandStorySection />
      <GallerySection />
    </main>
  )
}
