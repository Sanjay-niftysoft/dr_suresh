import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { DEFAULT_VIEWPORT, EASE_PREMIUM } from '../../utils/animationVariants.js'

function FloatingImage({ src, alt, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    setIsDesktop(mq.matches)
    const onChange = (e) => setIsDesktop(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  if (shouldReduceMotion) {
    return <img src={src} alt={alt} className={className} />
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={DEFAULT_VIEWPORT}
      transition={{ duration: 0.9, delay, ease: EASE_PREMIUM }}
    >
      <motion.img
        src={src}
        alt={alt}
        className={className}
        animate={isDesktop ? { y: [0, -5, 0] } : undefined}
        transition={
          isDesktop
            ? {
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : undefined
        }
      />
    </motion.div>
  )
}

export default FloatingImage
