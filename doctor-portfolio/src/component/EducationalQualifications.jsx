import { useEffect, useState } from 'react'

const qualifications = [
  {
    label: 'MBBS',
    mainTitle: 'MBBS',
    subtitle: 'Medical Degree',
    institution: 'Government Chengalpattu Medical College',
    description: 'Bachelor of Medicine and Bachelor of Surgery',
    location: 'Chengalpattu, Tamil Nadu',
  },
  {
    label: 'MD',
    mainTitle: 'MD',
    subtitle: 'Internal Medicine',
    institution: 'Madurai Medical College',
    description: 'Doctor of Medicine in Internal Medicine',
    location: 'Madurai, Tamil Nadu',
  },
  {
    label: 'DM',
    mainTitle: 'DM',
    subtitle: 'Medical Oncology',
    institution: 'Tata Memorial Hospital, Mumbai',
    description: 'DM in Medical Oncology',
    location: 'Mumbai, Maharashtra',
  },
  {
    label: 'DrNB',
    mainTitle: 'DrNB',
    subtitle: 'Medical Oncology',
    institution: 'National Board of Examinations in Medical Sciences',
    description: 'DrNB in Medical Oncology',
    location: 'New Delhi, India',
  },
  {
    label: 'ACCORD Fellow',
    mainTitle: 'ACCORD',
    subtitle: 'Fellowship',
    institution: 'ACCORD Fellowship',
    description: '',
    location: 'Sydney, Australia',
  },
  {
    label: 'MRCP SCE',
    mainTitle: 'MRCP SCE',
    subtitle: 'Medical Oncology',
    institution: '',
    description: 'Specialty Certificate Examination in Medical Oncology',
    location: 'United Kingdom',
  },
  {
    label: 'CCEPC',
    mainTitle: 'CCEPC',
    subtitle: 'Palliative Care',
    institution: 'Indian Association of Palliative Care',
    description: '',
    location: 'New Delhi, India',
  },
  {
    label: 'Gold Medal',
    mainTitle: 'Gold Medal',
    subtitle: 'Academic Recognition',
    institution: 'MD in General Medicine',
    description: 'Gold Medalist',
    location: '',
  },
  {
    label: 'ECMO',
    mainTitle: 'ECMO',
    subtitle: 'Professional Certification',
    institution: '',
    description: 'European Certified Medical Oncologist',
    location: '',
  },
  {
    label: 'OCTT',
    mainTitle: 'OCTT',
    subtitle: 'Clinical Trials Training',
    institution: '',
    description: 'Oncology Clinical Trials Training',
    location: '',
  },
]

const serifFont = { fontFamily: "'Cormorant Garamond', Georgia, serif" }

function EducationalQualifications() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const current = qualifications[activeIndex]

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reducedMotion) return undefined

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % qualifications.length)
    }, 2500)

    return () => clearInterval(timer)
  }, [paused])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + qualifications.length) % qualifications.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % qualifications.length)
  }

  return (
    <section
      aria-labelledby="qualifications-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="w-full overflow-x-clip bg-[#FFF3F3] py-8 lg:py-10"
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-[4%]">
        {/* Main Section Heading */}
        <h2
          id="qualifications-heading"
          className="mb-8 text-center text-[34px] leading-[1.1] font-normal tracking-tight text-[#000000] md:mb-10 md:text-[48px] lg:text-[56px]"
        >
          Educational Qualifications
        </h2>

        {/* Mobile Horizontal Scrollable Selector */}
        <div className="mb-8 flex gap-2.5 overflow-x-auto pb-2 md:hidden" role="tablist">
          {qualifications.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                  isActive
                    ? 'border-[#C53E60] bg-[#C53E60] font-semibold text-white'
                    : 'border-[#B78A96] bg-[#FFF3F3] text-[#555B63]'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {/* Desktop 3-Column & Tablet 2-Column Layout */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[26%_74%] lg:grid-cols-[16%_49%_35%] lg:gap-0">
          {/* Left Column: Vertical Timeline (Tablet & Desktop) */}
          <div className="relative hidden md:block">
            {/* Connecting vertical line from first circle center to last circle center */}
            <div
              className="pointer-events-none absolute top-[14px] left-[6.5px] w-[1px] bg-[#C59AA5]"
              style={{ height: `${(qualifications.length - 1) * 47}px` }}
              aria-hidden="true"
            />
            <ul className="m-0 list-none p-0">
              {qualifications.map((item, idx) => {
                const isActive = idx === activeIndex
                return (
                  <li key={item.label} className="h-[47px]">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="group flex h-[28px] w-full items-center gap-[22px] bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83D5D]"
                    >
                      <span
                        className={`relative z-10 h-[14px] w-[14px] shrink-0 rounded-full border transition-all duration-300 ${
                          isActive
                            ? 'border-[#C53E60] bg-[#C53E60] shadow-[0_0_10px_rgba(197,62,96,0.45)]'
                            : 'border-[#B78A96] bg-[#FFF3F3] group-hover:border-[#B83D5D]'
                        }`}
                      />
                      <span
                        className={`text-[16px] leading-none transition-colors duration-300 xl:text-[20px] ${
                          isActive
                            ? 'font-semibold text-[#B83D5D]'
                            : 'font-light text-[#555B63] group-hover:text-[#101829]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Center Column: Qualification Title, Subtitle & College Illustration */}
          <div className="relative lg:pr-6">
            <div
              key={`center-${activeIndex}`}
              className="animate-[qualFade_400ms_ease-out_both] motion-reduce:animate-none"
            >
              <h3 className="m-0 text-[38px] leading-none font-normal tracking-tight text-[#000000] md:text-[48px] lg:text-[56px] xl:text-[68px]">
                {current.mainTitle}
              </h3>
              <p className="mt-2 text-[18px] font-normal text-[#111111] md:text-[21px] xl:text-[24px]">
                {current.subtitle}
              </p>
            </div>

            <div className="relative mt-7 lg:-ml-6">
              <img
                src="/demo/drsuresh/clg.png"
                alt="Medical College Illustration"
                className="block h-auto w-full max-w-[780px] object-contain"
              />
              <div
                className="pointer-events-none mt-1 h-[1px] w-[112%] -rotate-[8deg] origin-left bg-[#C397A1]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Right Column: Institution Details & Navigation Arrows */}
          <div className="flex flex-col items-center text-center md:col-span-2 md:items-end md:text-right lg:col-span-1 lg:pt-24">
            <div className="mb-[25px] h-[3px] w-[108px] bg-[#B84B69] md:ml-auto" />

            <div
              key={`right-${activeIndex}`}
              className="min-h-[160px] animate-[qualFade_400ms_ease-out_both] motion-reduce:animate-none"
            >
              {current.institution && (
                <h4 className="m-0 text-[26px] leading-[1.2] font-normal tracking-tight text-[#000000] lg:text-[32px] xl:text-[40px]">
                  {current.institution}
                </h4>
              )}

              <div className="mt-5 space-y-1 text-[16px] leading-[1.7] font-normal text-[#111111] lg:text-[17px] xl:text-[19px]">
                {current.description && <p className="m-0">{current.description}</p>}
                {current.location && <p className="m-0">{current.location}</p>}
              </div>
            </div>

            {/* Previous & Next Circular Arrow Buttons */}
            <div className="mt-[42px] flex items-center justify-center gap-[24px] md:justify-end">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous qualification"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#B78A96] bg-transparent text-[#604B54] transition-colors duration-300 hover:border-[#B83D5D] hover:bg-[#B83D5D] hover:text-white"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m12 19-7-7 7-7" />
                  <path d="M19 12H5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next qualification"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#B78A96] bg-transparent text-[#604B54] transition-colors duration-300 hover:border-[#B83D5D] hover:bg-[#B83D5D] hover:text-white"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EducationalQualifications
