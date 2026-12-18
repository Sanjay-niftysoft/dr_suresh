import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const ROTATION_INTERVAL = 5000

function ExpertiseGallery({ cards }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [fanWidth, setFanWidth] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const fanRef = useRef(null)
  const activeCard = cards[activeIndex]
  const cardWidth = Math.min(300, fanWidth * 0.64)
  const cardHeight = cardWidth * 1.4
  const isPaused = isHovered || hasFocus || !isPlaying

  useEffect(() => {
    const node = fanRef.current
    if (!node) return undefined

    const observer = new ResizeObserver(([entry]) => setFanWidth(entry.contentRect.width))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isPaused || cards.length < 2) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % cards.length)
    }, ROTATION_INTERVAL)

    return () => window.clearInterval(timer)
  }, [activeIndex, cards.length, isPaused])

  function changeCard(direction) {
    setActiveIndex((index) => (index + direction + cards.length) % cards.length)
  }

  function focusChanged(event) {
    setHasFocus(event.currentTarget.contains(event.relatedTarget))
  }

  return (
    <div
      className="expertise-gallery"
      onBlurCapture={focusChanged}
      onFocusCapture={() => setHasFocus(true)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        setHoveredIndex(null)
      }}
    >
      <div
        ref={fanRef}
        className="expertise-fan"
        style={{ height: cardHeight * 1.35 }}
        role="group"
        aria-label="Cancer specialty image gallery"
      >
        {cards.map((card, index) => {
          const offset = (index - activeIndex + cards.length) % cards.length
          const isActive = offset === 0
          const isCardHovered = hoveredIndex === index
          const side = offset === 1 ? 1 : offset === cards.length - 1 ? -1 : 0
          const rear = cards.length > 3 && offset === 2
          const displayWidth = isActive
            ? cardWidth
            : side
              ? cardWidth * 0.72
              : cardWidth * 0.82
          const displayHeight = isActive
            ? cardHeight
            : side
              ? displayWidth * 1.38
              : displayWidth * 1.32
          const x = isActive ? 0 : side * cardWidth * 0.48
          const y = isActive ? 0 : side ? cardHeight * 0.64 : cardHeight * 0.48
          const angle = isActive ? 0 : side * 7
          const scale = isActive ? 1 : isCardHovered ? 0.96 : 0.9
          const liftedY = isCardHovered ? -18 : 0
          const zIndex = isCardHovered ? 10 : isActive ? 5 : rear ? 2 : 3

          return (
            <button
              key={card.id}
              type="button"
              className={`expertise-card${isActive ? ' is-active' : ''}`}
              style={{
                width: displayWidth,
                height: displayHeight,
                zIndex,
                transform: `translate(calc(-50% + ${x}px), ${y + liftedY}px) rotate(${angle}deg) scale(${scale})`,
              }}
              aria-label={`Show ${card.title}`}
              aria-pressed={isActive}
              onMouseEnter={() => setHoveredIndex(index)}
              onFocus={() => setHoveredIndex(index)}
              onClick={() => setActiveIndex(index)}
            >
              <img src={card.src} alt="" draggable="false" />
            </button>
          )
        })}
      </div>

      <div className="expertise-gallery-copy" aria-live="polite">
        <p className="expertise-gallery-kicker">SPECIALISED ONCOLOGY CARE</p>
        <p className="expertise-gallery-count">
          {String(activeIndex + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
        </p>
        <h3>{activeCard.title}</h3>
        <p className="expertise-gallery-description">{activeCard.description}</p>
        <Link className="expertise-gallery-link" to={activeCard.href}>
          Explore this specialty <span aria-hidden="true">→</span>
        </Link>
        <div className="mt-6 flex items-center gap-2.5" role="group" aria-label="Gallery controls">
          <button
            type="button"
            aria-label="Previous specialty"
            onClick={() => changeCard(-1)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#851C40]/25 bg-white text-[#851C40] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#851C40] hover:bg-[#851C40] hover:text-white active:scale-95"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next specialty"
            onClick={() => changeCard(1)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#851C40]/25 bg-white text-[#851C40] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#851C40] hover:bg-[#851C40] hover:text-white active:scale-95"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExpertiseGallery
