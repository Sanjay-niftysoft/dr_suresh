import { useEffect, useRef, useState } from 'react'

function splitBenefitsHeading(heading = '') {
  const ampIndex = heading.indexOf('&')
  if (ampIndex !== -1) {
    return [heading.slice(0, ampIndex + 1).trim(), heading.slice(ampIndex + 1).trim()]
  }
  const words = heading.trim().split(/\s+/)
  if (words.length <= 2) {
    return [words[0] || '', words.slice(1).join(' ')]
  }
  const mid = Math.ceil(words.length / 2)
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')]
}

function ClinicalBenefitsSection({ section }) {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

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
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  const [headPartOne, headPartTwo] = splitBenefitsHeading(section.heading)
  const items = section.items || []
  const half = Math.ceil(items.length / 2)
  const leftItems = items.slice(0, half)
  const rightItems = items.slice(half)
  const imageSrc = section.image || '/demo/drsuresh/services/dna.png'
  const imageAlt = section.imageAlt || section.heading

  const renderBenefit = (item, direction) => {
    const translateClosed =
      direction === 'left' ? 'translateX(-20px)' : 'translateX(20px)'

    return (
      <div
        key={item.title}
        className="text-left transition-all duration-[600ms] ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : translateClosed,
        }}
      >
        <div className="mb-4 h-[2px] w-16 bg-[#BD718C]" />
        <h3 className="mb-2 text-[20px] leading-[1.3] font-medium text-[#000000] md:text-[24px]">
          {item.title}
        </h3>
        <p className="m-0 text-[17px] leading-relaxed font-normal text-[#111111] md:text-[20px]">
          {item.description}
        </p>
      </div>
    )
  }

  return (
    <section ref={sectionRef} className="w-full bg-white py-8 md:py-10">
      <div className="mx-auto max-w-[1600px] px-4 md:px-[6%]">
        {/* Main Heading */}
        <h2
          className="mb-6 text-center text-[34px] leading-[1.08] font-normal tracking-tight sm:text-[42px] lg:text-[56px] transition-opacity duration-[600ms] ease-out"
          style={{
            opacity: visible ? 1 : 0,
          }}
        >
          <span className="text-[#000000]">{headPartOne} </span>
          {headPartTwo && <span className="text-[#851C40]">{headPartTwo}</span>}
        </h2>

        {/* Desktop (1024px+): Shared-row 3-column grid for exact horizontal alignment */}
        <div className="hidden lg:grid lg:grid-cols-[32fr_36fr_32fr] lg:items-start lg:gap-x-6 lg:gap-y-[60px]">
          {/* Center DNA Image spanning all rows */}
          <div
            className="col-start-2 row-start-1 flex items-center justify-center self-center transition-all duration-[600ms] ease-out"
            style={{
              gridRowEnd: `span ${Math.max(leftItems.length, rightItems.length, 1)}`,
              opacity: visible ? 1 : 0,
              transform: visible ? 'scale(1)' : 'scale(0.96)',
            }}
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              className="h-[clamp(420px,36vw,650px)] w-full max-w-[480px] object-contain object-center"
            />
          </div>

          {leftItems.map((item, idx) => (
            <div key={item.title} className="col-start-1" style={{ gridRowStart: idx + 1 }}>
              {renderBenefit(item, 'left')}
            </div>
          ))}

          {rightItems.map((item, idx) => (
            <div key={item.title} className="col-start-3" style={{ gridRowStart: idx + 1 }}>
              {renderBenefit(item, 'right')}
            </div>
          ))}
        </div>

        {/* Tablet & Mobile (<1024px) */}
        <div className="lg:hidden">
          <div
            className="mb-8 flex justify-center transition-all duration-[600ms] ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'scale(1)' : 'scale(0.96)',
            }}
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              className="h-[260px] w-full max-w-[420px] object-contain object-center md:h-[320px]"
            />
          </div>

          <div className="grid grid-cols-1 gap-[30px] md:grid-cols-2 md:gap-10">
            {items.map((item, idx) => renderBenefit(item, idx % 2 === 0 ? 'left' : 'right'))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ClinicalBenefitsSection
