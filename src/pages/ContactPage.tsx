import React, { useEffect } from 'react'
import { ContactSection } from '../components/ContactSection'

export const ContactPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    document.title = 'Contact & Location | Rose of Nile — Indiranagar, Bengaluru'
  }, [])

  return (
    <main className="bg-site-gradient pt-16 text-obsidian">
      <ContactSection />
    </main>
  )
}
