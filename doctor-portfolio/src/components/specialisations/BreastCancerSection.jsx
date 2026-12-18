import { motion } from 'framer-motion'
import SpecialisationLabel from './SpecialisationLabel.jsx'
import SpecialisationHeading from './SpecialisationHeading.jsx'

const ease = [0.22, 1, 0.36, 1]
const serifFont = { fontFamily: "'Playfair Display', 'DM Serif Display', Georgia, serif" }

function BreastCancerSection({ item, sectionNumber }) {
  const imageSrc = `${import.meta.env.BASE_URL}${item.image}`

  return (
    <section
      id={item.id}
      className="relative w-full scroll-mt-[110px] overflow-hidden bg-white py-8 lg:py-10"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-[18px] sm:px-[4%] lg:grid-cols-2 lg:gap-12 lg:px-[5%]">
        {/* Left Content (50%) */}
        <div className="order-1">
          <SpecialisationLabel number={sectionNumber} />
          <SpecialisationHeading
            titlePrefix={item.titlePrefix}
            titleHighlight={item.titleHighlight}
            className="lg:whitespace-nowrap"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="mt-5 max-w-[54ch] text-[16px] leading-[1.65] text-[#252525] sm:text-[18px]"
          >
            {item.introduction}
          </motion.p>

          <div className="mt-8 flex flex-col gap-[30px]">
            {item.items.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.15 + idx * 0.12, ease }}
                className="border-l-[3px] border-[#8B0035] pl-6"
              >
                <h3 className="text-[20px] font-bold text-[#151515] sm:text-[23px]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-[16px] leading-[1.65] text-[#252525] sm:text-[17.5px]">
                  {group.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Illustration (50%) */}
        <div className="relative order-2 flex items-center justify-center lg:justify-end">
          {/* Subtle pink watercolor glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full bg-[#FCEEF2] opacity-70 blur-3xl"
          />

          <motion.img
            src={imageSrc}
            alt={item.imageAlt}
            initial={{ opacity: 0, scale: 0.94, x: 24 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease }}
            className="relative z-10 h-[260px] w-full max-w-[460px] object-contain mix-blend-multiply sm:h-[320px] lg:h-auto lg:max-h-[440px]"
          />
        </div>
      </div>
    </section>
  )
}

export default BreastCancerSection
