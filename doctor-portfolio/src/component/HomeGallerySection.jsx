import { useState } from 'react'

const initialImages = [
  '/demo/drsuresh/Dr-Suresh-Gallery/gallery-01.jpg',
  '/demo/drsuresh/Dr-Suresh-Gallery/gallery-02.jpg',
  '/demo/drsuresh/Dr-Suresh-Gallery/gallery-03.jpg',
  '/demo/drsuresh/Dr-Suresh-Gallery/gallery-04.jpg',
  '/demo/drsuresh/Dr-Suresh-Gallery/gallery-05.jpg',
  '/demo/drsuresh/Dr-Suresh-Gallery/gallery-06.jpg',
]

const extraImages = [
  '/demo/drsuresh/Dr-Suresh-Gallery/gallery-07.jpg',
  '/demo/drsuresh/Dr-Suresh-Gallery/gallery-08.jpg',
]

function HomeGallerySection() {
  const [showAll, setShowAll] = useState(false)

  return (
    <section id="gallery" className="w-full border-t border-burgundy/20 bg-ivory py-12 md:py-16">
      <div className="section-inner">
        <div className="mb-8">
          <h2 className="text-[clamp(36px,4.2vw,54px)] leading-[1.08] font-normal tracking-[-0.04em] text-ink">
            Oncology in <span className="text-burgundy">Focus</span>
          </h2>
          <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.65] text-ink">
            Highlights from oncology talks, panel discussions, and professional gatherings.
          </p>
        </div>

        {/* Bento collage: 6 images */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Top-left large tile */}
          <div className="overflow-hidden md:col-span-6 md:row-span-2">
            <img
              src={initialImages[0]}
              alt="Dr. Suresh Gallery 1"
              className="h-[260px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03] md:h-full md:min-h-[380px]"
            />
          </div>

          {/* Top-right 2 small tiles */}
          <div className="overflow-hidden md:col-span-3">
            <img
              src={initialImages[1]}
              alt="Dr. Suresh Gallery 2"
              className="h-[180px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
          <div className="overflow-hidden md:col-span-3">
            <img
              src={initialImages[2]}
              alt="Dr. Suresh Gallery 3"
              className="h-[180px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          {/* Middle-right wide tile */}
          <div className="overflow-hidden md:col-span-6">
            <img
              src={initialImages[3]}
              alt="Dr. Suresh Gallery 4"
              className="h-[184px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          {/* Bottom row: 2 tiles + 3rd tile or expanded */}
          <div className="overflow-hidden md:col-span-4">
            <img
              src={initialImages[4]}
              alt="Dr. Suresh Gallery 5"
              className="h-[220px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
          <div className="overflow-hidden md:col-span-4">
            <img
              src={initialImages[5]}
              alt="Dr. Suresh Gallery 6"
              className="h-[220px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
          <div className="overflow-hidden md:col-span-4">
            <img
              src={extraImages[0]}
              alt="Dr. Suresh Gallery 7"
              className="h-[220px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Expanded images when See More is clicked */}
        {showAll && (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="overflow-hidden md:col-span-6">
              <img
                src={extraImages[1]}
                alt="Dr. Suresh Gallery 8"
                className="h-[240px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-[10px] bg-burgundy px-7 py-3 text-xs font-bold tracking-[0.12em] text-ivory uppercase transition-colors hover:bg-[#610f2b]"
          >
            {showAll ? 'See Less' : 'See More'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default HomeGallerySection
