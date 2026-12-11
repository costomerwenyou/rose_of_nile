import goldenThroneImg from '../images/Golden Throne of Egypt.webp'
import receptionArchImg from '../images/WhatsApp Image 2026-11-30 at 1.29.02 PM.webp'
import colourRitualsImg from '../images/WhatsApp Image 2026-11-30 at 1.29.03 PM.webp'
import nailStudioImg from '../images/WhatsApp Image 2026-11-30 at 1.29.04 PM (1).webp'
import beautyLoungeImg from '../images/WhatsApp Image 2026-11-30 at 1.29.04 PM.webp'
import beautyLoungeTwinImg from '../images/WhatsApp Image 2026-11-30 at 1.29.05 PM.webp'
import pmuSuiteImg from '../images/WhatsApp Image 2026-11-30 at 1.28.48 PM.webp'
import sanctuaryMuralImg from '../images/WhatsApp Image 2026-11-30 at 1.29.05 PM (1).webp'
import vanityMirrorImg from '../images/WhatsApp Image 2026-11-30 at 1.28.46 PM.webp'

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
    category: 'Nail Art',
    title: 'Colour Rituals Wall',
    caption: 'Flowing Nile-inspired shelving displaying curated lacquers, lotus reliefs, and warm cove lighting.',
    aspect: 'wide',
    palette: 'ivory-brass',
    imageUrl: colourRitualsImg,
    alt: 'Rose of Nile Colour Rituals nail polish display wall in Indiranagar, Bengaluru',
  },
  {
    id: 'gal-2',
    category: 'Studio',
    title: 'The Illuminated Sanctuary Arch',
    caption: 'Warm fluted limestone and backlit golden lotus emblem welcoming guests into Rose of Nile.',
    aspect: 'wide',
    palette: 'sandstone-lotus',
    imageUrl: receptionArchImg,
    alt: 'Rose of Nile reception arch and fluted wall in Indiranagar, Bengaluru',
  },
  {
    id: 'gal-3',
    category: 'Manicure',
    title: 'The Nail Studio & Queen Relief',
    caption: 'Bespoke manicure table framed by sage velvet seating, hieroglyphic panels, and carved Egyptian artistry.',
    aspect: 'square',
    palette: 'sage-marble',
    imageUrl: nailStudioImg,
    alt: 'Rose of Nile Nail Studio manicure table with sage velvet chairs and Egyptian relief',
  },
  {
    id: 'gal-4',
    category: 'PMU',
    title: 'Private Lash & PMU Suite',
    caption: 'Serene one-on-one treatment suite with blush accents, crescent lighting, and golden mirror.',
    aspect: 'square',
    palette: 'burgundy-rose',
    imageUrl: pmuSuiteImg,
    alt: 'Rose of Nile private Lash Artistry and PMU suite',
  },
  {
    id: 'gal-5',
    category: 'Pedicure',
    title: 'The Beauty Lounge',
    caption: 'Twin leather pedicure thrones nestled beneath arched niches, brass lanterns, and trailing botanicals.',
    aspect: 'wide',
    palette: 'sandstone-lotus',
    imageUrl: beautyLoungeImg,
    alt: 'Rose of Nile Beauty Lounge pedicure suites',
  },
  {
    id: 'gal-6',
    category: 'Pedicure',
    title: 'Arched Pedicure Sanctuary',
    caption: 'Symmetrical marble foot basins and warm ambient lighting for unhurried restorative rituals.',
    aspect: 'square',
    palette: 'ivory-brass',
    imageUrl: beautyLoungeTwinImg,
    alt: 'Symmetrical twin pedicure chairs at Rose of Nile Beauty Lounge',
  },
  {
    id: 'gal-7',
    category: 'Studio',
    title: 'Royal Mural Gallery',
    caption: 'Gilded framed mural celebrating the timeless grandeur of ancient Egyptian royalty.',
    aspect: 'wide',
    palette: 'obsidian-gold',
    imageUrl: sanctuaryMuralImg,
    alt: 'Framed Golden Throne of Egypt mural inside Rose of Nile studio corridor',
  },
  {
    id: 'gal-8',
    category: 'Studio',
    title: 'Fluted Vanity & Backlit Mirror',
    caption: 'Soft morning light, brushed brass fixtures, and warm fluted cabinetry.',
    aspect: 'tall',
    palette: 'ivory-brass',
    imageUrl: vanityMirrorImg,
    alt: 'Rose of Nile backlit oval mirror and fluted vanity',
  },
  {
    id: 'gal-9',
    category: 'Studio',
    title: 'Golden Throne of Egypt',
    caption: 'The royal sanctuary vision inspiring the architecture and atmosphere of Rose of Nile.',
    aspect: 'wide',
    palette: 'obsidian-gold',
    imageUrl: goldenThroneImg,
    alt: 'Golden Throne of Egypt royal sanctuary inspiration',
  },
]
