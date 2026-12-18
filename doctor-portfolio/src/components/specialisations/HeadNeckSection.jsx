import { motion } from 'framer-motion'
import SpecialisationLabel from './SpecialisationLabel.jsx'
import SpecialisationHeading from './SpecialisationHeading.jsx'

const ease = [0.22, 1, 0.36, 1]
const serifFont = { fontFamily: "'Playfair Display', 'DM Serif Display', Georgia, serif" }

function HeadNeckSection({ item, sectionNumber }) {
  return (
    <section
      id={item.id}
      className="w-full scroll-mt-[110px] bg-white py-8 lg:py-10"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-start gap-10 px-[18px] sm:px-[4%] lg:grid-cols-[43fr_57fr] lg:gap-14 lg:px-[5%]">
        {/* Left Side (43%) */}
        <div>
          <SpecialisationLabel number={sectionNumber} />
          <SpecialisationHeading
            titlePrefix={item.titlePrefix}
            titleHighlight={item.titleHighlight}
            twoLine
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="mt-6 max-w-[44ch] text-[16px] leading-[1.65] text-[#252525] sm:text-[18px]"
          >
            {item.introduction}
          </motion.p>
        </div>

        {/* Right Side (57%) – Numbered Editorial List */}
        <div className="flex flex-col">
          {item.items.map((sub, idx) => {
            const num = String(idx + 1).padStart(2, '0')
            const isLast = idx === item.items.length - 1

            return (
              <div key={sub.title}>
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.13, ease }}
                  className="flex items-stretch py-[22px] sm:py-[28px]"
                >
                  <span
                    style={serifFont}
                    className="w-[68px] shrink-0 text-[44px] leading-none font-semibold text-[#8B0035] sm:w-[86px] sm:text-[58px]"
                  >
                    {num}
                  </span>

                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.13 + 0.08, ease }}
                    style={{ originY: 0 }}
                    className="w-px shrink-0 bg-[#8B0035]"
                  />

                  <div className="pl-[20px] sm:pl-[25px]">
                    <h3 className="text-[20px] font-bold text-[#151515] sm:text-[24px]">
                      {sub.title}
                    </h3>
                    <p className="mt-1.5 text-[16px] leading-[1.65] text-[#252525] sm:text-[17.5px]">
                      {sub.description}
                    </p>
                  </div>
                </motion.div>

                {!isLast && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: idx * 0.13 + 0.1, ease }}
                    style={{ originX: 0 }}
                    className="h-px w-full bg-[#8B0035] opacity-50"
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HeadNeckSection
