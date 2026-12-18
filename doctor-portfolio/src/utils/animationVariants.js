export const EASE_PREMIUM = [0.22, 1, 0.36, 1]

export const DEFAULT_VIEWPORT = { once: true, amount: 0.15 }

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: custom,
      ease: EASE_PREMIUM,
    },
  }),
}

export const fadeLeftVariant = {
  hidden: { opacity: 0, x: -24 },
  visible: (custom = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      delay: custom,
      ease: EASE_PREMIUM,
    },
  }),
}

export const fadeRightVariant = {
  hidden: { opacity: 0, x: 24 },
  visible: (custom = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      delay: custom,
      ease: EASE_PREMIUM,
    },
  }),
}

export const staggerContainerVariant = {
  hidden: {},
  visible: (stagger = 0.1) => ({
    transition: {
      staggerChildren: stagger,
    },
  }),
}

export const maskedTextVariant = {
  hidden: { y: '105%', opacity: 0 },
  visible: (custom = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.75,
      delay: custom,
      ease: EASE_PREMIUM,
    },
  }),
}

export const curtainRevealVariant = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: (custom = 0) => ({
    clipPath: 'inset(0 0% 0 0)',
    transition: {
      duration: 0.9,
      delay: custom,
      ease: EASE_PREMIUM,
    },
  }),
}
