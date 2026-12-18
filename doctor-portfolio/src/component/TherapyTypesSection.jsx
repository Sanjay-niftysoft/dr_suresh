import { useEffect, useRef, useState } from 'react'
import FloatingImage from '../components/animations/FloatingImage.jsx'
import TextReveal from '../components/animations/TextReveal.jsx'

function splitHeading(heading = '') {
  const words = heading.trim().split(/\s+/)
  if (words.length <= 2) {
    return [words[0] || '', words.slice(1).join(' ')]
  }
  return [words.slice(0, 2).join(' '), words.slice(2).join(' ')]
}

function TherapyTypesSection({ section, serviceSlug, fallbackImage, fallbackAlt }) {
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

  const [lineOne, lineTwo] = splitHeading(section.heading)
  const imageSrc = section.image || '/demo/drsuresh/services/canner-cell.png'
  const imageAlt = section.imageAlt || fallbackAlt || section.heading

  return (
    <section ref={sectionRef} className="w-full bg-[#FDF0F3] py-12 md:py-[60px]">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-10 px-4 sm:px-[5%] lg:grid-cols-[45fr_55fr] lg:gap-[50px]">
        {/* Left Column — Heading & Transparent Image */}
        <div
          className="transition-all duration-500 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
          }}
        >
          <h2 className="text-left text-[38px] leading-[1.08] font-normal tracking-tight sm:text-[48px] lg:text-[64px]">
            <span className="block text-[#000000]">{lineOne}</span>
            {lineTwo && <span className="block text-[#851C40]">{lineTwo}</span>}
          </h2>

          {imageSrc && (
            <FloatingImage
              src={imageSrc}
              alt={imageAlt}
              delay={0.15}
              className="mt-8 block h-auto w-full object-contain"
            />
          )}
        </div>

        {/* Right Column — Numbered Treatment List */}
        <div className="w-full">
          {section.items?.map((item, index) => {
            const number = String(index + 1).padStart(2, '0')
            const isFirst = index === 0
            const isLast = index === section.items.length - 1

            return (
              <div
                key={item.title}
                className={`flex items-start gap-3 transition-all duration-500 ease-out sm:gap-5 ${
                  isFirst ? 'pt-0 pb-7 lg:pb-[32px]' : 'py-7 lg:py-[32px]'
                } ${isLast ? '' : 'border-b border-[#E8C3D0]'}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(16px)',
                  transitionDelay: `${(index + 1) * 100}ms`,
                }}
              >
                <span className="w-[46px] shrink-0 text-[28px] leading-none font-semibold text-[#851C40] sm:w-[58px] sm:text-[36px] lg:w-[70px] lg:text-[48px]">
                  {number}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[19px] leading-[1.3] font-bold text-[#171717] sm:text-[24px] lg:text-[30px]">
                    {item.title}
                  </h3>
                  <p className="mt-[6px] mb-0 text-[15px] leading-[1.6] font-normal text-[#333333] sm:text-[17px] lg:text-[19px]">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TherapyTypesSection
