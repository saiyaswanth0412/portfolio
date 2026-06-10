import { motion } from 'framer-motion'

export const AnimatedSVG = ({ children, delay = 0, duration = 0.6 }) => {
  return (
    <motion.svg
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration }}
      viewBox="0 0 100 100"
      className="w-full h-full"
    >
      {children}
    </motion.svg>
  )
}

export const FloatingShape = ({ children, delay = 0 }) => {
  return (
    <motion.div
      animate={{ y: [0, -20, 0] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  )
}

export const DrawSVGPath = ({ delay = 0 }) => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 2,
        delay,
        ease: 'easeInOut',
      },
    },
  }

  return pathVariants
}
