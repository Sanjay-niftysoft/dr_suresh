import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { galleryImages } from '../data/galleryData.js'
import GalleryImage from './GalleryImage.jsx'
import GalleryLightbox from './GalleryLightbox.jsx'

function getColumnCount(width) {
  if (width >= 1024) return 4
  if (width >= 768) return 3
  return 2
}

function GalleryHeading() {
  return (
    <div className="mb-6 text-left">
      <p className="mb-2 text-[11px] font-semibold tracking-[0.22em] text-[#2A6EA6] uppercase sm:text-xs">
        MEMORABLE MOMENTS
      </p>
      <h2 className="text-[26px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#0F2942] sm:text-[32px] lg:text-[42px]">
        Photo
        <br />
        Gallery
      </h2>
    </div>
  )
}

function GallerySection() {
  const [columnCount, setColumnCount] = useState(() =>
    typeof window !== 'undefined' ? getColumnCount(window.innerWidth) : 4
  )
  const [activeIndex, setActiveIndex] = useState(null)
  const lastTriggerRef = useRef(null)

  useEffect(() => {
    const handleResize = () => {
      setColumnCount(getColumnCount(window.innerWidth))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const columns = useMemo(() => {
    const cols = Array.from({ length: columnCount }, () => [])
    const heights = Array.from({ length: columnCount }, (_, idx) => (idx === 0 ? 0.55 : 0))

    galleryImages.forEach((image, index) => {
      const [w, h] = image.aspectRatio.split('/').map(Number)
      const relativeHeight = w && h ? h / w : 1

      let shortestCol = 0
      for (let i = 1; i < columnCount; i++) {
        if (heights[i] < heights[shortestCol]) {
          shortestCol = i
        }
      }

      cols[shortestCol].push({ image, index })
      heights[shortestCol] += relativeHeight + 0.08
    })

    return cols
  }, [columnCount])

  const handleSelect = useCallback((index, triggerEl) => {
    lastTriggerRef.current = triggerEl
    setActiveIndex(index)
  }, [])

  const handleClose = useCallback(() => {
    setActiveIndex(null)
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }, [])

  return (
    <section
      id="gallery"
      className="w-full overflow-x-hidden bg-white py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-6 lg:px-8 xl:px-[60px]">
        <div className="mx-auto mb-10 max-w-[680px] text-center md:mb-14">
          <h2 className="text-[clamp(36px,4.2vw,54px)] leading-[1.08] font-normal tracking-[-0.04em] text-ink">
            Oncology in <span className="text-burgundy">Focus</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-[17px] leading-[1.65] text-ink md:text-[19px]">
            Highlights from oncology talks, panel discussions, and professional gatherings.
          </p>
        </div>

        <div className="grid grid-cols-2 items-start gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-[18px] xl:gap-6">
          {columns.map((colItems, colIdx) => (
            <div
              key={colIdx}
              className="flex flex-col gap-3 md:gap-4 lg:gap-[18px] xl:gap-6"
            >
              {colItems.map(({ image, index }) => (
                <GalleryImage
                  key={image.id}
                  image={image}
                  index={index}
                  priority={index < 8}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <GalleryLightbox
        images={galleryImages}
        activeIndex={activeIndex}
        onClose={handleClose}
        onNavigate={setActiveIndex}
      />
    </section>
  )
}

export default GallerySection
