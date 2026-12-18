import { motion, useReducedMotion } from 'framer-motion'
import { DEFAULT_VIEWPORT, EASE_PREMIUM } from '../../utils/animationVariants.js'

function AnimatedLine({
  direction = 'horizontal',
  delay = 0,
  duration = 0.6,
  immediate = false,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion()
  const isVertical = direction === 'vertical'

  if (shouldReduceMotion) {
    return <div className={className} aria-hidden="true" />
  }

  const initial = isVertical ? { scaleY: 0 } : { scaleX: 0 }
  const target = isVertical ? { scaleY: 1 } : { scaleX: 1 }
  const origin = isVertical ? 'top' : 'left'

  const animProps = immediate
    ? { initial, animate: target }
    : { initial, whileInView: target, viewport: DEFAULT_VIEWPORT }

  return (
    <motion.div
      {...animProps}
      transition={{ duration, delay, ease: EASE_PREMIUM }}
      style={{ transformOrigin: origin }}
      className={className}
      aria-hidden="true"
    />
  )
}

export default AnimatedLine
