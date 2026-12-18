import { motion } from 'framer-motion'
import SpecialisationLabel from './SpecialisationLabel.jsx'
import SpecialisationHeading from './SpecialisationHeading.jsx'

const ease = [0.22, 1, 0.36, 1]

function DefaultSpecialisationSection({ item, sectionNumber }) {
  const imageSrc = item.image ? `${import.meta.env.BASE_URL}${item.image}` : null

  return (
    <section
      id={item.id}
      className="w-full scroll-mt-[110px] bg-white py-8 lg:py-10"
    >
      <div className="mx-auto w-full max-w-[1600px] px-[18px] sm:px-[4%] lg:px-[5%]">
        <SpecialisationLabel number={sectionNumber} />
        <SpecialisationHeading
          titlePrefix={item.titlePrefix || item.title}
          titleHighlight={item.titleHighlight || ''}
        />
        {item.introduction && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease }}
            className="mt-5 max-w-[60ch] text-[16px] leading-[1.65] text-[#252525] sm:text-[18px]"
          >
            {item.introduction}
          </motion.p>
        )}

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {item.items?.map((sub, idx) => (
            <motion.div
              key={sub.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease }}
              className="border-l-[3px] border-[#8B0035] pl-6"
            >
              <h3 className="text-[20px] font-bold text-[#151515] sm:text-[23px]">
                {sub.title}
              </h3>
              <p className="mt-1.5 text-[16px] leading-[1.65] text-[#252525] sm:text-[17.5px]">
                {sub.description}
              </p>
            </motion.div>
          ))}
        </div>

        {imageSrc && (
          <div className="mt-10 flex justify-center">
            <img
              src={imageSrc}
              alt={item.imageAlt || item.title}
              className="max-h-[380px] w-auto object-contain"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default DefaultSpecialisationSection
