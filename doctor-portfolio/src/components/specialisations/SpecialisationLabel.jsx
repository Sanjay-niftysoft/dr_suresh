import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

function SpecialisationLabel({ number, centered = false }) {
  return (
    <div
      className={`mb-4 flex items-center gap-3 ${centered ? 'justify-center' : 'justify-start'}`}
    >
      {!centered && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease }}
          style={{ originX: 0 }}
          className="inline-block h-[2px] w-16 bg-[#BD718C]"
        />
      )}
      <motion.span
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease }}
        className="text-[14px] font-bold tracking-[0.14em] text-[#851C40] uppercase"
      >
        SPECIALISATION {number}
      </motion.span>
    </div>
  )
}

export default SpecialisationLabel
