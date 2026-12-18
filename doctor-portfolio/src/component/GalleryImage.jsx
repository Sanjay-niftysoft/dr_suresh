import { useEffect, useRef, useState } from 'react'

function GalleryImage({ image, index, onSelect, priority = false }) {
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const staggerDelay = `${Math.min((index % 6) * 0.08, 0.4)}s`

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={(e) => onSelect(index, e.currentTarget)}
      aria-label={`View ${image.alt}`}
      style={{
        aspectRatio: image.aspectRatio,
        transitionDelay: isVisible ? staggerDelay : '0s',
      }}
      className={`group relative block w-full cursor-pointer overflow-hidden rounded-[4px] bg-[#E8F1F6] text-left transition-[opacity,transform] duration-[600ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4B7A] ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      }`}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectPosition: image.objectPosition || 'center top' }}
        className="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-105"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-[4px] bg-black/45 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 3 21 3 21 9" />
          <polyline points="9 21 3 21 3 15" />
          <line x1="21" y1="3" x2="14" y2="10" />
          <line x1="3" y1="21" x2="10" y2="14" />
        </svg>
      </span>
    </button>
  )
}

export default GalleryImage
