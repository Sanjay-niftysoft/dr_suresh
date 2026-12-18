import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  if (shouldReduceMotion) {
    return null
  }

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px] bg-[#851C40]"
      aria-hidden="true"
    />
  )
}

export default ScrollProgress
