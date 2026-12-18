const panels = [
  {
    title: 'Our Vision',
    description:
      'To be the first choice for cancer care through compassion, clinical excellence and personalised treatment.',
    image: '/demo/drsuresh/vision-bg.jpg',
    overlayClass: 'bg-[#7D1438]/70 group-hover:bg-[#7D1438]/60',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12 md:h-[64px] md:w-[64px]"
        aria-hidden="true"
      >
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Our Mission',
    description:
      'To provide excellent, evidence-based care for every patient while advancing cancer care for tomorrow.',
    image: '/demo/drsuresh/mission-bg.jpg',
    overlayClass: 'bg-[#102A43]/72 group-hover:bg-[#102A43]/62',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12 md:h-[64px] md:w-[64px]"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
      </svg>
    ),
  },
  {
    title: 'Our Values',
    description:
      'Compassion, integrity, respect, transparency and a commitment to personalised, patient-centred care.',
    image: '/demo/drsuresh/values-bg.jpg',
    overlayClass: 'bg-[#183D5D]/72 group-hover:bg-[#183D5D]/62',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12 md:h-[64px] md:w-[64px]"
        aria-hidden="true"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" />
      </svg>
    ),
  },
]

function VisionMissionValues() {
  return (
    <section
      aria-labelledby="vmv-heading"
      className="w-full overflow-hidden bg-ivory py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Heading & Description */}
        <div className="mx-auto mb-8 max-w-[680px] text-center">
          <p className="text-xs font-bold tracking-[0.16em] text-[#C74776] uppercase">
            GUIDING PRINCIPLES
          </p>
          <h2
            id="vmv-heading"
            className="mt-2 text-3xl font-normal tracking-tight text-[#102A43] sm:text-4xl"
          >
            Vision, Mission &amp; Values
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#486581]">
            Every consultation and treatment plan is guided by compassion, clinical excellence, and
            an unwavering commitment to patient-centred oncology care.
          </p>
        </div>

        {/* 3-Panel Grid */}
        <div className="grid w-full grid-cols-1 gap-0 overflow-hidden rounded-[8px] md:grid-cols-3">
          {panels.map((panel, idx) => (
            <article
              key={panel.title}
              className={`group relative flex min-h-[320px] w-full flex-col justify-between overflow-hidden md:min-h-[380px] lg:h-[400px] ${
                idx < 2 ? 'border-b border-white/20 md:border-r md:border-b-0' : ''
              }`}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                style={{ backgroundImage: `url('${panel.image}')` }}
                aria-hidden="true"
              />

              {/* Dark Overlay */}
              <div
                className={`absolute inset-0 transition-colors duration-500 ease-in-out ${panel.overlayClass}`}
                aria-hidden="true"
              />

              {/* Center Icon & Heading */}
              <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pt-6 pb-36 text-center text-white md:pb-40">
                <div className="transition-transform duration-500 ease-in-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                  {panel.icon}
                </div>
                <h3 className="mt-4 text-[22px] font-medium tracking-tight text-white md:text-[26px]">
                  {panel.title}
                </h3>
              </div>

              {/* Bottom Frosted Glass Description */}
              <div
                className="absolute right-4 bottom-4 left-4 z-10 rounded-[4px] border border-white/20 bg-white/12 p-5 text-left text-white backdrop-blur-[14px] transition-all duration-500 ease-in-out group-hover:-translate-y-2 group-hover:bg-white/[0.16] md:p-6 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
              >
                <span className="absolute top-2 left-2 h-1 w-1 rounded-full bg-white/80" aria-hidden="true" />
                <span className="absolute top-2 right-2 h-1 w-1 rounded-full bg-white/80" aria-hidden="true" />
                <span className="absolute bottom-2 left-2 h-1 w-1 rounded-full bg-white/80" aria-hidden="true" />
                <span className="absolute right-2 bottom-2 h-1 w-1 rounded-full bg-white/80" aria-hidden="true" />

                <p className="m-0 text-[15px] leading-[1.55] text-white md:text-[15.5px]">
                  {panel.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VisionMissionValues
