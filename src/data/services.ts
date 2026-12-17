import nailArtGal1 from '../images/service-gallery/rose-of-nile-obsidian-tortoiseshell-gel-nails-indiranagar.webp'
import nailArtGal2 from '../images/service-gallery/rose-of-nile-sculpted-gel-nail-extensions-indiranagar.webp'
import nailArtGal3 from '../images/service-gallery/rose-of-nile-sheer-blush-fine-line-nail-art-indiranagar.webp'
import nailArtGal4 from '../images/service-gallery/rose-of-nile-precision-nail-shaping-manicure-indiranagar.webp'
import sculptedFloralNailsImg from '../images/nail-art/rose-of-nile-sculpted-floral-pearl-nails-indiranagar.webp'
import nailArtGal6 from '../images/service-gallery/rose-of-nile-shimmer-top-coat-nail-art-indiranagar.webp'
import ritualGal1 from '../images/service-gallery/rose-of-nile-botanical-brass-bowl-foot-soak-bengaluru.webp'
import ritualGal2 from '../images/service-gallery/rose-of-nile-restorative-hand-ritual-indiranagar.webp'
import ritualGal3 from '../images/service-gallery/rose-of-nile-luxury-pedicure-foot-care-bengaluru.webp'
import ritualGal4 from '../images/service-gallery/rose-of-nile-classic-manicure-nail-care-indiranagar.webp'
import ritualGal5 from '../images/service-gallery/rose-of-nile-botanical-cuticle-oil-ritual-indiranagar.webp'
import ritualGal6 from '../images/service-gallery/rose-of-nile-candlelit-manicure-pedicure-lounge-bengaluru.webp'
import pmuGal1 from '../images/service-gallery/rose-of-nile-precision-brow-pigmentation-bengaluru.webp'
import pmuGal2 from '../images/service-gallery/rose-of-nile-lash-brow-detailing-indiranagar.webp'
import pmuGal3 from '../images/service-gallery/rose-of-nile-lash-extensions-placement-indiranagar.webp'
import pmuGal4 from '../images/service-gallery/rose-of-nile-brow-contouring-symmetry-bengaluru.webp'
import pmuGal5 from '../images/service-gallery/rose-of-nile-brow-mapping-pmu-consultation-bengaluru.webp'
import pmuGal6 from '../images/service-gallery/rose-of-nile-velvet-rose-lip-blush-pmu-bengaluru.webp'

export interface ServiceStep {
  step: string
  title: string
  detail: string
}

export interface ServiceFaq {
  question: string
  answer: string
}

export interface ServiceGalleryItem {
  id: string
  title: string
  caption: string
  tone: 'obsidian' | 'sandstone' | 'burgundy' | 'rose' | 'ivory'
  imageUrl?: string
}

export interface ServiceCategory {
  id: string
  number: string
  slug: 'nail-art' | 'beauty-rituals' | 'pmu'
  title: string
  shortTitle: string
  eyebrow: string
  ctaLabel: string
  tagline: string
  description: string
  heroSummary: string
  accentColor: string
  heroTheme: 'brush' | 'lotus' | 'arch'
  subServices: string[]
  includes: string[]
  steps: ServiceStep[]
  durationPlaceholder: string
  pricePlaceholder: string
  careRecommendations: string[]
  faqs: ServiceFaq[]
  gallery: ServiceGalleryItem[]
  seoTitle: string
  seoDescription: string
}

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'nail-art',
    number: '01',
    slug: 'nail-art',
    title: 'NAILS',
    shortTitle: 'Nails',
    eyebrow: '01 · BESPOKE NAIL ARTISTRY',
    ctaLabel: 'View Our Artistry',
    tagline: 'From understated refinement to high-fashion statement sets.',
    description:
      'Bespoke nail artistry ranging from understated refinement to high-fashion statement sets, tailored to your style, nail condition and lifestyle.',
    heroSummary:
      'From Russian manicure, classic and gel manicure, gel polish and builder gel/BIAB to soft-gel, gel and acrylic extensions, custom nail art, cat-eye, chrome, 3D nail art, Swarovski/Preciosa crystal embellishments, refills, repairs and safe removal in Indiranagar.',
    accentColor: '#D5AD68',
    heroTheme: 'brush',
    subServices: [
      'Russian manicure',
      'Classic and gel manicure',
      'Gel polish',
      'Builder gel/BIAB',
      'Soft-gel, gel and acrylic extensions',
      'Custom nail art',
      'Cat-eye, chrome and 3D nail art',
      'Swarovski/Preciosa crystal embellishments',
      'Refills, repairs and safe removal',
    ],
    includes: [
      'Personalised consultation on nail condition, style and lifestyle',
      'Russian, classic or gel manicure preparation ([TO CONFIRM])',
      'Gel polish, builder gel/BIAB or soft-gel/gel/acrylic extensions where selected',
      'Custom nail art, cat-eye, chrome, 3D nail art or Swarovski/Preciosa crystal embellishments',
      'Refills, repairs, safe removal and aftercare guidance ([TO CONFIRM])',
    ],
    steps: [
      {
        step: 'I',
        title: 'Consultation & Suitability',
        detail:
          'Reviewing your preferred length, style, nail condition and lifestyle. Detailed protocol: [TO CONFIRM].',
      },
      {
        step: 'II',
        title: 'Preparation & Hygiene',
        detail:
          'Gentle preparation and disciplined hygiene steps prior to colour or structure. Protocol: [TO CONFIRM].',
      },
      {
        step: 'III',
        title: 'Structure & Custom Artistry',
        detail:
          'Russian, classic or gel manicure, gel polish, builder gel/BIAB, extensions, cat-eye, chrome, 3D nail art, crystal embellishments, refills or repairs.',
      },
      {
        step: 'IV',
        title: 'Finish & Aftercare',
        detail:
          'Final inspection and aftercare instructions. Approved aftercare notes: [TO CONFIRM].',
      },
    ],
    durationPlaceholder: '[TO CONFIRM]',
    pricePlaceholder: '[TO CONFIRM]',
    careRecommendations: [
      'Approved nail aftercare recommendations: [TO CONFIRM].',
      'Infill and maintenance schedule: [TO CONFIRM].',
      'Please let our team know in advance if existing extensions require removal.',
    ],
    faqs: [
      {
        question: 'Can I share a reference image for custom nail art?',
        answer:
          'Yes. You can mention your reference details in the booking form or share inspiration directly on WhatsApp (+91 87926 26655).',
      },
      {
        question: 'What services are available under Nails?',
        answer:
          'Russian manicure, classic and gel manicure, gel polish, builder gel/BIAB, soft-gel, gel and acrylic extensions, custom nail art, cat-eye, chrome and 3D nail art, Swarovski/Preciosa crystal embellishments, and refills, repairs and safe removal.',
      },
      {
        question: 'What are the prices and appointment durations?',
        answer:
          'Final starting prices and service durations are [TO CONFIRM]. Our team confirms applicable estimates on WhatsApp before your appointment.',
      },
    ],
    gallery: [
      {
        id: 'na-1',
        title: 'Dark Lacquer & Gold Detail',
        caption: 'Editorial nail artistry study at Rose of Nile Indiranagar',
        tone: 'obsidian',
        imageUrl: nailArtGal1,
      },
      {
        id: 'na-2',
        title: 'Sculpted Almond Finish',
        caption: 'Structured nail extension and brushwork study',
        tone: 'ivory',
        imageUrl: nailArtGal2,
      },
      {
        id: 'na-3',
        title: 'Sheer Ivory Botanicals',
        caption: 'Fine-line nail art over a soft blush-ivory finish',
        tone: 'rose',
        imageUrl: nailArtGal3,
      },
      {
        id: 'na-4',
        title: 'Precision Shaping & Prep',
        caption: 'Detailed nail shaping and preparation study',
        tone: 'ivory',
        imageUrl: nailArtGal4,
      },
      {
        id: 'na-5',
        title: 'Sculpted Floral & Pearl Set',
        caption: 'Almond extensions with 3D florals, pearl accents, and fine gold relief',
        tone: 'rose',
        imageUrl: sculptedFloralNailsImg,
      },
      {
        id: 'na-6',
        title: 'Studio Gloss Finish',
        caption: 'High-gloss finishing study at the manicure table',
        tone: 'ivory',
        imageUrl: nailArtGal6,
      },
    ],
    seoTitle: 'Nail Extensions in Indiranagar | Rose of Nile',
    seoDescription:
      'Visit our premium nail salon in Indiranagar for manicure, gel polish, BIAB, nail extensions in Indiranagar and bespoke nail art.',
  },
  {
    id: 'beauty-rituals',
    number: '02',
    slug: 'beauty-rituals',
    title: 'RITUALS',
    shortTitle: 'Rituals',
    eyebrow: '02 · MANICURE & PEDICURE RITUALS',
    ctaLabel: 'Explore Our Services',
    tagline: 'Manicure and pedicure rituals crafted with sensorial care.',
    description:
      'A curated collection of restorative manicure and pedicure rituals combining professional hand and foot care with sensorial ingredients and a calm, luxurious experience.',
    heroSummary:
      'Featuring the Clean Ritual, Coffee & Cocoa Butter Ritual, Clay Detox Ritual, Royal Egyptian Ritual, gel pedicure, and pedicure nail art and premium add-ons—alongside manicure and pedicure care.',
    accentColor: '#C5A078',
    heroTheme: 'lotus',
    subServices: [
      'Clean Ritual',
      'Coffee & Cocoa Butter Ritual',
      'Clay Detox Ritual',
      'Royal Egyptian Ritual',
      'Gel pedicure',
      'Pedicure nail art and premium add-ons',
    ],
    includes: [
      'Consultation to match your manicure or pedicure ritual to your hand and foot care needs',
      'Disciplined hygiene and professional nail, cuticle and skin preparation ([TO CONFIRM])',
      'Sensorial care across Clean, Coffee & Cocoa Butter, Clay Detox and Royal Egyptian rituals',
      'Gel pedicure, pedicure nail art and premium add-ons upon request',
      'Aftercare guidance ([TO CONFIRM])',
    ],
    steps: [
      {
        step: 'I',
        title: 'Ritual Selection & Consultation',
        detail:
          'Choosing Clean, Coffee & Cocoa Butter, Clay Detox, or Royal Egyptian rituals across manicure and pedicure. Protocol: [TO CONFIRM].',
      },
      {
        step: 'II',
        title: 'Professional Hand & Foot Care',
        detail:
          'Cleansing, grooming and preparation with disciplined hygiene protocols ([TO CONFIRM]).',
      },
      {
        step: 'III',
        title: 'Sensorial Ritual',
        detail:
          'Ritual-specific sensorial ingredients and restorative hand and foot care in a calm lounge setting.',
      },
      {
        step: 'IV',
        title: 'Finish & Premium Add-Ons',
        detail:
          'Gel pedicure, pedicure nail art and premium add-ons. Aftercare guidance: [TO CONFIRM].',
      },
    ],
    durationPlaceholder: '[TO CONFIRM]',
    pricePlaceholder: '[TO CONFIRM]',
    careRecommendations: [
      'Approved manicure and pedicure ritual aftercare guidance: [TO CONFIRM].',
      'Recommended ritual interval: [TO CONFIRM].',
      'Please inform our team ahead of time if existing gel removal is needed.',
    ],
    faqs: [
      {
        question: 'Are both manicure and pedicure rituals included?',
        answer:
          'Yes. Our Rituals cover manicure and foot rituals including the Clean Ritual, Coffee & Cocoa Butter Ritual, Clay Detox Ritual, Royal Egyptian Ritual, gel pedicure, and pedicure nail art and premium add-ons.',
      },
      {
        question: 'Can I include gel pedicure, nail art or premium add-ons?',
        answer:
          'Yes. Gel pedicure, pedicure nail art and premium add-ons can be requested when booking via WhatsApp (+91 87926 26655) or the enquiry form.',
      },
      {
        question: 'What are the durations and starting prices?',
        answer:
          'Exact durations and starting prices are [TO CONFIRM] and will be confirmed prior to booking.',
      },
    ],
    gallery: [
      {
        id: 'br-1',
        title: 'Warm Botanical Soak',
        caption: 'Hammered brass vessel immersion at the Rose of Nile pedicure lounge',
        tone: 'sandstone',
        imageUrl: ritualGal1,
      },
      {
        id: 'br-2',
        title: 'Unhurried Sanctuary Care',
        caption: 'Calm, attentive care inside the Indiranagar studio',
        tone: 'ivory',
        imageUrl: ritualGal2,
      },
      {
        id: 'br-3',
        title: 'Pedicure Care Preparation',
        caption: 'Hygienic foot grooming and pedicure preparation',
        tone: 'burgundy',
        imageUrl: ritualGal3,
      },
      {
        id: 'br-4',
        title: 'Nail Shaping & Refinement',
        caption: 'Detail-focused nail shaping in a tranquil setting',
        tone: 'ivory',
        imageUrl: ritualGal4,
      },
      {
        id: 'br-5',
        title: 'Sensorial Oils & Textures',
        caption: 'Curated botanical oils prepared for restorative rituals',
        tone: 'sandstone',
        imageUrl: ritualGal5,
      },
      {
        id: 'br-6',
        title: 'Candlelit Lounge Prep',
        caption: 'Fresh linens and calm lighting awaiting each guest',
        tone: 'burgundy',
        imageUrl: ritualGal6,
      },
    ],
    seoTitle: 'Manicure & Luxury Pedicure in Bengaluru | Rose of Nile',
    seoDescription:
      'Experience manicure and luxury pedicure in Bengaluru with Clean, Coffee & Cocoa Butter, Clay Detox and Royal Egyptian rituals.',
  },
  {
    id: 'pmu',
    number: '03',
    slug: 'pmu',
    title: 'LASHES & PMU',
    shortTitle: 'Lashes & PMU',
    eyebrow: '03 · LASHES & PERMANENT MAKEUP',
    ctaLabel: 'Explore Our Services',
    tagline: 'Refined lash artistry and consultation-led permanent makeup.',
    description:
      'Refined lash enhancements designed around eye shape and comfort, alongside precision-led permanent makeup with consultation-led planning and clear aftercare.',
    heroSummary:
      'Lashes cover Classic, Hybrid, Volume, refills and safe removal. Permanent Makeup covers brows, lips, permanent eyeliner/lash-line enhancement, scalp micropigmentation, and scar and symmetry camouflage. Launch availability: [TO CONFIRM].',
    accentColor: '#D8A09B',
    heroTheme: 'arch',
    subServices: [
      'Lashes: Classic, Hybrid, Volume, Refills & Safe Removal',
      'PMU: Brows, Lips & Eyeliner / Lash-Line Enhancement',
      'PMU: Scalp Micropigmentation',
      'PMU: Scar & Symmetry Camouflage',
    ],
    includes: [
      'Eye shape, comfort and facial symmetry consultation',
      'Realistic expectations distinguishing fresh results from healed results',
      'Suitability, medical conditions and contraindications screening',
      'Lash or PMU session planning (launch availability: [TO CONFIRM])',
      'Clear written aftercare guidance ([TO CONFIRM])',
    ],
    steps: [
      {
        step: 'I',
        title: 'Consultation & Suitability',
        detail:
          'Reviewing eye shape, symmetry, medical conditions, contraindications and realistic expectations.',
      },
      {
        step: 'II',
        title: 'Mapping & Definition Plan',
        detail:
          'Planning lash curl/definition or PMU shape and tone before work begins. Protocol: [TO CONFIRM].',
      },
      {
        step: 'III',
        title: 'Precision Artistry',
        detail:
          'Lash application or precision-led PMU performed under disciplined hygiene protocols ([TO CONFIRM]).',
      },
      {
        step: 'IV',
        title: 'Clear Aftercare & Follow-Up',
        detail:
          'Understanding healing timelines and aftercare requirements. Approved guide: [TO CONFIRM].',
      },
    ],
    durationPlaceholder: '[TO CONFIRM]',
    pricePlaceholder: '[TO CONFIRM]',
    careRecommendations: [
      'Approved lash and PMU aftercare instructions: [TO CONFIRM].',
      'PMU fresh results differ from healed results; healing timeline details: [TO CONFIRM].',
      'Please inform our team of any previous PMU or lash extensions when enquiring.',
    ],
    faqs: [
      {
        question: 'Which Lash and Permanent Makeup services are planned?',
        answer:
          'Lashes include Classic, Hybrid, Volume, refills and safe removal. Permanent Makeup includes brows, lips, permanent eyeliner/lash-line enhancement, scalp micropigmentation, and scar and symmetry camouflage.',
      },
      {
        question: 'Are Lashes and Permanent Makeup available on opening day?',
        answer:
          'Launch availability for Lashes and Permanent Makeup is [TO CONFIRM]. Only launch-ready services will be enabled for direct booking.',
      },
      {
        question: 'Is a consultation included for Permanent Makeup?',
        answer:
          'Yes. PMU is consultation-led, covering suitability, contraindications, realistic healed expectations and clear aftercare.',
      },
    ],
    gallery: [
      {
        id: 'pmu-1',
        title: 'Symmetry & Brow Planning Study',
        caption: 'Precision brow mapping and consultation study at Rose of Nile',
        tone: 'rose',
        imageUrl: pmuGal1,
      },
      {
        id: 'pmu-2',
        title: 'Fine Brow Stroke Study',
        caption: 'Controlled pigment placement study in a private suite',
        tone: 'sandstone',
        imageUrl: pmuGal2,
      },
      {
        id: 'pmu-3',
        title: 'Lash & Lash-Line Study',
        caption: 'Delicate eye definition and lash enhancement study',
        tone: 'sandstone',
        imageUrl: pmuGal3,
      },
      {
        id: 'pmu-4',
        title: 'Brow Mapping & Balance',
        caption: 'Symmetry planning prior to pigment selection',
        tone: 'rose',
        imageUrl: pmuGal4,
      },
      {
        id: 'pmu-5',
        title: 'Private Consultation Ritual',
        caption: 'Calm one-on-one assessment of undertone and comfort',
        tone: 'obsidian',
        imageUrl: pmuGal5,
      },
      {
        id: 'pmu-6',
        title: 'Soft Lip Tone Study',
        caption: 'Balanced dusty-rose lip tint study',
        tone: 'sandstone',
        imageUrl: pmuGal6,
      },
    ],
    seoTitle: 'Lashes & Permanent Makeup in Bengaluru | Rose of Nile',
    seoDescription:
      'Explore lash extensions in Indiranagar and consultation-led permanent makeup in Bengaluru—brows, lips, lash line and scalp artistry.',
  },
]

export function getServiceBySlug(slug?: string): ServiceCategory | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug)
}
