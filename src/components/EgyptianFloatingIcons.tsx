import React from 'react'
import ankhIcon from '../images/icons/ankh.webp'
import anubisIcon from '../images/icons/anubis.webp'
import cartoucheIcon from '../images/icons/cartouche.webp'
import eyeOfHorusIcon from '../images/icons/eye-of-horus.webp'
import falconIcon from '../images/icons/falcon.webp'
import lotusIcon from '../images/icons/lotus.webp'
import wingedScarabIcon from '../images/icons/winged-scarab.webp'
import wingedSunIcon from '../images/icons/winged-sun.webp'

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
