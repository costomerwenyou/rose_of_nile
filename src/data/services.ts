import nailArtGal1 from '../images/service-gallery/nail-art-1.webp'
import nailArtGal2 from '../images/service-gallery/nail-art-2.webp'
import nailArtGal3 from '../images/service-gallery/nail-art-3.webp'
import nailArtGal4 from '../images/service-gallery/nail-art-4.webp'
import nailArtGal5 from '../images/service-gallery/nail-art-5.webp'
import nailArtGal6 from '../images/service-gallery/nail-art-6.webp'
import ritualGal1 from '../images/service-gallery/ritual-1.webp'
import ritualGal2 from '../images/service-gallery/ritual-2.webp'
import ritualGal3 from '../images/service-gallery/ritual-3.webp'
import ritualGal4 from '../images/service-gallery/ritual-4.webp'
import ritualGal5 from '../images/service-gallery/ritual-5.webp'
import ritualGal6 from '../images/service-gallery/ritual-6.webp'
import pmuGal1 from '../images/service-gallery/pmu-1.webp'
import pmuGal2 from '../images/service-gallery/pmu-2.webp'
import pmuGal3 from '../images/service-gallery/pmu-3.webp'
import pmuGal4 from '../images/service-gallery/pmu-4.webp'
import pmuGal5 from '../images/service-gallery/pmu-5.webp'
import pmuGal6 from '../images/service-gallery/pmu-6.webp'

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
    title: 'NAIL ART',
    shortTitle: 'Nail Art',
    eyebrow: '01 · BESPOKE ADORNMENT',
    ctaLabel: 'DISCOVER NAIL ART',
    tagline: 'Sculptural craftsmanship in jewel tones, gold leaf, and contemporary minimalism.',
    description:
      'Bespoke nail artistry inspired by elegance, individuality, and the timeless beauty of adornment.',
    heroSummary:
      'Every set is composed as miniature jewelry—combining structured gel architecture, hand-painted Egyptian-inspired gold detailing, and curated jewel-toned pigments.',
    accentColor: '#D5AD68',
    heroTheme: 'brush',
    subServices: [
      'Custom Hand-Painted Nail Art',
      '24K Gold Foil & Relief Detailing',
      'Structured Builder Gel & Extensions',
      'Minimalist Editorial French & Aura Finishes',
    ],
    includes: [
      'Personal design & colour palette consultation',
      'Precision Russian-style cuticle refinement',
      'Structured strengthening base & sculptural shaping',
      'Hand-crafted nail art with sealed high-gloss or velvet matte finish',
      'Nourishing rosehip & botanical oil ritual',
    ],
    steps: [
      {
        step: 'I',
        title: 'Design & Silhouette Consultation',
        detail:
          'Select nail length, architectural shape, and bespoke motifs tailored to your personal style or occasion.',
      },
      {
        step: 'II',
        title: 'Canvas Preparation',
        detail:
          'Gentle cuticle refinement and nail plate balancing to ensure clean contours and lasting adhesion.',
      },
      {
        step: 'III',
        title: 'Sculptural Layering & Artistry',
        detail:
          'Precision builder gel structure followed by multi-layered pigment, metallic foil, or fine-line brushwork.',
      },
      {
        step: 'IV',
        title: 'Seal & Botanical Finish',
        detail:
          'UV-cured protective top coat and warm aromatic hand oil massage.',
      },
    ],
    durationPlaceholder: '[Duration Placeholder — e.g., 75 to 120 minutes depending on artistry]',
    pricePlaceholder: '[Price Placeholder — Custom quote upon consultation]',
    careRecommendations: [
      'Apply nourishing cuticle oil nightly to preserve flexibility and gloss.',
      'Wear protective gloves during prolonged water exposure or household care.',
      'Return for professional soak-off or infill every 3–4 weeks to protect natural nail health.',
    ],
    faqs: [
      {
        question: 'Can I bring my own inspiration or custom jewellery reference?',
        answer:
          'Yes. Our nail artists translate editorial references, textiles, and fine jewellery motifs into bespoke nail compositions.',
      },
      {
        question: 'Do you offer both minimalist and statement nail art?',
        answer:
          'Every ritual is tailored—from sheer warm-ivory micro-French accents to intricate gold relief and jewel-toned designs.',
      },
      {
        question: 'How should I prepare before my appointment?',
        answer:
          '[Preparation Note Placeholder — Please let us know in advance if existing gel or extensions require removal.]',
      },
    ],
    gallery: [
      {
        id: 'na-1',
        title: 'Obsidian Tortoiseshell & Gold',
        caption: 'High-gloss espresso and gold-flecked tortoiseshell finish paired with sculpted jewelry accents',
        tone: 'obsidian',
        imageUrl: nailArtGal1,
      },
      {
        id: 'na-2',
        title: 'Sculpted Almond Extensions',
        caption: 'Fine architectural gel overlay and brush detailing for graceful tapered silhouettes',
        tone: 'ivory',
        imageUrl: nailArtGal2,
      },
      {
        id: 'na-3',
        title: 'Sheer Ivory Botanicals',
        caption: 'Delicate hand-drawn line art over a luminous sheer blush-ivory nail bed',
        tone: 'rose',
        imageUrl: nailArtGal3,
      },
      {
        id: 'na-4',
        title: 'Precision Contour & Filing',
        caption: 'Balanced apex shaping and gentle surface refinement prior to bespoke lacquer',
        tone: 'ivory',
        imageUrl: nailArtGal4,
      },
      {
        id: 'na-5',
        title: 'Desert Rose Glaze',
        caption: 'Soft rose-quartz shades layered for an understated everyday sanctuary finish',
        tone: 'rose',
        imageUrl: nailArtGal5,
      },
      {
        id: 'na-6',
        title: 'Marble Studio Gloss',
        caption: 'Mirror-shine top coat application on a calm stone manicure table',
        tone: 'ivory',
        imageUrl: nailArtGal6,
      },
    ],
    seoTitle: 'Bespoke Nail Art Studio in Indiranagar, Bengaluru | Rose of Nile',
    seoDescription:
      'Discover luxury hand-painted nail art, structured gel extensions, and gold-leaf nail artistry at Rose of Nile in Indiranagar, Bengaluru.',
  },
  {
    id: 'beauty-rituals',
    number: '02',
    slug: 'beauty-rituals',
    title: 'BEAUTY RITUALS',
    shortTitle: 'Beauty Rituals',
    eyebrow: '02 · RESTORATIVE CEREMONIES',
    ctaLabel: 'DISCOVER OUR RITUALS',
    tagline: 'Traditional Manicure, Traditional Pedicure, and Premium Care Rituals.',
    description:
      'Restorative beauty rituals crafted to nourish, refine, and bring a moment of serenity to your day.',
    heroSummary:
      'Inspired by ancient Nile bathing sanctuaries, our manicure, pedicure, and restorative care ceremonies pair warm mineral infusions with unhurried botanical nourishment.',
    accentColor: '#C5A078',
    heroTheme: 'lotus',
    subServices: [
      'Traditional Manicure',
      'Traditional Pedicure',
      'Premium Care Rituals',
      'Botanical Exfoliation & Warm Stone Massage',
    ],
    includes: [
      'Warm aromatic lotus & rosewater soak',
      'Detailed nail shaping and gentle cuticle care',
      'Mineral-rich exfoliation to renew skin texture',
      'Restorative mask & slow-paced circulation massage',
      'Choice of high-shine natural buff or breathable polish',
    ],
    steps: [
      {
        step: 'I',
        title: 'Aromatic Immersion',
        detail:
          'Hands or feet are steeped in warm botanical water infused with rose petals and mineral salts.',
      },
      {
        step: 'II',
        title: 'Refinement & Shaping',
        detail:
          'Precise nail grooming, gentle exfoliation, and smoothing of dry contours.',
      },
      {
        step: 'III',
        title: 'Deep Nourishment',
        detail:
          'Warm emollient wrap and unhurried pressure-point massage to restore calm.',
      },
      {
        step: 'IV',
        title: 'Luminous Finish',
        detail:
          'Natural keratin buffing or classic polish application in curated sanctuary shades.',
      },
    ],
    durationPlaceholder: '[Duration Placeholder — e.g., 45 to 90 minutes per ritual]',
    pricePlaceholder: '[Price Placeholder — Menu pricing to be added]',
    careRecommendations: [
      'Hydrate hands and heels daily with a rich shea or botanical balm.',
      'Allow classic lacquer ample setting time before wearing closed footwear.',
      'Schedule a restorative ritual every 2–3 weeks for sustained softness.',
    ],
    faqs: [
      {
        question: 'What distinguishes the Premium Care Rituals from a Traditional Manicure or Pedicure?',
        answer:
          'Premium Care Rituals extend the ceremony with deeper botanical masks, warm mineral compresses, and extended restorative massage.',
      },
      {
        question: 'Are tools sanitized between guests?',
        answer:
          'Yes. Every instrument undergoes hospital-grade sterilization and sealed preparation prior to each guest ritual.',
      },
      {
        question: 'Can I book a manicure and pedicure together?',
        answer:
          'Yes, rituals can be reserved sequentially or as a combined sanctuary session upon request.',
      },
    ],
    gallery: [
      {
        id: 'br-1',
        title: 'Rosewater & Milk Brass Soak',
        caption: 'Warm floral botanical immersion poured from hammered brass vessels into a foot basin',
        tone: 'sandstone',
        imageUrl: ritualGal1,
      },
      {
        id: 'br-2',
        title: 'Restorative Hand & Wrist Massage',
        caption: 'Slow-paced circulation massage using warm botanical oils for deep relaxation',
        tone: 'ivory',
        imageUrl: ritualGal2,
      },
      {
        id: 'br-3',
        title: 'Traditional Pedicure Care',
        caption: 'Gentle cuticle grooming, heel smoothing, and hygienic pedicure preparation',
        tone: 'burgundy',
        imageUrl: ritualGal3,
      },
      {
        id: 'br-4',
        title: 'Natural Keratin Manicure',
        caption: 'Detail-focused nail shaping and nourishing hand care at a tranquil station',
        tone: 'ivory',
        imageUrl: ritualGal4,
      },
      {
        id: 'br-5',
        title: 'Warm Botanical Elixir',
        caption: 'Cold-pressed rosehip and almond oils blended to soften cuticles and skin',
        tone: 'sandstone',
        imageUrl: ritualGal5,
      },
      {
        id: 'br-6',
        title: 'Candlelit Sanctuary Prep',
        caption: 'Warm rolled linens, soft candlelight, and fresh blooms awaiting each ritual',
        tone: 'burgundy',
        imageUrl: ritualGal6,
      },
    ],
    seoTitle: 'Luxury Manicure, Pedicure & Beauty Rituals in Indiranagar | Rose of Nile',
    seoDescription:
      'Experience Traditional Manicure, Traditional Pedicure, and Premium Care Rituals in a serene Egyptian-inspired sanctuary in Indiranagar, Bengaluru.',
  },
  {
    id: 'pmu',
    number: '03',
    slug: 'pmu',
    title: 'PMU · PERMANENT MAKEUP',
    shortTitle: 'PMU · Permanent Makeup',
    eyebrow: '03 · ARCHITECTURAL ENHANCEMENT',
    ctaLabel: 'DISCOVER PMU',
    tagline: 'Soft, balanced pigment artistry tailored to your natural bone structure.',
    description:
      'Refined permanent makeup artistry designed to enhance your natural features with effortless elegance.',
    heroSummary:
      'Approached with the discipline of classical proportion, our permanent makeup rituals honour your natural symmetry through feather-light pigment placement and bespoke colour mapping.',
    accentColor: '#D8A09B',
    heroTheme: 'arch',
    subServices: [
      'Microblading & Nano Brow Artistry',
      'Soft Ombré Powder Brows',
      'Velvet Lip Blush & Neutralization',
      'Delicate Lash-Line Enhancement',
    ],
    includes: [
      'Facial proportion & golden-ratio brow/lip mapping',
      'Custom undertone-matched pigment formulation',
      'Topical comfort preparation',
      'Precision micro-pigment artistry in a sterile suite',
      'Aftercare balm & healing guide',
    ],
    steps: [
      {
        step: 'I',
        title: 'Facial Mapping & Design',
        detail:
          'Architectural measurement and pencil pre-draw so you approve the exact shape before any pigment is placed.',
      },
      {
        step: 'II',
        title: 'Custom Pigment Blending',
        detail:
          'Selecting warm or cool mineral-safe pigments tailored to your skin undertone and hair shade.',
      },
      {
        step: 'III',
        title: 'Precision Artistry',
        detail:
          'Delicate, controlled pigment implantation designed to heal soft, natural, and balanced.',
      },
      {
        step: 'IV',
        title: 'Healing & Refinement',
        detail:
          'Detailed aftercare protocol and optional perfecting touch-up session after full skin renewal.',
      },
    ],
    durationPlaceholder: '[Duration Placeholder — e.g., 120 to 180 minutes including mapping]',
    pricePlaceholder: '[Price Placeholder — Consultation & session pricing to be added]',
    careRecommendations: [
      'Keep the treated area clean, dry, and protected from direct sun during the initial healing window.',
      'Apply only the provided soothing balm as instructed; avoid active acids or retinoids near the area.',
      'Allow 4–6 weeks for true healed pigment tone to settle before assessing touch-up.',
    ],
    faqs: [
      {
        question: 'Will permanent makeup look overly dark or artificial?',
        answer:
          'Our philosophy prioritizes soft, natural enhancement. Pigments appear slightly richer immediately after the session and settle into a refined, effortless veil once healed.',
      },
      {
        question: 'Is a consultation included before the procedure?',
        answer:
          'Yes. Every PMU appointment begins with thorough shape mapping, colour selection, and contraindication screening.',
      },
      {
        question: 'When is a touch-up recommended?',
        answer:
          '[Touch-Up Placeholder — Typically scheduled 6–8 weeks after the initial session.]',
      },
    ],
    gallery: [
      {
        id: 'pmu-1',
        title: 'Golden-Ratio Brow Mapping',
        caption: 'Precision micro-shading and architectural brow outline tailored to natural symmetry',
        tone: 'rose',
        imageUrl: pmuGal1,
      },
      {
        id: 'pmu-2',
        title: 'Microblading & Shading Detail',
        caption: 'Sterile, controlled hair-stroke pigment placement for soft, natural brow fullness',
        tone: 'sandstone',
        imageUrl: pmuGal2,
      },
      {
        id: 'pmu-3',
        title: 'Delicate Lash-Line Artistry',
        caption: 'Fine lash-line enhancement designed to subtly frame and brighten the eyes',
        tone: 'sandstone',
        imageUrl: pmuGal3,
      },
      {
        id: 'pmu-4',
        title: 'Bespoke Arch Contouring',
        caption: 'Pre-treatment brow shaping and symmetry refinement prior to pigment selection',
        tone: 'rose',
        imageUrl: pmuGal4,
      },
      {
        id: 'pmu-5',
        title: 'Private Consultation Ritual',
        caption: 'Calm one-on-one assessment of skin undertone, facial balance, and comfort care',
        tone: 'obsidian',
        imageUrl: pmuGal5,
      },
      {
        id: 'pmu-6',
        title: 'Velvet Rose Lip Blush',
        caption: 'Sheer, even-toned dusty-rose lip tint enhancing natural lip contour and warmth',
        tone: 'sandstone',
        imageUrl: pmuGal6,
      },
    ],
    seoTitle: 'Permanent Makeup (PMU) Studio in Indiranagar, Bengaluru | Rose of Nile',
    seoDescription:
      'Refined permanent makeup, brow artistry, and lip blush in Indiranagar, Bengaluru at Rose of Nile.',
  },
]

export function getServiceBySlug(slug?: string): ServiceCategory | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug)
}
