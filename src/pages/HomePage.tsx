import React, { useEffect } from 'react'
import { HeroSanctuary } from '../components/HeroSanctuary'
import { ServicesSection } from '../components/ServicesSection'
import { BrandStorySection } from '../components/BrandStorySection'
import { GallerySection } from '../components/GallerySection'
import { ServiceCategory } from '../data/services'

interface HomePageProps {
  onOpenBooking: (defaultService?: string) => void
  onSelectService: (service: ServiceCategory) => void
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenBooking, onSelectService }) => {
  useEffect(() => {
    document.title =
      'Rose of Nile | Luxury Nail Art, Beauty Rituals & PMU in Indiranagar, Bengaluru'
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
