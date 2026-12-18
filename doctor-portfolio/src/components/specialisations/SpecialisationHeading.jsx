import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

function SpecialisationHeading({
  titlePrefix,
  titleHighlight,
  twoLine = false,
  centered = false,
  className = '',
}) {
  return (
    <div className="overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease }}
        className={`text-[38px] leading-[1.08] font-normal tracking-tight md:text-[54px] lg:text-[64px] ${
          centered ? 'text-center' : 'text-left'
        } ${className}`}
      >
        <span className="text-[#000000]">{titlePrefix}</span>
        {twoLine ? <br /> : ' '}
        <span className="text-[#851C40]">{titleHighlight}</span>
      </motion.h2>
    </div>
  )
}

export default SpecialisationHeading
