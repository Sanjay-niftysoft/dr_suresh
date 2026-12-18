import { useEffect, useRef, useState } from 'react'

function TextHighlightSection({ section }) {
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
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  const paragraphs = section.paragraphs || []

  return (
    <section ref={sectionRef} className="w-full bg-white py-4 md:py-6">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-[5%]">
        <div className="w-full rounded-2xl bg-[#EEF7FB] px-6 py-7 text-center sm:px-12 md:py-8">
          <h2 className="text-[28px] leading-[1.15] font-normal tracking-tight text-[#000000] md:text-[40px]">
            {section.heading}
          </h2>

          <div className="mx-auto mt-5 max-w-[110ch] space-y-4 text-[17px] leading-relaxed text-[#111111] md:text-[19px]">
            {paragraphs.map((p, idx) => {
              const isFirst = idx === 0
              const isLast = idx === paragraphs.length - 1
              return (
                <p
                  key={idx}
                  className="m-0 transition-opacity duration-1000 ease-out"
                  style={{
                    opacity: visible ? 1 : 0,
                    transitionDelay: `${idx * 350}ms`,
                  }}
                >
                  {isFirst ? '“' : ''}
                  {p}
                  {isLast ? '”' : ''}
                </p>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TextHighlightSection
