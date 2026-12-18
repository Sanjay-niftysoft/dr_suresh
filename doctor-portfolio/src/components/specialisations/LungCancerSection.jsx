import { motion } from 'framer-motion'
import SpecialisationLabel from './SpecialisationLabel.jsx'
import SpecialisationHeading from './SpecialisationHeading.jsx'

const ease = [0.22, 1, 0.36, 1]
const serifFont = { fontFamily: "'Playfair Display', 'DM Serif Display', Georgia, serif" }

function LungCancerSection({ item, sectionNumber }) {
  const imageSrc = `${import.meta.env.BASE_URL}${item.image}`

  return (
    <section
      id={item.id}
      className="w-full scroll-mt-[110px] overflow-hidden bg-white"
    >
      <div className="grid w-full grid-cols-1 lg:grid-cols-[46fr_54fr]">
        {/* Left Side (46%) – Full-bleed Ice Blue */}
        <div className="relative flex min-h-[280px] items-center justify-center bg-[#E5F6FC] px-6 py-8 sm:min-h-[340px] lg:min-h-[460px] lg:px-10 lg:py-10">
          <motion.img
            src={imageSrc}
            alt={item.imageAlt}
            initial={{ opacity: 0, x: -28, scale: 0.94 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease }}
            className="relative z-10 h-[250px] w-[90%] max-w-[480px] object-contain mix-blend-multiply sm:h-[320px] lg:h-auto"
          />
        </div>

        {/* Right Side (54%) – White Timeline */}
        <div className="flex flex-col justify-center bg-white px-[18px] py-8 sm:px-[clamp(32px,5vw,85px)] lg:py-12">
          <SpecialisationLabel number={sectionNumber} />
          <SpecialisationHeading
            titlePrefix={item.titlePrefix}
            titleHighlight={item.titleHighlight}
          />

          <div className="mt-8 flex flex-col">
            {item.items.map((step, idx) => {
              const isLast = idx === item.items.length - 1

              return (
                <div key={step.title} className="relative flex items-start gap-5 pb-8 last:pb-0">
                  {/* Vertical connecting line */}
                  {!isLast && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.6, delay: idx * 0.14 + 0.1, ease }}
                      style={{ originY: 0 }}
                      className="absolute top-[22px] left-[9px] h-[calc(100%-22px)] w-[2px] bg-[#8B0035]"
                    />
                  )}

                  {/* Hollow circular marker */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.14, ease }}
                    className="relative z-10 mt-1 h-[20px] w-[20px] shrink-0 rounded-full border-2 border-[#8B0035] bg-white"
                  />

                  {/* Content */}
                  <motion.div
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: idx * 0.14 + 0.05, ease }}
                  >
                    <h3 className="text-[20px] font-bold text-[#151515] sm:text-[23px]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-[46ch] text-[16px] leading-[1.65] text-[#252525] sm:text-[17.5px]">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LungCancerSection
