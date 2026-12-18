import { motion, useReducedMotion } from 'framer-motion'
import { DEFAULT_VIEWPORT } from '../../utils/animationVariants.js'

function StaggerContainer({ children, stagger = 0.1, delayChildren = 0, className = '', ...props }) {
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
      initial="hidden"
      whileInView="visible"
      viewport={DEFAULT_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default StaggerContainer
