import { motion, useReducedMotion } from 'framer-motion'
import { DEFAULT_VIEWPORT, EASE_PREMIUM } from '../../utils/animationVariants.js'

function ImageReveal({
  src,
  alt,
  className = '',
  containerClassName = '',
  delay = 0,
  duration = 1,
  immediate = false,
  hoverZoom = true,
  overlayColor = '#EDF8FF',
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <div className={`overflow-hidden ${containerClassName}`}>
        <img src={src} alt={alt} className={className} />
      </div>
    )
  }

  const revealProps = immediate
    ? { initial: { clipPath: 'inset(0 100% 0 0)' }, animate: { clipPath: 'inset(0 0% 0 0)' } }
    : {
        initial: { clipPath: 'inset(0 100% 0 0)' },
        whileInView: { clipPath: 'inset(0 0% 0 0)' },
        viewport: DEFAULT_VIEWPORT,
      }

  const scaleProps = immediate
    ? { initial: { scale: 1.08 }, animate: { scale: 1 } }
    : {
        initial: { scale: 1.08 },
        whileInView: { scale: 1 },
        viewport: DEFAULT_VIEWPORT,
      }

  const overlayProps = immediate
    ? { initial: { x: '0%' }, animate: { x: '100%' } }
    : {
        initial: { x: '0%' },
        whileInView: { x: '100%' },
        viewport: DEFAULT_VIEWPORT,
      }

  return (
    <motion.div
      {...revealProps}
      transition={{ duration, delay, ease: EASE_PREMIUM }}
      className={`relative overflow-hidden ${containerClassName}`}
    >
      <motion.img
        src={src}
        alt={alt}
        {...scaleProps}
        whileHover={hoverZoom ? { scale: 1.035 } : undefined}
        transition={{ duration: 0.6, ease: EASE_PREMIUM }}
        className={className}
      />
      <motion.div
        {...overlayProps}
        transition={{ duration: duration * 0.85, delay, ease: EASE_PREMIUM }}
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: overlayColor }}
        aria-hidden="true"
      />
    </motion.div>
  )
}

export default ImageReveal
