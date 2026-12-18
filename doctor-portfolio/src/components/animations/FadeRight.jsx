import { motion, useReducedMotion } from 'framer-motion'
import { DEFAULT_VIEWPORT, EASE_PREMIUM } from '../../utils/animationVariants.js'

function FadeRight({ children, delay = 0, duration = 0.7, x = 24, className = '', ...props }) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={DEFAULT_VIEWPORT}
      transition={{ duration, delay, ease: EASE_PREMIUM }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default FadeRight
