import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from '../Core/Header.jsx'
import Footer from '../Core/Footer.jsx'
import TextReveal from '../components/animations/TextReveal.jsx'
import FadeLeft from '../components/animations/FadeLeft.jsx'
import AnimatedLine from '../components/animations/AnimatedLine.jsx'
import { EASE_PREMIUM } from '../utils/animationVariants.js'
import SEO from '../components/seo/SEO.jsx'
import { seoData, SITE_URL } from '../data/seoData.js'

const clinicMapUrl = 'https://share.google/ZmMnxuBajbwoOfL3S'

const TIME_SLOTS = [
  { label: '10:00 AM', hour: 10, minute: 0 },
  { label: '10:30 AM', hour: 10, minute: 30 },
  { label: '11:00 AM', hour: 11, minute: 0 },
  { label: '04:00 PM', hour: 16, minute: 0 },
  { label: '04:30 PM', hour: 16, minute: 30 },
  { label: '05:00 PM', hour: 17, minute: 0 },
]

const VISIT_TYPES = [
  'First consultation',
  'Follow-up consultation',
  'Second opinion',
  'Report review',
]

function getKolkataNow() {
  const nowStr = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
  return new Date(nowStr)
}

function getMondayOfWeek(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  return d
}

function formatDateKey(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const CAPTCHA_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function generateCaptchaCode(length = 5) {
  let code = ''
  for (let i = 0; i < length; i += 1) {
    code += CAPTCHA_CHARS.charAt(Math.floor(Math.random() * CAPTCHA_CHARS.length))
  }
  return code
}

function CaptchaBox({ code, onRefresh }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width, height } = canvas
    ctx.clearRect(0, 0, width, height)

    // Light background
    ctx.fillStyle = '#F3F5F8'
    ctx.fillRect(0, 0, width, height)

    // Subtle noise dots
    for (let i = 0; i < 35; i += 1) {
      ctx.fillStyle = `rgba(144, 13, 59, ${0.08 + Math.random() * 0.14})`
      ctx.beginPath()
      ctx.arc(Math.random() * width, Math.random() * height, 1 + Math.random() * 1.5, 0, Math.PI * 2)
      ctx.fill()
    }

    // Subtle crossing lines
    for (let i = 0; i < 4; i += 1) {
      ctx.strokeStyle = `rgba(100, 110, 130, ${0.2 + Math.random() * 0.2})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, Math.random() * height)
      ctx.lineTo(width, Math.random() * height)
      ctx.stroke()
    }

    // Draw characters
    const colors = ['#111827', '#1E3A8A', '#900D3B', '#7C2D12']
    ctx.textBaseline = 'middle'
    const step = width / (code.length + 1)
    for (let i = 0; i < code.length; i += 1) {
      ctx.save()
      const x = step * (i + 1)
      const y = height / 2 + (Math.random() * 6 - 3)
      const angle = (Math.random() - 0.5) * 0.35
      ctx.translate(x, y)
      ctx.rotate(angle)
      ctx.font = 'bold 20px monospace'
      ctx.fillStyle = colors[i % colors.length]
      ctx.fillText(code[i], -6, 0)
      ctx.restore()
    }
  }, [code])

  return (
    <div className="flex items-center gap-2.5">
      <canvas
        ref={canvasRef}
        width={150}
        height={46}
        aria-label="Verification code"
        className="h-[46px] w-[150px] shrink-0 rounded-[10px] border border-[#D5D5D5] select-none"
      />
      <button
        type="button"
        onClick={onRefresh}
        aria-label="Refresh verification code"
        title="Refresh code"
        className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[10px] border border-[#D5D5D5] bg-white text-[#900D3B] transition-colors hover:border-[#900D3B] hover:bg-[#FDEAF1]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <polyline points="21 3 21 9 15 9" />
        </svg>
      </button>
    </div>
  )
}

function Contact() {
  const { hash } = useLocation()
  const kolkataNow = useMemo(() => getKolkataNow(), [])

  useEffect(() => {
    if (hash === '#booking-form') {
      const el = document.getElementById('booking-form')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }, [hash])
  const todayStart = useMemo(
    () => new Date(kolkataNow.getFullYear(), kolkataNow.getMonth(), kolkataNow.getDate()),
    [kolkataNow]
  )
  const currentWeekStart = useMemo(() => getMondayOfWeek(todayStart), [todayStart])

  const [weekStart, setWeekStart] = useState(currentWeekStart)
  const [selectedDate, setSelectedDate] = useState(todayStart)
  const [selectedTime, setSelectedTime] = useState('')
  const [fullName, setFullName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [visitType, setVisitType] = useState(VISIT_TYPES[0])
  const [message, setMessage] = useState('')
  const [captchaCode, setCaptchaCode] = useState(() => generateCaptchaCode())
  const [captchaInput, setCaptchaInput] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [bookingResult, setBookingResult] = useState(null)

  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(weekStart)
      d.setDate(weekStart.getDate() + i)
      return d
    })
  }, [weekStart])

  const monthYearLabel = useMemo(() => {
    const midWeek = weekDays[3] || weekStart
    return midWeek.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  }, [weekDays, weekStart])

  const isPrevWeekDisabled = weekStart.getTime() <= currentWeekStart.getTime()

  const handlePrevWeek = () => {
    if (isPrevWeekDisabled) return
    const prev = new Date(weekStart)
    prev.setDate(weekStart.getDate() - 7)
    setWeekStart(prev)
  }

  const handleNextWeek = () => {
    const next = new Date(weekStart)
    next.setDate(weekStart.getDate() + 7)
    setWeekStart(next)
  }

  const handleSelectDate = (date) => {
    if (date.getTime() < todayStart.getTime()) return
    setSelectedDate(date)
    setSelectedTime('')
    setErrors((prev) => ({ ...prev, slot: '' }))
  }

  const isSlotElapsedToday = (slot) => {
    if (!selectedDate) return false
    if (formatDateKey(selectedDate) !== formatDateKey(todayStart)) return false
    const nowMinutes = kolkataNow.getHours() * 60 + kolkataNow.getMinutes()
    const slotMinutes = slot.hour * 60 + slot.minute
    return slotMinutes <= nowMinutes
  }

  const formattedSummary = useMemo(() => {
    if (!selectedDate || !selectedTime) {
      return 'Select a date and time for your appointment.'
    }
    const dateLabel = selectedDate.toLocaleDateString('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
    return `${dateLabel} · ${selectedTime}`
  }, [selectedDate, selectedTime])

  const validate = () => {
    const nextErrors = {}
    const trimmedName = fullName.trim()
    const cleanedMobile = mobile.replace(/[\s-]/g, '')

    if (!selectedDate || !selectedTime) {
      nextErrors.slot = 'Please select both a date and time slot.'
    }
    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    if (!/^(\+91)?[6-9]\d{9}$/.test(cleanedMobile)) {
      nextErrors.mobile = 'Please enter a valid 10-digit Indian mobile number.'
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!captchaInput.trim()) {
      nextErrors.captcha = 'Please enter the verification code.'
    } else if (captchaInput.trim().toUpperCase() !== captchaCode) {
      nextErrors.captcha = 'Verification code does not match. Please try again.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (submitting || !validate()) return

    setSubmitting(true)
    const refCode = `DRS-${Math.floor(100000 + Math.random() * 900000)}`
    const formattedDate = selectedDate.toLocaleDateString('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })

    const whatsappLines = [
      `Hello Dr. Suresh, I would like to book an appointment.`,
      `Reference: ${refCode}`,
      `Name: ${fullName.trim()}`,
      `Mobile: ${mobile.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Date: ${formattedDate}`,
      `Time: ${selectedTime}`,
      `Visit Type: ${visitType}`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean)

    const whatsappUrl = `https://wa.me/918825717542?text=${encodeURIComponent(
      whatsappLines.join('\n')
    )}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    setTimeout(() => {
      setBookingResult({
        reference: refCode,
        date: formattedDate,
        time: selectedTime,
        visitType,
        status: 'Pending confirmation',
      })
      setSubmitting(false)
    }, 600)
  }

  const handleReset = () => {
    setBookingResult(null)
    setSelectedTime('')
    setFullName('')
    setMobile('')
    setEmail('')
    setVisitType(VISIT_TYPES[0])
    setMessage('')
    setCaptchaCode(generateCaptchaCode())
    setCaptchaInput('')
    setErrors({})
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#333333]">
      <SEO
        title={seoData.contact.title}
        description={seoData.contact.description}
        path={seoData.contact.path}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Dr. Suresh Kumar Bondili',
          description: seoData.contact.description,
          url: `${SITE_URL}/contact`,
        }}
      />
      <Header />

      <main className="flex-1 pt-24">
        {/* Hero Banner */}
        <motion.section
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: 'inset(0 0% 0 0)' }}
          transition={{ duration: 0.9, ease: EASE_PREMIUM }}
          className="relative flex min-h-[240px] w-full items-center bg-cover bg-center py-14 text-white md:min-h-[280px]"
          style={{ backgroundImage: "url('/demo/drsuresh/hero.png')" }}
        >
          <div className="section-inner relative z-10 text-center">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              <TextReveal immediate delay={0.15} duration={0.75}>
                Book an Appointment
              </TextReveal>
            </h1>
            <motion.nav
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE_PREMIUM }}
              aria-label="Breadcrumb"
              className="mt-3 flex items-center justify-center gap-2 text-sm text-white/85"
            >
              <Link to="/" className="text-white/90 no-underline hover:text-white hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-white">Book an Appointment</span>
            </motion.nav>
          </div>
        </motion.section>

        {/* Main Two-Column Section */}
        <section className="w-full bg-white py-8 md:py-12">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-[36fr_64fr] lg:gap-10">
            {/* Left Column: Contact Info & Map (Second on mobile) */}
            <FadeLeft className="order-2 lg:order-1">
              <AnimatedLine className="mb-3 h-[3px] w-[56px] bg-[#900D3B]" />
              <p className="text-[13px] font-semibold tracking-[2.5px] text-[#111111] uppercase">
                GET IN TOUCH
              </p>
              <h2 className="mt-2 text-[30px] leading-[1.1] font-bold tracking-tight md:text-[42px]">
                <span className="block text-[#080808]">Let’s plan</span>
                <span className="block text-[#900D3B]">your visit.</span>
              </h2>
              <p className="mt-3 mb-5 text-[15px] leading-[1.55] text-[#333333] md:text-[16px]">
                For appointment enquiries, contact the clinic.
              </p>

              {/* Contact Rows */}
              <div className="divide-y divide-[#EBC4D1] border-t border-b border-[#EBC4D1]">
                <div className="flex items-center gap-4 py-4">
                  <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full bg-[#FDEAF1] text-[#900D3B]">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#080808]">Phone</p>
                    <a
                      href="tel:+918825717542"
                      className="text-[16px] text-[#333333] no-underline hover:text-[#900D3B]"
                    >
                      +91 88257 17542
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 py-4">
                  <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full bg-[#FDEAF1] text-[#900D3B]">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#080808]">Email</p>
                    <a
                      href="mailto:info@drsureshoncologist.com"
                      className="break-all text-[16px] text-[#333333] no-underline hover:text-[#900D3B]"
                    >
                      info@drsureshoncologist.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 py-4">
                  <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full bg-[#FDEAF1] text-[#900D3B]">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#080808]">Clinic</p>
                    <p className="text-[16px] text-[#333333]">Kauvery Hospital, Chennai.</p>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <div className="mt-6 h-[200px] w-full overflow-hidden rounded-[12px] border border-[#EBC4D1]">
                <iframe
                  title="Kauvery Hospital Chennai Location"
                  src="https://www.google.com/maps?q=Kauvery+Hospital+Alwarpet+Chennai&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <a
                href={clinicMapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#900D3B] underline underline-offset-4 hover:text-[#780A30]"
              >
                <span>Get directions</span>
                <span aria-hidden="true">↗</span>
              </a>
            </FadeLeft>

            {/* Right Column: Appointment Booking Panel (First on mobile) */}
            <div
              id="booking-form"
              className="order-1 w-full rounded-[16px] border border-[#EBC4D1] bg-white p-5 shadow-[0_8px_24px_rgba(144,13,59,0.07)] md:rounded-[20px] md:p-6 lg:order-2"
            >
              {bookingResult ? (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FDEAF1] text-[#900D3B]">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-[#080808] md:text-3xl">
                    Appointment Request Received
                  </h2>
                  <p className="mt-3 max-w-[46ch] text-[16px] leading-relaxed text-[#333333]">
                    Thank you. Your appointment request has been received. Our clinic will contact
                    you to confirm your appointment.
                  </p>

                  <div className="mt-6 w-full max-w-[420px] space-y-2 rounded-[12px] border border-[#EBC4D1] bg-[#FDEAF1]/60 p-5 text-left text-[15px]">
                    <p>
                      <strong className="text-[#080808]">Reference:</strong>{' '}
                      <span className="font-semibold text-[#900D3B]">{bookingResult.reference}</span>
                    </p>
                    <p>
                      <strong className="text-[#080808]">Date:</strong> {bookingResult.date}
                    </p>
                    <p>
                      <strong className="text-[#080808]">Time:</strong> {bookingResult.time}
                    </p>
                    <p>
                      <strong className="text-[#080808]">Visit type:</strong>{' '}
                      {bookingResult.visitType}
                    </p>
                    <p>
                      <strong className="text-[#080808]">Status:</strong>{' '}
                      <span className="font-medium text-[#900D3B]">{bookingResult.status}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 rounded-[12px] bg-[#900D3B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#780A30]"
                  >
                    Request Another Appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Form Header */}
                  <div className="flex items-center gap-3 border-b border-[#EBC4D1] pb-4">
                    <span className="text-[#900D3B]">
                      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <line x1="16" x2="16" y1="2" y2="6" />
                        <line x1="8" x2="8" y1="2" y2="6" />
                        <line x1="3" x2="21" y1="10" y2="10" />
                      </svg>
                    </span>
                    <h2 className="text-[22px] font-bold tracking-tight text-[#080808] md:text-[26px]">
                      Book an appointment
                    </h2>
                  </div>

                  {/* Date Selection */}
                  <div className="mt-5">
                    <h3 className="text-[17px] font-semibold text-[#080808] md:text-[18px]">
                      Choose a date
                    </h3>

                    <div className="mt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={handlePrevWeek}
                        disabled={isPrevWeekDisabled}
                        aria-label="Previous week"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBC4D1] text-[#080808] transition-colors hover:bg-[#FDEAF1] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        ‹
                      </button>
                      <span className="text-[16px] font-semibold text-[#080808]">
                        {monthYearLabel}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextWeek}
                        aria-label="Next week"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBC4D1] text-[#080808] transition-colors hover:bg-[#FDEAF1]"
                      >
                        ›
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-2.5">
                      {weekDays.map((date) => {
                        const isPast = date.getTime() < todayStart.getTime()
                        const isSelected =
                          selectedDate && formatDateKey(date) === formatDateKey(selectedDate)
                        const weekday = date.toLocaleDateString('en-US', { weekday: 'short' })
                        const dayNum = date.getDate()

                        return (
                          <button
                            key={formatDateKey(date)}
                            type="button"
                            disabled={isPast}
                            onClick={() => handleSelectDate(date)}
                            className={`flex h-[60px] flex-col items-center justify-center rounded-[10px] border transition-all duration-200 md:h-[66px] ${isPast
                              ? 'cursor-not-allowed border-[#E5E5E5] bg-[#F4F4F4] text-[#999999]'
                              : isSelected
                                ? 'border-[#900D3B] bg-[#900D3B] text-white'
                                : 'border-[#EBC4D1] bg-white text-[#080808] hover:border-[#900D3B] hover:bg-[#FDEAF1]'
                              }`}
                          >
                            <span className="text-[12px] font-medium sm:text-[14px]">
                              {weekday}
                            </span>
                            <span className="mt-0.5 text-[18px] font-semibold sm:text-[24px]">
                              {dayNum}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Time Slot Selection */}
                  <div className="mt-5">
                    <h3 className="text-[17px] font-semibold text-[#080808] md:text-[18px]">
                      Choose a time
                    </h3>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {TIME_SLOTS.map((slot) => {
                        const disabled = isSlotElapsedToday(slot)
                        const isSelected = selectedTime === slot.label
                        return (
                          <button
                            key={slot.label}
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                              setSelectedTime(slot.label)
                              setErrors((prev) => ({ ...prev, slot: '' }))
                            }}
                            className={`h-[42px] w-full rounded-[10px] border text-[14px] font-medium transition-colors duration-200 md:text-[15px] ${disabled
                              ? 'cursor-not-allowed border-[#E5E5E5] bg-[#F4F4F4] text-[#999999]'
                              : isSelected
                                ? 'border-[#900D3B] bg-[#900D3B] font-semibold text-white'
                                : 'border-[#EBC4D1] bg-white text-[#080808] hover:border-[#900D3B] hover:bg-[#FDEAF1]'
                              }`}
                          >
                            {slot.label}
                          </button>
                        )
                      })}
                    </div>
                    {errors.slot && (
                      <p className="mt-2 text-sm text-[#900D3B]">{errors.slot}</p>
                    )}
                  </div>

                  {/* Patient Details */}
                  <div className="mt-5">
                    <h3 className="text-[17px] font-semibold text-[#080808] md:text-[18px]">
                      Your details
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div>
                        <label
                          htmlFor="full-name"
                          className="mb-2 block text-[16px] font-medium text-[#080808]"
                        >
                          Full name
                        </label>
                        <input
                          id="full-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Enter your full name"
                          className="h-[50px] w-full rounded-[10px] border border-[#D5D5D5] bg-white px-4 text-[16px] text-[#080808] placeholder-[#777777] transition-colors focus:border-[#900D3B] focus:ring-2 focus:ring-[#900D3B]/15 focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-sm text-[#900D3B]">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="mobile-number"
                          className="mb-2 block text-[16px] font-medium text-[#080808]"
                        >
                          Mobile number
                        </label>
                        <input
                          id="mobile-number"
                          type="tel"
                          inputMode="tel"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="Enter your mobile number"
                          className="h-[50px] w-full rounded-[10px] border border-[#D5D5D5] bg-white px-4 text-[16px] text-[#080808] placeholder-[#777777] transition-colors focus:border-[#900D3B] focus:ring-2 focus:ring-[#900D3B]/15 focus:outline-none"
                        />
                        {errors.mobile && (
                          <p className="mt-1 text-sm text-[#900D3B]">{errors.mobile}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email-address"
                          className="mb-2 block text-[16px] font-medium text-[#080808]"
                        >
                          Email (optional)
                        </label>
                        <input
                          id="email-address"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                          className="h-[50px] w-full rounded-[10px] border border-[#D5D5D5] bg-white px-4 text-[16px] text-[#080808] placeholder-[#777777] transition-colors focus:border-[#900D3B] focus:ring-2 focus:ring-[#900D3B]/15 focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-[#900D3B]">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="visit-type"
                          className="mb-2 block text-[16px] font-medium text-[#080808]"
                        >
                          Visit type
                        </label>
                        <select
                          id="visit-type"
                          value={visitType}
                          onChange={(e) => setVisitType(e.target.value)}
                          className="h-[50px] w-full rounded-[10px] border border-[#D5D5D5] bg-white px-4 text-[16px] text-[#080808] transition-colors focus:border-[#900D3B] focus:ring-2 focus:ring-[#900D3B]/15 focus:outline-none"
                        >
                          {VISIT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label
                          htmlFor="appointment-message"
                          className="mb-2 block text-[16px] font-medium text-[#080808]"
                        >
                          Message (optional)
                        </label>
                        <textarea
                          id="appointment-message"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share any symptoms, reports, or questions for Dr. Suresh"
                          className="w-full rounded-[10px] border border-[#D5D5D5] bg-white px-4 py-3 text-[16px] text-[#080808] placeholder-[#777777] transition-colors focus:border-[#900D3B] focus:ring-2 focus:ring-[#900D3B]/15 focus:outline-none"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <div className="flex flex-wrap items-center gap-3">
                          <CaptchaBox
                            code={captchaCode}
                            onRefresh={() => {
                              setCaptchaCode(generateCaptchaCode())
                              setCaptchaInput('')
                            }}
                          />
                          <input
                            id="captcha-code"
                            type="text"
                            value={captchaInput}
                            onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
                            placeholder="ENTER CODE"
                            maxLength={5}
                            autoComplete="off"
                            className="h-[46px] min-w-[160px] flex-1 rounded-[10px] border border-[#D5D5D5] bg-white px-4 text-[15px] font-medium tracking-[0.18em] text-[#080808] uppercase placeholder-[#777777] transition-colors focus:border-[#900D3B] focus:ring-2 focus:ring-[#900D3B]/15 focus:outline-none"
                          />
                        </div>
                        {errors.captcha && (
                          <p className="mt-1.5 text-sm text-[#900D3B]">{errors.captcha}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Selected Appointment Summary */}
                  <div className="mt-6 flex items-center gap-3.5 rounded-[12px] bg-[#FDEAF1] px-5 py-4 text-[#111111]">
                    <span className="shrink-0 text-[#900D3B]">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </span>
                    <span className="text-[16px] font-semibold md:text-[18px]">
                      {formattedSummary}
                    </span>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group mt-5 flex h-[48px] w-full items-center justify-center gap-3 rounded-[10px] bg-[#900D3B] text-[16px] font-semibold text-white transition-colors duration-300 hover:bg-[#780A30] disabled:opacity-60 md:text-[17px]"
                  >
                    <span>{submitting ? 'Submitting...' : 'Request appointment'}</span>
                    {!submitting && (
                      <span
                        className="transition-transform duration-300 group-hover:translate-x-[5px]"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    )}
                  </button>

                  <p className="mt-3 text-center text-[15px] text-[#555555]">
                    The clinic will call to confirm your slot.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Contact

