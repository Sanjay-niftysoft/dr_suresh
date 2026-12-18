import { useCallback, useEffect, useRef, useState } from 'react'

function GalleryLightbox({ images, activeIndex, onClose, onNavigate }) {
  const [zoomed, setZoomed] = useState(false)
  const [entered, setEntered] = useState(false)
  const touchStartX = useRef(null)
  const closeButtonRef = useRef(null)

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length
  const currentImage = isOpen ? images[activeIndex] : null

  const handlePrev = useCallback(() => {
    setZoomed(false)
    onNavigate((activeIndex - 1 + images.length) % images.length)
  }, [activeIndex, images.length, onNavigate])

  const handleNext = useCallback(() => {
    setZoomed(false)
    onNavigate((activeIndex + 1) % images.length)
  }, [activeIndex, images.length, onNavigate])

  useEffect(() => {
    if (!isOpen) {
      setEntered(false)
      setZoomed(false)
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const raf = requestAnimationFrame(() => {
      setEntered(true)
      closeButtonRef.current?.focus()
    })

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft') {
        handlePrev()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, handlePrev, handleNext])

  if (!isOpen || !currentImage) return null

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const deltaX = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) handlePrev()
      else handleNext()
    }
  }

  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${activeIndex + 1} of ${images.length}: ${currentImage.alt}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/88 backdrop-blur-md transition-opacity duration-300 ${
        entered ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Top bar: counter, zoom toggle, close */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-6">
        <div className="pointer-events-auto rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium tracking-[0.14em] text-white/90">
          {counterText}
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setZoomed((prev) => !prev)}
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            {zoomed ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            )}
          </button>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery viewer"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Previous button */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous image"
        className="fixed left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:left-6 sm:h-12 sm:w-12"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Main image */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
        className="flex h-full w-full items-center justify-center overflow-auto px-14 py-16 sm:px-20 sm:py-20"
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          onClick={() => setZoomed((prev) => !prev)}
          className={`max-h-[84vh] max-w-full select-none object-contain transition-transform duration-300 ease-out ${
            zoomed ? 'cursor-zoom-out scale-150 sm:scale-175' : 'cursor-zoom-in scale-100'
          }`}
        />
      </div>

      {/* Next button */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next image"
        className="fixed right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:right-6 sm:h-12 sm:w-12"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  )
}

export default GalleryLightbox
