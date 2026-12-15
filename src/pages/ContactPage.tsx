import React, { useEffect } from 'react'
import { ContactSection } from '../components/ContactSection'
import { updatePageSeo } from '../data/contact'

export const ContactPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    updatePageSeo(
      'Contact Rose of Nile | Indiranagar, Bengaluru',
      'Visit Rose of Nile at No. 553, 9th A Main, Indiranagar, Bengaluru 560038. Open 11:00 AM – 9:00 PM. Call or WhatsApp +91 87926 26655.',
      '/contact'
    )
  }, [])

  return (
    <main className="bg-site-gradient pt-16 text-obsidian">
      <ContactSection />
    </main>
  )
}
