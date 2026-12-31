import React from 'react'
import ankhIcon from '../images/icons/rose-of-nile-ankh-gold-icon.webp'
import anubisIcon from '../images/icons/rose-of-nile-anubis-gold-icon.webp'
import cartoucheIcon from '../images/icons/rose-of-nile-cartouche-gold-icon.webp'
import eyeOfHorusIcon from '../images/icons/rose-of-nile-eye-of-horus-gold-icon.webp'
import falconIcon from '../images/icons/rose-of-nile-falcon-gold-icon.webp'
import lotusIcon from '../images/icons/rose-of-nile-lotus-gold-icon.webp'
import wingedScarabIcon from '../images/icons/rose-of-nile-winged-scarab-gold-icon.webp'
import wingedSunIcon from '../images/icons/rose-of-nile-winged-sun-gold-icon.webp'

export const EGYPTIAN_ICONS = {
  ankh: { src: ankhIcon, width: 155, height: 243 },
  anubis: { src: anubisIcon, width: 177, height: 250 },
  cartouche: { src: cartoucheIcon, width: 132, height: 250 },
  eyeOfHorus: { src: eyeOfHorusIcon, width: 221, height: 199 },
  falcon: { src: falconIcon, width: 155, height: 228 },
  lotus: { src: lotusIcon, width: 191, height: 228 },
  wingedScarab: { src: wingedScarabIcon, width: 287, height: 243 },
  wingedSun: { src: wingedSunIcon, width: 353, height: 132 },
} as const

export type EgyptianIconName = keyof typeof EGYPTIAN_ICONS

interface FloatingIconPlacement {
  icon: EgyptianIconName
  className: string
}

interface EgyptianFloatingIconsProps {
  placements: FloatingIconPlacement[]
}

export const EgyptianFloatingIcons: React.FC<EgyptianFloatingIconsProps> = ({ placements }) => {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {placements.map((item, idx) => {
        const meta = EGYPTIAN_ICONS[item.icon]
        return (
          <img
            key={`${item.icon}-${idx}`}
            src={meta.src}
            alt=""
            width={meta.width}
            height={meta.height}
            loading="lazy"
            decoding="async"
            className={`absolute select-none object-contain ${item.className}`}
          />
        )
      })}
    </div>
  )
}
