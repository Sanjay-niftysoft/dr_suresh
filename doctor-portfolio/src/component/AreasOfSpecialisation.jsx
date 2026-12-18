import { useEffect, useRef, useState } from 'react'

const specialisations = [
  {
    id: 'head-neck',
    title: 'Head & Neck Malignancies',
    description: 'Oral cavity, throat, larynx and salivary gland cancers.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2a5 5 0 0 0-5 5v3a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5Z" />
        <path d="M8 18c0-2.2 1.8-4 4-4s4 1.8 4 4v3H8v-3Z" />
      </svg>
    ),
  },
  {
    id: 'breast',
    title: 'Breast Malignancies',
    description: 'Early, locally advanced and metastatic breast cancer care.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.5 4 8.5 4c2 0 3.5 1.2 3.5 1.2S13.5 4 15.5 4C19.5 4 22.5 7.5 21 11.5c-2 5-9 9.5-9 9.5Z" />
      </svg>
    ),
  },
  {
    id: 'thoracic',
    title: 'Thoracic Malignancies',
    description: 'Lung and oesophageal cancers.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v9" />
        <path d="M12 12c-2-2-5-2-7 0s-2 6 0 8c1.5 1.5 4 1 5-1v-7Z" />
        <path d="M12 12c2-2 5-2 7 0s2 6 0 8c-1.5 1.5-4 1-5-1v-7Z" />
      </svg>
    ),
  },
  {
    id: 'gastrointestinal',
    title: 'Gastrointestinal Malignancies',
    description: 'Colorectal, stomach, liver, pancreatic and biliary cancers.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 4v4c0 2-3 3-3 6a5 5 0 0 0 10 0c0-2-1.5-3-1.5-5V4" />
        <path d="M12 19v2" />
      </svg>
    ),
  },
  {
    id: 'gynaecological',
    title: 'Gynaecological Malignancies',
    description: 'Ovarian, uterine and cervical cancers.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="9" r="5" />
        <path d="M12 14v7" />
        <path d="M9 18h6" />
      </svg>
    ),
  },
  {
    id: 'urological',
    title: 'Urological Malignancies',
    description: 'Kidney, bladder, prostate and testicular tumours.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 5c-3 0-5 3-5 7s2 7 5 7c2 0 3-2 3-4s-1-3-1-3 1-1 1-3-1-4-3-4Z" />
        <path d="M16 5c3 0 5 3 5 7s-2 7-5 7c-2 0-3-2-3-4s1-3 1-3-1-1-1-3 1-4 3-4Z" />
      </svg>
    ),
  },
  {
    id: 'precision',
    title: 'Precision & Molecular Oncology',
    description: 'Genomic profiling and biomarker-guided targeted therapies.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 18h8" />
        <path d="M3 22h18" />
        <path d="M14 22a7 7 0 1 0 0-14h-1" />
        <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
      </svg>
    ),
  },
  {
    id: 'modalities',
    title: 'Cancer Treatment Modalities',
    description: 'Immunotherapy, targeted therapy, hormonal therapy and chemotherapy.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
        <path d="m8.5 8.5 7 7" />
      </svg>
    ),
  },
  {
    id: 'clinical-trials',
    title: 'Clinical Trials & Research',
    description: 'Evidence-based protocols and access to emerging cancer therapies.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="8" height="4" x="8" y="2" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M9 12h6" />
        <path d="M9 16h4" />
      </svg>
    ),
  },
  {
    id: 'bone-marrow',
    title: 'Bone Marrow & Stem Cell Transplant',
    description: 'Autologous and allogeneic stem cell transplantation care.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v6" />
        <path d="M12 15v6" />
      </svg>
    ),
  },
  {
    id: 'palliative',
    title: 'Palliative Therapy',
    description: 'Symptom relief, pain management and supportive quality-of-life care.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
]

const desktopGroups = [
  specialisations.slice(0, 4),
  specialisations.slice(4, 8),
  specialisations.slice(8, 11),
]

const tabletGroups = [
  specialisations.slice(0, 3),
  specialisations.slice(3, 6),
  specialisations.slice(6, 9),
  specialisations.slice(9, 11),
]

function AreasOfSpecialisation() {
  const [desktopPage, setDesktopPage] = useState(0)
  const [tabletPage, setTabletPage] = useState(0)
  const [mobilePage, setMobilePage] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const touchStartX = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reducedMotion) return undefined

    const timer = setInterval(() => {
      setDesktopPage((prev) => (prev + 1) % desktopGroups.length)
      setTabletPage((prev) => (prev + 1) % tabletGroups.length)
      setMobilePage((prev) => (prev + 1) % specialisations.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [paused])

  const handlePrev = () => {
    setDesktopPage((prev) => (prev - 1 + desktopGroups.length) % desktopGroups.length)
    setTabletPage((prev) => (prev - 1 + tabletGroups.length) % tabletGroups.length)
    setMobilePage((prev) => (prev - 1 + specialisations.length) % specialisations.length)
  }

  const handleNext = () => {
    setDesktopPage((prev) => (prev + 1) % desktopGroups.length)
    setTabletPage((prev) => (prev + 1) % tabletGroups.length)
    setMobilePage((prev) => (prev + 1) % specialisations.length)
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (diff > 40) handleNext()
    else if (diff < -40) handlePrev()
    touchStartX.current = null
  }

  return (
    <section
      aria-labelledby="specialisations-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="w-full overflow-hidden bg-white py-8 lg:py-10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.16em] text-[#C74776] uppercase">
            CLINICAL EXPERTISE
          </p>
          <h2
            id="specialisations-heading"
            className="mt-2 text-3xl font-normal tracking-tight text-[#102A43] sm:text-4xl lg:text-[42px]"
          >
            Areas of Specialisation
          </h2>
        </div>

        {/* Desktop Slider: 4 -> 4 -> 3 */}
        <div
          className="mt-6 hidden overflow-hidden py-6 lg:block"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-[700ms] ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${desktopPage * 100}%)` }}
          >
            {desktopGroups.map((group, groupIdx) => {
              const isThree = group.length === 3
              return (
                <div key={groupIdx} className="relative w-full shrink-0 px-2">
                  {/* Dotted Curved Wave Connector */}
                  <svg
                    className={`pointer-events-none absolute top-[38px] z-0 h-[120px] ${isThree ? 'left-[21%] w-[58%]' : 'left-[10%] w-[80%]'
                      }`}
                    viewBox={isThree ? '0 0 700 120' : '0 0 1000 120'}
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d={
                        isThree
                          ? 'M 30 20 C 170 20, 190 100, 350 100 C 510 100, 530 20, 670 20'
                          : 'M 40 20 C 180 20, 200 100, 340 100 C 480 100, 520 20, 660 20 C 800 20, 820 100, 960 100'
                      }
                      stroke={hoveredIdx !== null ? '#C74776' : '#94A3B8'}
                      strokeWidth="2"
                      strokeDasharray="6 6"
                      className="transition-colors duration-300"
                    />
                  </svg>

                  <div
                    className={`relative z-10 flex gap-6 ${isThree ? 'justify-center' : 'justify-between'
                      }`}
                  >
                    {group.map((item, idx) => {
                      const isLower = idx % 2 === 1
                      return (
                        <div
                          key={item.id}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          className={`group flex w-[23%] flex-col items-center rounded-xl px-4 py-6 text-center transition-all duration-300 ease-out hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_14px_30px_rgba(0,0,0,0.14)] motion-reduce:transition-none ${isLower ? 'mt-16' : 'mt-0'
                            }`}
                        >
                          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#102A43] text-white shadow-sm transition-colors duration-300 group-hover:bg-[#C74776]">
                            {item.icon}
                          </div>
                          <h3 className="mt-5 text-[18px] leading-snug font-semibold text-[#102A43]">
                            {item.title}
                          </h3>
                          {item.description && (
                            <p className="mt-2 text-[14.5px] leading-relaxed text-[#486581]">
                              {item.description}
                            </p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Tablet Slider: 3 -> 3 -> 3 -> 2 */}
        <div
          className="mt-12 hidden overflow-hidden md:block lg:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-[700ms] ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${tabletPage * 100}%)` }}
          >
            {tabletGroups.map((group, groupIdx) => (
              <div key={groupIdx} className="flex w-full shrink-0 justify-center gap-6 px-2">
                {group.map((item) => (
                  <div
                    key={item.id}
                    className="group flex w-[31%] flex-col items-center rounded-xl px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#102A43] text-white transition-colors duration-300 group-hover:bg-[#C74776]">
                      {item.icon}
                    </div>
                    <h3 className="mt-5 text-[17px] leading-snug font-semibold text-[#102A43]">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-2 text-[14px] leading-relaxed text-[#486581]">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Slider: 1 item per slide */}
        <div
          className="mt-10 overflow-hidden md:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-[700ms] ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${mobilePage * 100}%)` }}
          >
            {specialisations.map((item) => (
              <div key={item.id} className="w-full shrink-0 px-2">
                <div className="flex flex-col items-center rounded-xl bg-white/85 px-6 py-7 text-center shadow-sm">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102A43] text-white">
                    {item.icon}
                  </div>
                  <h3 className="mt-4 text-[18px] font-semibold text-[#102A43]">{item.title}</h3>
                  {item.description && (
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#486581]">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls & Pagination */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous specialisations"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#102A43]/25 bg-white text-[#102A43] transition-colors hover:border-[#C74776] hover:bg-[#C74776] hover:text-white"
          >
            ←
          </button>

          {/* Desktop 3 pagination dots */}
          <div
            className="hidden items-center gap-2 lg:flex"
            role="tablist"
            aria-label="Specialisation slide pages"
          >
            {desktopGroups.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setDesktopPage(idx)}
                aria-label={`Slide ${idx + 1}`}
                aria-selected={desktopPage === idx}
                className={`h-2.5 rounded-full transition-all duration-300 ${desktopPage === idx ? 'w-6 bg-[#C74776]' : 'w-2.5 bg-[#102A43]/25'
                  }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next specialisations"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#102A43]/25 bg-white text-[#102A43] transition-colors hover:border-[#C74776] hover:bg-[#C74776] hover:text-white"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}

export default AreasOfSpecialisation
