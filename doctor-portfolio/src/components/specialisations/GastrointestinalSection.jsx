import { motion } from 'framer-motion'
import SpecialisationLabel from './SpecialisationLabel.jsx'
import SpecialisationHeading from './SpecialisationHeading.jsx'

const ease = [0.22, 1, 0.36, 1]

function GIContentItem({ item, align = 'left', delay = 0 }) {
  const slideX = align === 'left' ? -24 : 24

  return (
    <motion.div
      initial={{ opacity: 0, x: slideX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease }}
      className="group flex flex-col justify-center rounded-xl border border-white bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#E8C3D0] hover:shadow-[0_16px_36px_rgba(139,0,53,0.12)] sm:p-6"
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FDF0F3] text-[#8B0035] transition-colors duration-300 group-hover:bg-[#8B0035] group-hover:text-white">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </span>
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: delay + 0.08, ease }}
          style={{ originX: 0 }}
          className="inline-block h-[3px] w-[50px] bg-[#8B0035]"
        />
      </div>
      <h3 className="text-[20px] font-bold text-[#151515] sm:text-[23px]">
        {item.title}
      </h3>
      <p className="mt-1.5 max-w-[36ch] text-[15.5px] leading-[1.6] text-[#252525] sm:text-[17px]">
        {item.description}
      </p>
    </motion.div>
  )
}

function GastrointestinalSection({ item, sectionNumber }) {
  const imageSrc = `${import.meta.env.BASE_URL}${item.image}`
  const leftItems = item.items.slice(0, 2)
  const rightItems = item.items.slice(2, 4)

  return (
    <motion.section
      id={item.id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease }}
      className="w-full scroll-mt-[110px] bg-[#E5F6FC] py-8 lg:py-10"
    >
      <div className="mx-auto w-full max-w-[1600px] px-[18px] sm:px-[4%] lg:px-[5%]">
        {/* Top Centre Heading */}
        <div className="mb-4 text-center lg:mb-5">
          <SpecialisationLabel number={sectionNumber} centered />
          <SpecialisationHeading
            titlePrefix={item.titlePrefix}
            titleHighlight={item.titleHighlight}
            centered
            className="xl:whitespace-nowrap"
          />
        </div>

        {/* Desktop 3-column grid (29% / 42% / 29%) with shared rows */}
        <div className="hidden lg:grid lg:grid-cols-[29fr_42fr_29fr] lg:grid-rows-2 lg:items-start lg:gap-x-6 lg:gap-y-4">
          {/* Left Top (1) */}
          <div className="col-start-1 row-start-1">
            {leftItems[0] && <GIContentItem item={leftItems[0]} align="left" delay={0.08} />}
          </div>
          {/* Left Bottom (2) */}
          <div className="col-start-1 row-start-2">
            {leftItems[1] && <GIContentItem item={leftItems[1]} align="left" delay={0.18} />}
          </div>

          {/* Centre Illustration spanning both rows */}
          <div className="col-start-2 row-span-2 row-start-1 flex items-center justify-center self-center">
            <motion.img
              src={imageSrc}
              alt={item.imageAlt}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, ease }}
              className="w-full max-w-[400px] object-contain mix-blend-multiply"
            />
          </div>

          {/* Right Top (3) */}
          <div className="col-start-3 row-start-1">
            {rightItems[0] && <GIContentItem item={rightItems[0]} align="right" delay={0.28} />}
          </div>
          {/* Right Bottom */}
          <div className="col-start-3 row-start-2">
            {rightItems[1] && <GIContentItem item={rightItems[1]} align="right" delay={0.28} />}
          </div>
        </div>

        {/* Tablet & Mobile stacked layout */}
        <div className="flex flex-col gap-8 lg:hidden">
          <div className="flex justify-center">
            <motion.img
              src={imageSrc}
              alt={item.imageAlt}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, ease }}
              className="h-[280px] w-full max-w-[420px] object-contain mix-blend-multiply sm:h-[360px]"
            />
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {item.items.map((sub, idx) => (
              <GIContentItem
                key={sub.title}
                item={sub}
                align={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx * 0.1}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default GastrointestinalSection
