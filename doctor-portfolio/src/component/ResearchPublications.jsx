import { useEffect, useRef, useState } from 'react'

const publications = [
  {
    date: '2019–2020',
    title: 'Sarcomatoid Carcinoma of Lung',
  },
  {
    date: '2017–2020',
    title: 'Safety and Efficacy of Generic Pomalidomide',
  },
  {
    date: 'Ongoing · Phase II clinical trial',
    title: 'Role of Maintenance Lenalidomide in Primary CNS Lymphoma',
  },
]

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

function ResearchPublications() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

  useEffect(() => {
    if (visible) return
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  return (
    <section
      id="research-publications"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-burgundy/20 bg-white text-ink"
    >
      <div className="section-inner relative pt-12 pb-8 lg:pt-14 lg:pb-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[440px_1fr] lg:gap-12">
          {/* Left Column */}
          <div>
            <h2 className="text-[42px] leading-[1.08] font-normal tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[62px]">
              <span className="block overflow-hidden">
                <span
                  className="block transition-all duration-[700ms]"
                  style={{
                    transitionTimingFunction: EASE,
                    transform: visible ? 'translateX(0)' : 'translateX(-24px)',
                    clipPath: visible ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
                  }}
                >
                  Research &amp;
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className="block transition-all duration-[700ms]"
                  style={{
                    transitionTimingFunction: EASE,
                    transitionDelay: '80ms',
                    transform: visible ? 'translateX(0)' : 'translateX(-24px)',
                    clipPath: visible ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
                  }}
                >
                  Publications
                </span>
              </span>
            </h2>

            {/* Short burgundy horizontal line */}
            <div
              className="mt-6 h-[2px] w-20 origin-left bg-burgundy transition-transform duration-[600ms]"
              style={{
                transitionTimingFunction: EASE,
                transitionDelay: '180ms',
                transform: visible ? 'scaleX(1)' : 'scaleX(0)',
              }}
            />

            {/* Paper image */}
            <div className="mt-6 w-full max-w-[400px] overflow-hidden">
              <img
                src="/demo/drsuresh/paper.png"
                alt=""
                className="block h-auto w-full object-contain object-left transition-transform duration-[1000ms]"
                style={{
                  transitionTimingFunction: EASE,
                  transform: visible ? 'translateX(0)' : 'translateX(-105%)',
                }}
              />
            </div>
          </div>

          {/* Right Column */}
          <div>
            <ul className="m-0 list-none p-0">
              {publications.map((item, idx) => {
                const rowDelay = 240 + idx * 140
                return (
                  <li key={item.title} className="pb-9 last:pb-8">
                    <div
                      className="h-[1px] w-full origin-left bg-burgundy transition-transform duration-[650ms]"
                      style={{
                        transitionTimingFunction: EASE,
                        transitionDelay: `${rowDelay}ms`,
                        transform: visible ? 'scaleX(1)' : 'scaleX(0)',
                      }}
                    />
                    <div
                      className="pt-5 transition-all duration-[700ms]"
                      style={{
                        transitionTimingFunction: EASE,
                        transitionDelay: `${rowDelay + 80}ms`,
                        opacity: visible ? 1 : 0,
                        transform: visible ? 'translateX(0)' : 'translateX(-32px)',
                      }}
                    >
                      <p className="m-0 text-[16px] font-normal text-burgundy sm:text-[18px]">
                        {item.date}
                      </p>
                      <h3 className="mt-2.5 text-[24px] leading-[1.22] font-normal tracking-[-0.015em] text-ink sm:text-[30px] lg:text-[34px]">
                        {item.title}
                      </h3>
                    </div>
                  </li>
                )
              })}
            </ul>

            <div
              className="h-[1px] w-full origin-left bg-burgundy transition-transform duration-[650ms]"
              style={{
                transitionTimingFunction: EASE,
                transitionDelay: '660ms',
                transform: visible ? 'scaleX(1)' : 'scaleX(0)',
              }}
            />
            <p
              className="mt-5 text-[16px] leading-relaxed text-ink transition-all duration-[700ms] sm:text-[18px]"
              style={{
                transitionTimingFunction: EASE,
                transitionDelay: '760ms',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateX(0)' : 'translateX(-32px)',
              }}
            >
              Department of Medical Oncology, Tata Memorial Hospital, Mumbai
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ResearchPublications
