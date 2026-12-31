import React, { useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'gold' | 'outline' | 'ivory'
  className?: string
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'gold',
  className = '',
  onClick,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const reducedMotion = useReducedMotion()

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2
    setOffset({ x, y })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  const variantClasses = {
    gold: 'bg-gradient-to-r from-[#D9B26F] via-[#C89D55] to-[#B88943] text-[#2B1B12] font-semibold shadow-[0_10px_28px_rgba(156,96,41,0.24)] hover:from-[#E2BF81] hover:to-[#C79A4F] hover:shadow-[0_14px_34px_rgba(156,96,41,0.34)]',
    outline:
      'border border-brass/70 text-obsidian bg-ivory/80 backdrop-blur-sm hover:border-brass hover:bg-desert-rose/40',
    ivory:
      'border border-brass/55 text-obsidian bg-ivory hover:bg-desert-rose/45 hover:border-brass',
  }[variant]

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-xs tracking-[0.14em] transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-brass ${variantClasses} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gold-sheen transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
}
