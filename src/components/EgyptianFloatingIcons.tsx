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
  ankh: ankhIcon,
  anubis: anubisIcon,
  cartouche: cartoucheIcon,
  eyeOfHorus: eyeOfHorusIcon,
  falcon: falconIcon,
  lotus: lotusIcon,
  wingedScarab: wingedScarabIcon,
  wingedSun: wingedSunIcon,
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
      {placements.map((item, idx) => (
        <img
          key={`${item.icon}-${idx}`}
          src={EGYPTIAN_ICONS[item.icon]}
          alt=""
          loading="lazy"
          decoding="async"
          className={`absolute select-none object-contain ${item.className}`}
        />
      ))}
    </div>
  )
}
