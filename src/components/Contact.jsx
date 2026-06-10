import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', message: '' })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="py-20 bg-black border-t border-gray-900 relative overflow-hidden" id="contact">
      <motion.div
        className="container-custom"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 variants={itemVariants} className="text-5xl lg:text-6xl font-black mb-16 text-center">
          <span className="text-red-600">LET'S CONNECT</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto items-center">
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-2xl font-semibold">Let's Work Together</h3>
            <p className="text-gray-300">
              I'm always interested in hearing about new projects and opportunities.
            </p>
            <div className="space-y-4">
              <div>
                <p className="font-semibold mb-1">Email</p>
                <p className="text-red-600">yaswanth0412@gmail.com</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Location</p>
                <p className="text-gray-400">Fullerton, California, United States</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Social & Links</p>
                <div className="text-gray-400 space-y-2">
                  <p><a href="https://github.com/saiyaswanth0412" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-500 transition">GitHub</a></p>
                  <p><a href="https://www.linkedin.com/in/sai-yaswanthreddy-754976192" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-500 transition">LinkedIn</a></p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-lg text-gray-300 placeholder-gray-600 focus:outline-none focus:border-red-600 transition"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-lg text-gray-300 placeholder-gray-600 focus:outline-none focus:border-red-600 transition"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-lg text-gray-300 placeholder-gray-600 focus:outline-none focus:border-red-600 transition"
              required
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition"
            >
              {submitted ? '✓ Message Sent!' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </motion.div>

      {/* Background glow */}
      <motion.div
        className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
    </section>
  )
}
