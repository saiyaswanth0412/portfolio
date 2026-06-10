import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-black border-t border-gray-900 py-12"
    >
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-black text-red-600 mb-4">
              SYR
            </h3>
            <p className="text-gray-400 text-sm">Full-Stack Developer crafting scalable solutions with modern technologies.</p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#about" className="hover:text-red-600 transition">About</a></li>
              <li><a href="#projects" className="hover:text-red-600 transition">Projects</a></li>
              <li><a href="#skills" className="hover:text-red-600 transition">Skills</a></li>
              <li><a href="#contact" className="hover:text-red-600 transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Tech Stack</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>.NET | React | Node.js</li>
              <li>TypeScript | MongoDB</li>
              <li>Azure | AWS</li>
              <li>Docker | Kubernetes</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="https://github.com/saiyaswanth0412" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/sai-yaswanthreddy-754976192" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition">LinkedIn</a></li>
              <li><a href="mailto:yaswanth0412@gmail.com" className="hover:text-red-600 transition">Email</a></li>
            </ul>
          </div>
        </div>

        <motion.div
          className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p>&copy; {currentYear} Sai Yaswanth Reddy. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Designed & Built with <span className="text-red-500">❤️</span> using React & Tailwind CSS</p>
        </motion.div>
      </div>
    </motion.footer>
  )
}
