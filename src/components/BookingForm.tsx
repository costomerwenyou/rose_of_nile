import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, CONTACT_INFO, trackWhatsAppClick } from '../data/contact'
import { MagneticButton } from './MagneticButton'

interface BookingFormProps {
  defaultService?: string
  onSuccess?: () => void
}

const SERVICE_OPTIONS = [
  'Nails',
  'Rituals (Manicure & Pedicure)',
  'Lashes',
  'Permanent Makeup',
]

const TIME_SUGGESTIONS = ['11:00', '13:30', '16:00', '18:30']

const TOTAL_STEPS = 6

export const BookingForm: React.FC<BookingFormProps> = ({
  defaultService = 'Nails',
  onSuccess,
}) => {
  const [step, setStep] = useState(1)
  const [service, setService] = useState(defaultService)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const canProceed = () => {
    if (step === 1) return Boolean(service)
    if (step === 2) return name.trim().length > 0
    if (step === 3) return phone.trim().length >= 6
    return true
  }

  const handleNext = () => {
    if (!canProceed()) return
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1)
    }
  }

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < TOTAL_STEPS) {
      handleNext()
      return
    }
    setSubmitted(true)
    onSuccess?.()
  }

  const handleWhatsAppBooking = () => {
    trackWhatsAppClick('booking_form', service)
    const text =
      `Hello Rose of Nile, I would like to book a ritual.\n` +
      `Name: ${name || '[TO CONFIRM]'}\n` +
      `Phone: ${phone || '[TO CONFIRM]'}\n` +
      `Service: ${service}\n` +
      `Preferred Date: ${date || '[Flexible]'}\n` +
      `Preferred Time (11:00 AM – 9:00 PM): ${time || '[Flexible]'}\n` +
      `Notes: ${message || 'None'}`
    window.open(
      buildWhatsAppUrl(text),
      '_blank',
      'noopener,noreferrer'
    )
  }

  if (submitted) {
    return (
      <div className="border border-brass/35 bg-ivory-soft/60 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-brass" />
        <h3 className="mt-4 font-cormorant text-3xl text-obsidian">
          Ritual Request Received
        </h3>
        <p className="mx-auto mt-3 max-w-md font-jost text-sm leading-relaxed text-obsidian/80">
          {CONTACT_INFO.bookingConfirmationNote}
        </p>

        <div className="mx-auto mt-6 max-w-sm space-y-1.5 border-y border-brass/20 py-4 text-left text-xs text-obsidian/80">
          <p>
            <span className="uppercase tracking-[0.18em] text-brass">Service:</span> {service}
          </p>
          <p>
            <span className="uppercase tracking-[0.18em] text-brass">Phone:</span> {phone}
          </p>
          <p>
            <span className="uppercase tracking-[0.18em] text-brass">Date &amp; Time:</span>{' '}
            {date || 'Flexible'} · {time || 'Flexible'}
          </p>
        </div>

        <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-brass">
          Email: {CONTACT_INFO.emailPlaceholder} · WhatsApp: {CONTACT_INFO.whatsappDisplayPlaceholder}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleWhatsAppBooking}
            className="inline-flex items-center gap-2 rounded-full border border-brass/50 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian hover:bg-brass hover:text-ivory"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Speak With Our Team on WhatsApp
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              setStep(1)
            }}
            className="border-b border-brass pb-0.5 text-xs uppercase tracking-[0.22em] text-obsidian hover:text-brass"
          >
            Start Over
          </button>
        </div>
      </div>
    )
  }

  const progressPct = (step / TOTAL_STEPS) * 100

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Step Counter & Progress Bar */}
      <div>
        <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.26em] text-brass">
          <span>
            Question {String(step).padStart(2, '0')} of {String(TOTAL_STEPS).padStart(2, '0')}
          </span>
          <span>{Math.round(progressPct)}%</span>
        </div>
        <div className="mt-2 h-[2px] w-full overflow-hidden bg-brass/20">
          <div
            className="h-full bg-brass transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Step 1: Service */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="font-cormorant text-3xl text-obsidian">
            Which ritual calls to you today?
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {SERVICE_OPTIONS.map((option) => {
              const selected = service === option
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setService(option)
                    setStep(2)
                  }}
                  className={`border px-4 py-3.5 text-left text-xs uppercase tracking-[0.18em] transition-all ${
                    selected
                      ? 'border-brass bg-brass text-ivory'
                      : 'border-brass/35 bg-white/70 text-obsidian hover:border-brass hover:bg-ivory-soft/70'
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Step 2: Name */}
      {step === 2 && (
        <div className="space-y-4">
          <label
            htmlFor="booking-name"
            className="block font-cormorant text-3xl text-obsidian"
          >
            May we have your name?
          </label>
          <input
            id="booking-name"
            type="text"
            required
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full border border-brass/40 bg-white/80 px-4 py-3.5 text-base text-obsidian placeholder:text-obsidian/40 focus:border-brass focus:outline-none"
          />
        </div>
      )}

      {/* Step 3: Phone */}
      {step === 3 && (
        <div className="space-y-4">
          <label
            htmlFor="booking-phone"
            className="block font-cormorant text-3xl text-obsidian"
          >
            What is your preferred mobile number?
          </label>
          <input
            id="booking-phone"
            type="tel"
            required
            autoFocus
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 87926 26655"
            className="w-full border border-brass/40 bg-white/80 px-4 py-3.5 text-base text-obsidian placeholder:text-obsidian/40 focus:border-brass focus:outline-none"
          />
        </div>
      )}

      {/* Step 4: Preferred Date */}
      {step === 4 && (
        <div className="space-y-4">
          <label
            htmlFor="booking-date"
            className="block font-cormorant text-3xl text-obsidian"
          >
            When would you like to visit the sanctuary?
          </label>
          <input
            id="booking-date"
            type="date"
            autoFocus
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border border-brass/40 bg-white/80 px-4 py-3.5 text-base text-obsidian focus:border-brass focus:outline-none"
          />
          <p className="text-xs text-obsidian/65">
            Bookable hours: {CONTACT_INFO.hoursPlaceholder}. Leave blank if your schedule is flexible.
          </p>
        </div>
      )}

      {/* Step 5: Preferred Time */}
      {step === 5 && (
        <div className="space-y-4">
          <label
            htmlFor="booking-time"
            className="block font-cormorant text-3xl text-obsidian"
          >
            What time suits your day?
          </label>
          <div className="flex flex-wrap gap-2.5">
            {TIME_SUGGESTIONS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setTime(slot)}
                className={`rounded-full border px-4 py-2 text-xs tracking-wider transition-all ${
                  time === slot
                    ? 'border-brass bg-brass text-ivory'
                    : 'border-brass/40 bg-white/75 text-obsidian hover:border-brass'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
          <input
            id="booking-time"
            type="time"
            min="11:00"
            max="21:00"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full border border-brass/40 bg-white/80 px-4 py-3.5 text-base text-obsidian focus:border-brass focus:outline-none"
          />
        </div>
      )}

      {/* Step 6: Message & Final Submit */}
      {step === 6 && (
        <div className="space-y-4">
          <label
            htmlFor="booking-message"
            className="block font-cormorant text-3xl text-obsidian"
          >
            Any design notes or preferences?
          </label>
          <textarea
            id="booking-message"
            rows={3}
            autoFocus
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share design inspiration, existing extensions/PMU details, or consultation notes (optional)..."
            className="w-full border border-brass/40 bg-white/80 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/40 focus:border-brass focus:outline-none"
          />
          <p className="text-xs leading-relaxed text-obsidian/75">
            {CONTACT_INFO.bookingConfirmationNote}
          </p>
          <p className="text-[11px] text-obsidian/60">
            Cancellation: {CONTACT_INFO.cancellationPolicy} · Late arrival: {CONTACT_INFO.lateArrivalPolicy} · Advance payment: {CONTACT_INFO.advancePaymentPolicy}
          </p>
        </div>
      )}

      {/* Navigation Controls */}
      <div className="flex flex-col gap-3 border-t border-brass/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
        {step > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-obsidian/75 transition-colors hover:text-brass"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
        ) : (
          <span />
        )}

        {step < TOTAL_STEPS ? (
          <MagneticButton
            type="button"
            onClick={handleNext}
            disabled={!canProceed()}
            variant="gold"
            className={!canProceed() ? 'cursor-not-allowed opacity-50' : ''}
          >
            Continue
            <ArrowRight className="h-3.5 w-3.5" />
          </MagneticButton>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row">
            <MagneticButton type="submit" variant="gold">
              Book Your Ritual
            </MagneticButton>
            <MagneticButton
              type="button"
              onClick={handleWhatsAppBooking}
              variant="ivory"
            >
              <MessageCircle className="h-3.5 w-3.5 text-brass" />
              Speak With Our Team on WhatsApp
            </MagneticButton>
          </div>
        )}
      </div>
    </form>
  )
}
