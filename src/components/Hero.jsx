import { motion } from 'framer-motion'
import { FloatingShape } from '../animations/svgAnimations'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden pt-24">
      <motion.div className="container-custom text-center z-10">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-7xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter"
        >
          <span className="text-red-600">SAI</span>
          <br />
          <span className="text-red-600">YASWANTH</span>
          <br />
          <span className="text-red-600">REDDY</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
            Full-Stack Developer specializing in .NET, React, and Node.js
          </p>
          <p className="text-lg text-gray-500 mt-4">AWS • Azure • Microservices • 3+ Years</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-red-600 text-white font-bold text-lg hover:bg-red-700 transition"
          >
            View Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-red-600 text-red-600 font-bold text-lg hover:bg-red-600 hover:text-white transition"
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  )
}
