import { motion } from 'framer-motion'

export default function About() {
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
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="py-20 bg-black" id="about">
      <motion.div
        className="container-custom"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 variants={itemVariants} className="text-5xl lg:text-6xl font-black mb-16 text-center">
          <span className="text-red-600">ABOUT ME</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants} className="relative">
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative w-full aspect-square rounded-2xl overflow-hidden border-2 border-red-600 bg-gradient-to-br from-red-600 to-red-900 p-1"
            >
              <div className="w-full h-full bg-black rounded-xl flex items-center justify-center text-8xl hover:scale-110 transition-transform duration-300">
                👨‍💼
              </div>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm an experienced Full-Stack Developer specializing in building and maintaining scalable web and mobile applications using the .NET ecosystem. With 3+ years of professional experience, I have strong expertise in designing and implementing enterprise-level solutions.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Currently pursuing my Master's in Computer Science at California State University, Fullerton, I'm actively seeking Full-Stack Developer roles where I can leverage my expertise in cloud platforms, microservices architecture, and modern development practices.
            </p>
            
            <motion.div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { label: 'Experience', value: '3+' },
                { label: 'Projects', value: '15+' },
                { label: 'Technologies', value: '20+' },
                { label: 'Certifications', value: '4' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 bg-gray-950 rounded-lg border border-gray-800 hover:border-red-600 transition"
                >
                  <p className="text-2xl font-bold text-red-600">{stat.value}</p>
                  <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
