import React from 'react'
import logoImg from '../images/rose-of-nile-lotus-emblem-logo.webp'

interface EmblemProps {
  className?: string
  glow?: boolean
}

export const RoseOfNileEmblem: React.FC<EmblemProps> = ({
  className = 'w-20 h-20',
}) => {
  return (
    <img
      src={logoImg}
      alt="Rose of Nile emblem"
      width={320}
      height={320}
      loading="eager"
      decoding="async"
      className={`object-contain ${className}`}
    />
  )
}

export const EgyptianDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/40 to-gold/80" />
    <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
      <path d="M12 1L16 8L12 15L8 8L12 1Z" stroke="#D5AD68" strokeWidth="1" fill="#D5AD68" fillOpacity="0.2" />
      <path d="M1 8H7M17 8H23" stroke="#D5AD68" strokeWidth="0.8" strokeOpacity="0.6" />
    </svg>
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/40 to-gold/80" />
  </div>
)

export const FalconWingAccent: React.FC<{ className?: string }> = ({ className = 'w-12 h-6' }) => (
  <svg viewBox="0 0 96 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M48 16C36 8 20 6 4 10C14 14 26 16 40 18M48 16C60 8 76 6 92 10C82 14 70 16 56 18"
      stroke="#D5AD68"
      strokeWidth="1"
      strokeOpacity="0.7"
    />
    <path
      d="M48 18C34 15 22 17 12 22C24 22 35 21 44 20M48 18C62 15 74 17 84 22C72 22 61 21 52 20"
      stroke="#92703C"
      strokeWidth="0.8"
      strokeOpacity="0.6"
    />
    <circle cx="48" cy="15" r="3.5" stroke="#D5AD68" strokeWidth="1" fill="#D5AD68" fillOpacity="0.25" />
  </svg>
)
