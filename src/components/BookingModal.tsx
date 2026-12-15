import React, { useEffect } from 'react'
import { X } from 'lucide-react'
import { BookingForm } from './BookingForm'
import { EgyptianDivider } from './EgyptianOrnaments'
import { CONTACT_INFO } from '../data/contact'

interface BookingModalProps {
  isOpen: boolean
  defaultService?: string
  onClose: () => void
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  defaultService,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book Your Ritual"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-obsidian/85 p-4 backdrop-blur-md sm:p-6"
    >
      <div className="relative my-8 w-full max-w-2xl border border-gold/60 bg-ivory p-7 text-obsidian shadow-[0_30px_80px_rgba(0,0,0,0.65)] sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute right-5 top-5 border border-brass/30 p-2 text-obsidian/70 transition-colors hover:border-brass hover:text-obsidian"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-brass">
            INDIRANAGAR · BENGALURU · {CONTACT_INFO.hoursPlaceholder}
          </p>
          <h2 className="mt-2 font-cormorant text-4xl text-obsidian">
            Book Your Ritual
          </h2>
          <EgyptianDivider className="mx-auto my-5 max-w-[14rem]" />
        </div>

        <BookingForm defaultService={defaultService} />
      </div>
    </div>
  )
}
