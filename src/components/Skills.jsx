import { motion } from 'framer-motion'

export default function Skills() {
  const skillCategories = [
    {
      category: 'Backend & Languages',
      skills: [
        { name: 'C#', level: 85 },
        { name: '.NET Core', level: 80 },
        { name: 'Node.js', level: 90 },
        { name: 'ASP.NET', level: 75 },
        { name: 'Python', level: 70 },
        { name: 'SQL Server', level: 85 },
      ],
    },
    {
      category: 'Frontend',
      skills: [
        { name: 'React', level: 90 },
        { name: 'Angular', level: 85 },
        { name: 'TypeScript', level: 88 },
        { name: 'JavaScript', level: 92 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'Tailwind CSS', level: 88 },
      ],
    },
    {
      category: 'Cloud & DevOps',
      skills: [
        { name: 'Azure', level: 82 },
        { name: 'AWS', level: 75 },
        { name: 'GCP', level: 70 },
        { name: 'Docker', level: 85 },
        { name: 'Kubernetes', level: 75 },
        { name: 'CI/CD Pipelines', level: 80 },
      ],
    },
    {
      category: 'Specializations',
      skills: [
        { name: 'Microservices', level: 85 },
        { name: 'Redis', level: 80 },
        { name: 'RESTful APIs', level: 90 },
        { name: 'Database Optimization', level: 82 },
        { name: 'Authentication/Authorization', level: 88 },
        { name: 'Agile Development', level: 90 },
      ],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 bg-black border-t border-gray-900" id="skills">
      <motion.div
        className="container-custom"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 variants={itemVariants} className="text-5xl lg:text-6xl font-black mb-16 text-center">
          <span className="text-red-600">SKILLS & EXPERTISE</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6\">
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={itemVariants} className="bg-gray-950 p-6 rounded-lg border border-gray-800">
              <h3 className="text-lg font-bold mb-6 text-red-600 uppercase tracking-wide">{category.category}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-400">{skill.name}</span>
                      <span className="text-xs text-red-600">{skill.level}%</span>
                    </div>
                    <motion.div
                      className="h-2 bg-gray-800 rounded-full overflow-hidden"
                      initial={{ backgroundColor: 'rgb(31, 41, 55)' }}
                    >
                      <motion.div
                        className="h-full bg-red-600"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        viewport={{ once: true }}
                      />
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
