import { motion, useReducedMotion } from 'framer-motion'
import { DEFAULT_VIEWPORT, EASE_PREMIUM } from '../../utils/animationVariants.js'

function TextReveal({ children, delay = 0, duration = 0.75, immediate = false, className = '' }) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <span className={`block ${className}`}>{children}</span>
  }

  const animProps = immediate
    ? { initial: { y: '105%', opacity: 0 }, animate: { y: '0%', opacity: 1 } }
    : {
        initial: { y: '105%', opacity: 0 },
        whileInView: { y: '0%', opacity: 1 },
        viewport: DEFAULT_VIEWPORT,
      }

  return (
    <span className="block overflow-hidden">
      <motion.span
        {...animProps}
        transition={{ duration, delay, ease: EASE_PREMIUM }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default TextReveal
