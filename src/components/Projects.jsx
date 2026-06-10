import { motion } from 'framer-motion'

export default function Projects() {
  const projects = [
    {
      title: 'MERN E-Commerce',
      description: 'Modern e-commerce platform built with MERN stack, Redux Toolkit state management, Material UI, and RESTful APIs',
      tags: ['React', 'Node.js', 'MongoDB', 'Redux'],
      github: 'https://github.com/saiyaswanth0412/mern-ecommerce',
      gradient: 'from-blue-500 to-cyan-500',
      icon: '🛍️',
    },
    {
      title: 'MEAN Stack Application',
      description: 'Full-stack application using MongoDB, Express, Angular, and Node.js with TypeScript for type-safe development',
      tags: ['Angular', 'Node.js', 'MongoDB', 'TypeScript'],
      github: 'https://github.com/saiyaswanth0412/MEAN_STACK',
      gradient: 'from-green-500 to-emerald-500',
      icon: '⚙️',
    },
    {
      title: 'Movie Ticket Booking',
      description: 'Movie ticket booking system built with TypeScript, featuring reservation management and user authentication',
      tags: ['TypeScript', 'React', 'Node.js', 'Database'],
      github: 'https://github.com/saiyaswanth0412/movie-ticket',
      gradient: 'from-purple-500 to-pink-500',
      icon: '🎬',
    },
    {
      title: 'Angular Shopping App',
      description: 'E-commerce shopping application built with Angular and TypeScript with dynamic product management',
      tags: ['Angular', 'TypeScript', 'RxJS', 'Material'],
      github: 'https://github.com/saiyaswanth0412/angular-shopping-app',
      gradient: 'from-yellow-500 to-orange-500',
      icon: '🛒',
    },
    {
      title: 'Load Balancers',
      description: 'Load balancing implementation using JavaScript with clustering for distributed system management',
      tags: ['JavaScript', 'Clustering', 'DevOps', 'Performance'],
      github: 'https://github.com/saiyaswanth0412/Load_Balancers',
      gradient: 'from-red-500 to-pink-500',
      icon: '⚡',
    },
    {
      title: 'Doceasy',
      description: 'JavaScript application for document management and easy file handling',
      tags: ['JavaScript', 'Web App', 'Frontend', 'Utilities'],
      github: 'https://github.com/saiyaswanth0412/Doceasy',
      gradient: 'from-indigo-500 to-blue-500',
      icon: '📄',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
    hover: {
      y: -15,
      boxShadow: '0 25px 50px rgba(59, 130, 246, 0.3)',
      transition: { duration: 0.3 },
    },
  }

  return (
    <section className="py-20 bg-black" id="projects">
      <motion.div
        className="container-custom"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl lg:text-6xl font-black mb-16 text-center"
        >
          <span className="text-red-600">FEATURED WORK</span>
        </motion.h2>

        <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover="hover"
              className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-gray-800 hover:border-red-600 transition cursor-pointer group"
            >
              {/* Project Header */}
              <div className={`h-32 bg-${project.gradient} opacity-20 relative overflow-hidden bg-red-900/30`}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute -bottom-10 -right-10 text-8xl opacity-20"
                >
                  {project.icon}
                </motion.div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-red-600 transition">{project.title}</h3>
                  <span className="text-3xl">{project.icon}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 bg-gray-700 text-blue-300 text-xs rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* GitHub Link */}
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                    className="inline-block px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-sm font-semibold transition"
                >
                  View Project →
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
