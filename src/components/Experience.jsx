import { motion } from 'framer-motion'

export default function Experience() {
  const experiences = [
    {
      company: 'GrabOn',
      position: 'Software Engineer',
      duration: 'January 2023 - July 2024 (1 year 7 months)',
      location: 'India',
      highlights: [
        'Developed and maintained scalable web applications using React and .NET',
        'Optimized database performance and implemented caching strategies with Redis',
        'Collaborated with cross-functional teams in an agile environment',
      ],
    },
    {
      company: 'CIE IIIT Hyderabad',
      position: 'Software Engineer',
      duration: 'August 2022 - January 2023 (6 months)',
      location: 'India',
      highlights: [
        'Built robust backend services using .NET Core and ASP.NET',
        'Implemented RESTful APIs and database optimization techniques',
        'Contributed to infrastructure improvements and deployment pipelines',
      ],
    },
  ]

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
    <section className="py-20 bg-black border-t border-gray-900" id="experience">
      <motion.div
        className="container-custom"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 variants={itemVariants} className="text-5xl lg:text-6xl font-black mb-16 text-center">
          <span className="text-red-600">EXPERIENCE</span>
        </motion.h2>

        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gray-950 p-8 rounded-lg border-l-4 border-red-600 border-t border-gray-800 border-r border-gray-800 border-b border-gray-800"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-red-600">{exp.company}</h3>
                <p className="text-xl text-gray-300 mt-1">{exp.position}</p>
                </div>
              </div>

              <p className="text-sm text-gray-400 mb-4">
                {exp.duration} • {exp.location}
              </p>

              <ul className="space-y-2">
                {exp.highlights.map((highlight, i) => (
                  <li key={i} className="text-gray-300 flex items-start">
                    <span className="text-red-600 mr-3 mt-1">▸</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
