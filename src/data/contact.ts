declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export const CONTACT_INFO = {
  brandName: 'Rose of Nile',
  registeredName: 'ROSE OF NILE',
  tagline: 'NAILS · BEAUTY · RITUALS',
  location: 'Indiranagar, Bengaluru',
  addressPlaceholder:
    "No. 553, 9th 'A' Main, East Side, 1st Stage, Indiranagar, Bengaluru – 560038 (First Floor)",
  phonePlaceholder: '+91 87926 26655',
  phoneHref: 'tel:+918792626655',
  whatsappNumberPlaceholder: '918792626655',
  whatsappDisplayPlaceholder: '+91 87926 26655',
  emailPlaceholder: 'info.roseofnile@gmail.com',
  emailHref: 'mailto:info.roseofnile@gmail.com',
  instagramPlaceholder: '@roseofnile.in',
  instagramUrl: 'https://www.instagram.com/roseofnile.in/',
  website: 'roseofnile.com',
  websiteUrl: 'https://roseofnile.com',
  hoursPlaceholder: '11:00 AM – 9:00 PM',
  weeklyClosingDay: '[TO CONFIRM]',
  mapsEmbedPlaceholder:
    "No. 553, 9th 'A' Main, East Side, 1st Stage, Indiranagar, Bengaluru – 560038 (First Floor)",
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d201.86245561141752!2d77.63780682262039!3d12.97768067706319!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1797528570847!5m2!1sen!2sin',
  mapsLinkUrl: 'https://maps.google.com/?q=12.97768067706319,77.63780682262039',
  cancellationPolicy: '[TO CONFIRM]',
  lateArrivalPolicy: '[TO CONFIRM]',
  advancePaymentPolicy: '[TO CONFIRM]',
  bookingConfirmationNote:
    'Submitting a request does not automatically confirm an appointment. Our team will verify availability and any applicable advance before confirming by WhatsApp.',
}

export const BRAND_COPY = {
  heroLine:
    'An Egyptian-inspired beauty sanctuary for bespoke nails, indulgent foot rituals and refined lash and PMU artistry—crafted with precision in Indiranagar.',
  aboutStatement:
    'Rose of Nile is a premium, Egyptian-inspired beauty sanctuary in Indiranagar, created for guests who value artistry, precision and an elevated experience. Every detail—from the ambience and consultation to the finish and aftercare—transforms beauty appointments into modern rituals.',
  pillars: [
    {
      label: 'BESPOKE ARTISTRY',
      text: 'Exceptional artistry with premium, detail-focused finishes across nails, foot rituals, lashes and PMU.',
    },
    {
      label: 'PERSONALISED JOURNEY',
      text: 'A personalised consultation and service journey for every guest, in a warm, unhurried atmosphere.',
    },
    {
      label: 'IMPECCABLE HYGIENE',
      text: 'Impeccable hygiene, disciplined protocols and professional care at every step.',
    },
  ],
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappNumberPlaceholder}?text=${encodeURIComponent(message)}`
}

export function trackWhatsAppClick(locationLabel: string, service?: string): void {
  if (typeof window === 'undefined') return
  const payload = {
    event_category: 'engagement',
    event_label: locationLabel,
    service: service || 'general',
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'click_to_whatsapp', payload)
  }
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', 'WhatsAppClick', payload)
  }
}

export function updatePageSeo(title: string, description: string, canonicalPath = '/'): void {
  if (typeof document === 'undefined') return
  document.title = title
  const metaDesc = document.querySelector('meta[name="description"]')
  if (metaDesc) metaDesc.setAttribute('content', description)
  const ogTitle = document.querySelector('meta[property="og:title"]')
  if (ogTitle) ogTitle.setAttribute('content', title)
  const ogDesc = document.querySelector('meta[property="og:description"]')
  if (ogDesc) ogDesc.setAttribute('content', description)
  const twitterTitle = document.querySelector('meta[name="twitter:title"]')
  if (twitterTitle) twitterTitle.setAttribute('content', title)
  const twitterDesc = document.querySelector('meta[name="twitter:description"]')
  if (twitterDesc) twitterDesc.setAttribute('content', description)
  const canonicalUrl = `${CONTACT_INFO.websiteUrl}${canonicalPath}`
  const ogUrl = document.querySelector('meta[property="og:url"]')
  if (ogUrl) ogUrl.setAttribute('content', canonicalUrl)
  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical) canonical.setAttribute('href', canonicalUrl)
}
