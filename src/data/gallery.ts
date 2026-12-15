import goldenThroneImg from '../images/rose-of-nile-egyptian-sanctuary-interior-inspiration-bengaluru.webp'
import receptionArchImg from '../images/rose-of-nile-illuminated-sanctuary-arch-indiranagar.webp'
import colourRitualsImg from '../images/rose-of-nile-colour-rituals-nail-polish-wall-indiranagar.webp'
import nailStudioImg from '../images/rose-of-nile-nail-studio-manicure-table-indiranagar.webp'
import beautyLoungeImg from '../images/rose-of-nile-beauty-lounge-pedicure-sanctuary-bengaluru.webp'
import beautyLoungeTwinImg from '../images/rose-of-nile-arched-pedicure-chairs-indiranagar-bengaluru.webp'
import pmuSuiteImg from '../images/rose-of-nile-private-lash-pmu-suite-indiranagar.webp'
import sanctuaryMuralImg from '../images/rose-of-nile-egyptian-mural-gallery-indiranagar.webp'
import vanityMirrorImg from '../images/rose-of-nile-fluted-vanity-backlit-mirror-indiranagar.webp'
import sculptedFloralNailsImg from '../images/nail-art/rose-of-nile-sculpted-floral-pearl-nails-indiranagar.webp'
import nailArtGal1 from '../images/service-gallery/rose-of-nile-obsidian-tortoiseshell-gel-nails-indiranagar.webp'
import nailArtGal2 from '../images/service-gallery/rose-of-nile-sculpted-gel-nail-extensions-indiranagar.webp'
import nailArtGal3 from '../images/service-gallery/rose-of-nile-sheer-blush-fine-line-nail-art-indiranagar.webp'
import nailArtGal4 from '../images/service-gallery/rose-of-nile-precision-nail-shaping-manicure-indiranagar.webp'
import nailArtGal5 from '../images/service-gallery/rose-of-nile-soft-rose-gel-polish-manicure-indiranagar.webp'
import nailArtGal6 from '../images/service-gallery/rose-of-nile-shimmer-top-coat-nail-art-indiranagar.webp'
import pmuGal1 from '../images/service-gallery/rose-of-nile-precision-brow-pigmentation-bengaluru.webp'
import pmuGal2 from '../images/service-gallery/rose-of-nile-lash-brow-detailing-indiranagar.webp'
import pmuGal3 from '../images/service-gallery/rose-of-nile-lash-extensions-placement-indiranagar.webp'
import pmuGal4 from '../images/service-gallery/rose-of-nile-brow-contouring-symmetry-bengaluru.webp'
import pmuGal5 from '../images/service-gallery/rose-of-nile-brow-mapping-pmu-consultation-bengaluru.webp'
import pmuGal6 from '../images/service-gallery/rose-of-nile-velvet-rose-lip-blush-pmu-bengaluru.webp'

export type GalleryCategory =
  | 'All'
  | 'Nail Art'
  | 'Manicure'
  | 'Pedicure'
  | 'PMU'
  | 'Studio'

export interface GalleryItem {
  id: string
  category: Exclude<GalleryCategory, 'All'>
  title: string
  caption: string
  aspect: 'tall' | 'square' | 'wide'
  palette: 'obsidian-gold' | 'ivory-brass' | 'burgundy-rose' | 'sandstone-lotus' | 'sage-marble'
  imageUrl?: string
  alt: string
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'Studio',
    title: 'Colour Rituals Wall',
    caption: 'Flowing Nile-inspired shelving displaying curated lacquers, lotus reliefs, and warm cove lighting.',
    aspect: 'wide',
    palette: 'ivory-brass',
    imageUrl: colourRitualsImg,
    alt: 'Rose of Nile Colour Rituals nail polish wall inside the Indiranagar studio',
  },
  {
    id: 'gal-2',
    category: 'Studio',
    title: 'The Illuminated Sanctuary Arch',
    caption: 'Warm fluted limestone and backlit golden lotus emblem welcoming guests into Rose of Nile.',
    aspect: 'wide',
    palette: 'sandstone-lotus',
    imageUrl: receptionArchImg,
    alt: 'Rose of Nile reception arch and backlit lotus emblem in Indiranagar, Bengaluru',
  },
  {
    id: 'gal-3',
    category: 'Studio',
    title: 'The Nail Studio & Relief',
    caption: 'Bespoke manicure table framed by velvet seating, hieroglyphic panels, and carved Egyptian artistry.',
    aspect: 'square',
    palette: 'sage-marble',
    imageUrl: nailStudioImg,
    alt: 'Rose of Nile Nail Studio manicure table with velvet chairs and Egyptian wall relief',
  },
  {
    id: 'gal-4',
    category: 'Studio',
    title: 'Private Lash & PMU Suite',
    caption: 'Serene one-on-one treatment suite with blush accents, crescent lighting, and golden mirror.',
    aspect: 'square',
    palette: 'burgundy-rose',
    imageUrl: pmuSuiteImg,
    alt: 'Rose of Nile private lash extensions and permanent makeup suite in Indiranagar',
  },
  {
    id: 'gal-5',
    category: 'Studio',
    title: 'The Beauty Lounge',
    caption: 'Twin pedicure chairs nestled beneath arched niches, brass lanterns, and trailing botanicals.',
    aspect: 'wide',
    palette: 'sandstone-lotus',
    imageUrl: beautyLoungeImg,
    alt: 'Rose of Nile Beauty Lounge pedicure sanctuary chairs beneath arched niches',
  },
  {
    id: 'gal-6',
    category: 'Studio',
    title: 'Arched Pedicure Sanctuary',
    caption: 'Symmetrical foot basins and warm ambient lighting for unhurried restorative foot rituals.',
    aspect: 'square',
    palette: 'ivory-brass',
    imageUrl: beautyLoungeTwinImg,
    alt: 'Twin luxury pedicure stations inside Rose of Nile Beauty Lounge in Bengaluru',
  },
  {
    id: 'gal-7',
    category: 'Studio',
    title: 'Royal Mural Gallery',
    caption: 'Gilded framed mural celebrating the timeless aesthetic of ancient Egyptian artistry.',
    aspect: 'wide',
    palette: 'obsidian-gold',
    imageUrl: sanctuaryMuralImg,
    alt: 'Framed Egyptian sanctuary mural inside Rose of Nile studio corridor',
  },
  {
    id: 'gal-8',
    category: 'Studio',
    title: 'Fluted Vanity & Backlit Mirror',
    caption: 'Soft morning light, brushed brass fixtures, and warm fluted cabinetry.',
    aspect: 'tall',
    palette: 'ivory-brass',
    imageUrl: vanityMirrorImg,
    alt: 'Rose of Nile backlit oval vanity mirror and fluted cabinetry in Indiranagar',
  },
  {
    id: 'gal-9',
    category: 'Studio',
    title: 'Golden Throne of Egypt',
    caption: 'The royal sanctuary vision inspiring the atmosphere of Rose of Nile.',
    aspect: 'wide',
    palette: 'obsidian-gold',
    imageUrl: goldenThroneImg,
    alt: 'Egyptian sanctuary artwork inspiring the interior aesthetic of Rose of Nile',
  },
  {
    id: 'gal-10',
    category: 'Nail Art',
    title: 'Sculpted Floral & Pearl Set',
    caption: 'Almond espresso and sheer blush extensions with 3D florals, pearl accents, and fine gold relief.',
    aspect: 'tall',
    palette: 'obsidian-gold',
    imageUrl: sculptedFloralNailsImg,
    alt: 'Sculpted floral almond nails with pearl and gold relief details at Rose of Nile Indiranagar',
  },
  {
    id: 'gal-11',
    category: 'Nail Art',
    title: 'Obsidian & Tortoiseshell Gloss',
    caption: 'High-gloss obsidian and tortoiseshell gel finish for understated statement nails.',
    aspect: 'tall',
    palette: 'obsidian-gold',
    imageUrl: nailArtGal1,
    alt: 'Obsidian and tortoiseshell glossy gel nail art at Rose of Nile Indiranagar',
  },
  {
    id: 'gal-12',
    category: 'Nail Art',
    title: 'Sculpted Extension Finish',
    caption: 'Precision brush detailing and top-coat sealing on sculpted nail extensions.',
    aspect: 'wide',
    palette: 'ivory-brass',
    imageUrl: nailArtGal2,
    alt: 'Nail artist applying top coat to sculpted gel nail extensions in Indiranagar',
  },
  {
    id: 'gal-13',
    category: 'Nail Art',
    title: 'Sheer Blush Fine-Line Art',
    caption: 'Delicate hand-painted miniature line art over a luminous sheer blush base.',
    aspect: 'square',
    palette: 'burgundy-rose',
    imageUrl: nailArtGal3,
    alt: 'Sheer blush manicure with fine-line hand-painted nail art at Rose of Nile',
  },
  {
    id: 'gal-14',
    category: 'Nail Art',
    title: 'Precision Shaping & Refinement',
    caption: 'Balanced nail shaping and surface refinement prior to gel polish and nail art.',
    aspect: 'tall',
    palette: 'sandstone-lotus',
    imageUrl: nailArtGal4,
    alt: 'Precision nail filing and shaping during a manicure at Rose of Nile Indiranagar',
  },
  {
    id: 'gal-15',
    category: 'Nail Art',
    title: 'Soft Rose Lacquer',
    caption: 'Clean rose-pink polish application for refined everyday nail elegance.',
    aspect: 'tall',
    palette: 'ivory-brass',
    imageUrl: nailArtGal5,
    alt: 'Soft rose-pink manicure finish at Rose of Nile premium nail salon in Indiranagar',
  },
  {
    id: 'gal-16',
    category: 'Nail Art',
    title: 'Shimmer Glaze Top Coat',
    caption: 'Fine shimmer glaze sealed over vibrant rose lacquer.',
    aspect: 'wide',
    palette: 'burgundy-rose',
    imageUrl: nailArtGal6,
    alt: 'Rose shimmer top coat applied over pink gel nails at Rose of Nile',
  },
  {
    id: 'gal-17',
    category: 'PMU',
    title: 'Precision Brow Pigmentation',
    caption: 'Consultation-led brow definition performed in a calm, hygienic suite.',
    aspect: 'wide',
    palette: 'obsidian-gold',
    imageUrl: pmuGal1,
    alt: 'Permanent makeup artist performing precision brow pigmentation in Bengaluru',
  },
  {
    id: 'gal-18',
    category: 'PMU',
    title: 'Lash & Brow Detailing',
    caption: 'Careful, controlled alignment around the lash line and brow contour.',
    aspect: 'tall',
    palette: 'sandstone-lotus',
    imageUrl: pmuGal2,
    alt: 'Close-up lash and brow detailing session at Rose of Nile Indiranagar',
  },
  {
    id: 'gal-19',
    category: 'PMU',
    title: 'Refined Lash Enhancement',
    caption: 'Tailored lash placement designed around natural eye shape and comfort.',
    aspect: 'tall',
    palette: 'burgundy-rose',
    imageUrl: pmuGal3,
    alt: 'Lash extension placement with precision tweezers at Rose of Nile Indiranagar',
  },
  {
    id: 'gal-20',
    category: 'PMU',
    title: 'Arch Contouring & Balance',
    caption: 'Symmetry refinement and natural brow framing.',
    aspect: 'wide',
    palette: 'ivory-brass',
    imageUrl: pmuGal4,
    alt: 'Brow contouring and facial symmetry framing at Rose of Nile Bengaluru',
  },
  {
    id: 'gal-21',
    category: 'PMU',
    title: 'Symmetry Mapping Consultation',
    caption: 'Detailed brow mapping prior to permanent makeup planning.',
    aspect: 'tall',
    palette: 'sandstone-lotus',
    imageUrl: pmuGal5,
    alt: 'Thread brow symmetry mapping during permanent makeup consultation in Bengaluru',
  },
  {
    id: 'gal-22',
    category: 'PMU',
    title: 'Velvet Rose Lip Definition',
    caption: 'Soft, even-toned rose lip blush study for balanced natural warmth.',
    aspect: 'tall',
    palette: 'burgundy-rose',
    imageUrl: pmuGal6,
    alt: 'Soft rose lip tint permanent makeup study at Rose of Nile Bengaluru',
  },
]
