import { motion } from 'framer-motion'
import { useState } from 'react'

export default function RecruiterProfile({ onClose }) {
  const [selectedSkill, setSelectedSkill] = useState(null)
  const [selectedCard, setSelectedCard] = useState(null)
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 overflow-auto"
    >
      {/* Dynamic Board Background Header */}
      <div 
        className="relative h-96 md:h-[500px] bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop)',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80"></div>
        
        {/* Red String Pattern SVG Overlay */}
        <svg className="absolute inset-0 w-full h-full" style={{ mixBlendMode: 'screen' }} opacity="0.3">
          <polyline points="100,50 300,150 500,80 700,200 900,120" stroke="#ef4444" strokeWidth="2" fill="none" />
          <polyline points="150,100 400,200 600,150 800,250" stroke="#ef4444" strokeWidth="2" fill="none" />
          <circle cx="100" cy="50" r="4" fill="#ef4444" />
          <circle cx="300" cy="150" r="4" fill="#ef4444" />
          <circle cx="500" cy="80" r="4" fill="#ef4444" />
          <circle cx="700" cy="200" r="4" fill="#ef4444" />
          <circle cx="900" cy="120" r="4" fill="#ef4444" />
        </svg>

        <motion.button
          onClick={onClose}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="absolute top-8 right-8 text-white hover:text-red-600 transition text-2xl z-10 bg-black/50 rounded-full w-12 h-12 flex items-center justify-center"
        >
          ✕
        </motion.button>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="container-custom -mt-40 relative z-10 pb-20"
      >
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-5xl md:text-6xl font-black text-white mb-3"
          >
            Sai Yaswanth Reddy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="text-xl text-red-500 font-semibold mb-2"
          >
            Actively Seeking Full-Stack Developer Roles | .Net, React, Angular, Node.js, Javascript, TypeScript, Python | Cloud (AWS/Azure) | 3 Years Experience
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.38, duration: 0.6 }}
            className="text-gray-400 mb-6"
          >
            Fullerton, California, United States
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-gray-300 text-lg leading-relaxed mb-8 max-w-3xl"
          >
            I am an experienced Full-Stack Developer specializing in building and maintaining scalable web and mobile applications using the .NET ecosystem. I have a strong background in front-end technologies such as Angular, TypeScript, and modern JavaScript frameworks, along with deep expertise in back-end development using .NET (C#), ASP.NET Core, and Node.js. My experience spans multiple domains, where I have developed responsive user interfaces, optimized database performance using SQL Server, and implemented secure authentication and authorization systems using industry best practices. In my previous roles, I have worked extensively on cloud-based applications using Microsoft Azure, along with experience in AWS and GCP. I have improved deployment efficiency by implementing CI/CD pipelines and containerization using Docker. I thrive in agile environments, collaborating with cross-functional teams and occasionally leading small development teams to deliver high-quality, scalable solutions. I have a proven track record of enhancing system performance, improving application scalability, and driving user engagement. Recently, I contributed to developing backend services and mobile-enabled solutions, ensuring reliability and performance for real-world applications. I am passionate about leveraging my expertise in .NET architecture, microservices, and distributed systems to build efficient, scalable, and impactful software solutions.
          </motion.p>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mb-8 space-y-2 text-gray-300"
          >
            <p><span className="text-red-600 font-semibold">Email:</span> yaswanth0412@gmail.com</p>
            <p><span className="text-red-600 font-semibold">LinkedIn:</span> www.linkedin.com/in/sai-yaswanthreddy-754976192</p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <button className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded hover:bg-gray-200 transition">
              ▶ Resume
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-white text-white font-bold rounded hover:bg-white/10 transition">
              ⓘ LinkedIn
            </button>
          </motion.div>

          {/* Top Skills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-white mb-4">Top Skills</h2>
            <div className="flex flex-wrap gap-3">
              {['Microservices', 'Redis', 'C#', 'Angular', 'React', 'Node.js', '.NET', 'Azure', 'AWS', 'Docker', 'TypeScript', 'Python'].map((skill, i) => (
                <span key={i} className="px-4 py-2 bg-red-600/20 border border-red-600 text-red-400 rounded-lg text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Experience</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-red-600 pl-4">
                <h3 className="text-xl font-bold text-white">Software Engineer</h3>
                <p className="text-red-500 font-semibold">GrabOn</p>
                <p className="text-gray-400 text-sm">January 2023 - July 2024 (1 year 7 months)</p>
              </div>
              <div className="border-l-4 border-red-600 pl-4">
                <h3 className="text-xl font-bold text-white">Software Engineer</h3>
                <p className="text-red-500 font-semibold">CIE IIIT Hyderabad</p>
                <p className="text-gray-400 text-sm">August 2022 - January 2023 (6 months)</p>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-white mb-4">Certifications</h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Introduction to HTML5
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Programming Fundamentals
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Hackerrank Problem Solving
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Deploy to Kubernetes in Google Cloud
              </li>
            </ul>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Education</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">California State University, Fullerton</h3>
                <p className="text-red-500 font-semibold">Masters, Computer Science</p>
                <p className="text-gray-400 text-sm">August 2024 - August 2026</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">CVR College of Engineering, Hyderabad</h3>
                <p className="text-red-500 font-semibold">Bachelor of Technology, CSE</p>
                <p className="text-gray-400 text-sm">2019 - 2023</p>
              </div>
            </div>
          </motion.div>

          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.72, duration: 0.6 }}
            className="mb-16"
          >
            {/* Backend Skills */}
            <div className="mb-16">
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.74 }}
                className="text-4xl font-black text-white mb-2 text-center"
              >
                Backend
              </motion.h2>
              <div className="w-20 h-1 bg-red-600 mx-auto mb-12"></div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {[
                  { name: 'Node.js', desc: 'Backend Runtime', icon: '⬢' },
                  { name: 'C#/.NET', desc: 'Backend Framework', icon: '#' },
                  { name: 'Python', desc: 'Programming Language', icon: '🐍' },
                  { name: 'Java', desc: 'Object-Oriented Programming', icon: '☕' },
                  { name: 'Express.js', desc: 'Web Framework', icon: '⚡' },
                ].map((skill, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.75 + i * 0.1 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                    onClick={() => setSelectedSkill(skill)}
                    className="bg-gray-900/50 border border-gray-700 hover:border-red-600 rounded-lg p-6 text-center cursor-pointer transition group"
                  >
                    <div className="text-4xl mb-3 group-hover:text-red-600 transition">{skill.icon}</div>
                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-red-600 transition">{skill.name}</h3>
                    <p className="text-gray-400 text-sm">{skill.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Cloud & DevOps Skills */}
            <div className="mb-16">
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.84 }}
                className="text-4xl font-black text-white mb-2 text-center"
              >
                Cloud & DevOps
              </motion.h2>
              <div className="w-20 h-1 bg-red-600 mx-auto mb-12"></div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {[
                  { name: 'Docker', desc: 'Containerization', icon: '🐳' },
                  { name: 'Kubernetes', desc: 'Container Orchestration', icon: '☸️' },
                  { name: 'AWS', desc: 'Cloud Platform', icon: '☁️' },
                  { name: 'Azure', desc: 'Microsoft Cloud', icon: '🔵' },
                  { name: 'CI/CD', desc: 'Continuous Integration', icon: '🔄' },
                  { name: 'GCP', desc: 'Google Cloud', icon: '⛅' },
                ].map((skill, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.85 + i * 0.1 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                    onClick={() => setSelectedSkill(skill)}
                    className="bg-gray-900/50 border border-gray-700 hover:border-red-600 rounded-lg p-6 text-center cursor-pointer transition group"
                  >
                    <div className="text-4xl mb-3 group-hover:text-red-600 transition">{skill.icon}</div>
                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-red-600 transition">{skill.name}</h3>
                    <p className="text-gray-400 text-sm">{skill.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Frontend Skills */}
            <div className="mb-16">
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.93 }}
                className="text-4xl font-black text-white mb-2 text-center"
              >
                Frontend
              </motion.h2>
              <div className="w-20 h-1 bg-red-600 mx-auto mb-12"></div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {[
                  { name: 'React', desc: 'JavaScript Library', icon: '⚛️' },
                  { name: 'Angular', desc: 'Frontend Framework', icon: '🔺' },
                  { name: 'TypeScript', desc: 'Typed JavaScript', icon: 'TS' },
                  { name: 'Tailwind CSS', desc: 'CSS Framework', icon: '🎨' },
                  { name: 'JavaScript', desc: 'Programming Language', icon: 'JS' },
                ].map((skill, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.94 + i * 0.1 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                    onClick={() => setSelectedSkill(skill)}
                    className="bg-gray-900/50 border border-gray-700 hover:border-red-600 rounded-lg p-6 text-center cursor-pointer transition group"
                  >
                    <div className="text-4xl mb-3 group-hover:text-red-600 transition">{skill.icon}</div>
                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-red-600 transition">{skill.name}</h3>
                    <p className="text-gray-400 text-sm">{skill.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Databases Skills */}
            <div>
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.02 }}
                className="text-4xl font-black text-white mb-2 text-center"
              >
                Databases
              </motion.h2>
              <div className="w-20 h-1 bg-red-600 mx-auto mb-12"></div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {[
                  { name: 'MongoDB', desc: 'NoSQL Database', icon: '🍃' },
                  { name: 'SQL Server', desc: 'Relational DB', icon: '🗄️' },
                  { name: 'PostgreSQL', desc: 'Open Source DB', icon: '🐘' },
                  { name: 'Redis', desc: 'In-Memory Cache', icon: '⚡' },
                  { name: 'Firebase', desc: 'Real-time DB', icon: '🔥' },
                ].map((skill, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.03 + i * 0.1 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                    onClick={() => setSelectedSkill(skill)}
                    className="bg-gray-900/50 border border-gray-700 hover:border-red-600 rounded-lg p-6 text-center cursor-pointer transition group"
                  >
                    <div className="text-4xl mb-3 group-hover:text-red-600 transition">{skill.icon}</div>
                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-red-600 transition">{skill.name}</h3>
                    <p className="text-gray-400 text-sm">{skill.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Selected Skill Modal */}
            {selectedSkill && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSkill(null)}
                className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-gray-900 border-2 border-red-600 rounded-lg p-8 max-w-md mx-auto text-center"
                >
                  <div className="text-6xl mb-4">{selectedSkill.icon}</div>
                  <h3 className="text-3xl font-bold text-white mb-2">{selectedSkill.name}</h3>
                  <p className="text-gray-300 mb-6">{selectedSkill.desc}</p>
                  <p className="text-gray-400 text-sm mb-6">I have professional experience with this technology and use it in my projects.</p>
                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded transition"
                  >
                    Close
                  </button>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-4xl font-black text-white mb-12">Today's Top Picks for recruiter</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { 
                  label: 'Work Permit', 
                  icon: '🛂',
                  desc: 'OPT Status & Work Authorization',
                  bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  details: 'Valid H1B sponsorship & OPT'
                },
                { 
                  label: 'Skills', 
                  icon: '⚡',
                  desc: 'Technical Expertise & Proficiencies',
                  bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  details: 'Backend, Frontend, Cloud & DevOps'
                },
                { 
                  label: 'Experience', 
                  icon: '💼',
                  desc: 'Professional Work History',
                  bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                  details: '3+ Years in Full-Stack Development'
                },
                { 
                  label: 'Certifications', 
                  icon: '🏆',
                  desc: 'Verified Professional Credentials',
                  bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                  details: '4 Professional Certifications'
                },
                { 
                  label: 'Recommendations', 
                  icon: '⭐',
                  desc: 'LinkedIn & Professional References',
                  bg: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
                  details: 'Endorsements from industry leaders'
                },
                { 
                  label: 'Projects', 
                  icon: '🚀',
                  desc: 'Portfolio of Real-World Applications',
                  bg: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                  details: 'MERN, MEAN, Full-Stack Projects'
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.25 + i * 0.1 }}
                  whileHover={{ y: -10, shadow: '0 30px 60px rgba(239, 68, 68, 0.3)' }}
                  onClick={() => setSelectedCard(item.label)}
                  className="relative overflow-hidden rounded-2xl cursor-pointer group h-72"
                >
                  {/* Background Gradient */}
                  <div 
                    className="absolute inset-0 w-full h-full"
                    style={{ background: item.bg }}
                  ></div>
                  
                  {/* Animated Background Elements */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition duration-500"></div>
                  <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/20 rounded-full blur-3xl group-hover:scale-110 transition duration-500"></div>
                  
                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent group-hover:from-black/60 transition duration-300"></div>
                  
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
                    {/* Top Section - Icon */}
                    <div className="flex justify-between items-start">
                      <div className="text-5xl group-hover:scale-110 transition duration-300 transform group-hover:translate-y-2">
                        {item.icon}
                      </div>
                      <div className="w-2 h-8 bg-red-500 rounded-full group-hover:h-12 transition duration-300"></div>
                    </div>
                    
                    {/* Bottom Section - Text */}
                    <div>
                      <h3 className="text-2xl font-black text-white mb-2 group-hover:text-red-300 transition">
                        {item.label}
                      </h3>
                      <p className="text-sm text-gray-200 mb-3 group-hover:text-white transition">
                        {item.desc}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-300">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                        {item.details}
                      </div>
                    </div>
                  </div>
                  
                  {/* Hover Border Effect */}
                  <div className="absolute inset-0 border-2 border-red-600 opacity-0 group-hover:opacity-100 transition duration-300 rounded-2xl"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Continue Watching Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.75, duration: 0.6 }}
          >
            <h2 className="text-4xl font-black text-white mb-12">Continue Watching for recruiter</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  label: 'Music', 
                  icon: '🎵',
                  desc: 'Exploring Creativity',
                  bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                },
                { 
                  label: 'Reading', 
                  icon: '📚',
                  desc: 'Tech & Engineering Insights',
                  bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                },
                { 
                  label: 'Blogs', 
                  icon: '✍️',
                  desc: 'Technical Writing & Tips',
                  bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                },
                { 
                  label: 'Contact Me', 
                  icon: '💬',
                  desc: "Let's Work Together",
                  bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.85 + i * 0.1 }}
                  whileHover={{ y: -8, shadow: '0 25px 50px rgba(239, 68, 68, 0.25)' }}
                  onClick={() => setSelectedCard(item.label)}
                  className="relative overflow-hidden rounded-2xl cursor-pointer group h-64"
                >
                  {/* Background Gradient */}
                  <div 
                    className="absolute inset-0 w-full h-full"
                    style={{ background: item.bg }}
                  ></div>
                  
                  {/* Animated Background Elements */}
                  <div className="absolute -top-16 -right-16 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition duration-500"></div>
                  <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-black/20 rounded-full blur-3xl group-hover:scale-110 transition duration-500"></div>
                  
                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent group-hover:from-black/60 transition duration-300"></div>
                  
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
                    {/* Top Section */}
                    <div className="flex justify-between items-start">
                      <div className="text-4xl group-hover:scale-110 transition duration-300 transform group-hover:translate-y-1">
                        {item.icon}
                      </div>
                      <div className="w-1.5 h-6 bg-red-500 rounded-full group-hover:h-10 transition duration-300"></div>
                    </div>
                    
                    {/* Bottom Section */}
                    <div>
                      <h3 className="text-xl font-black text-white mb-1 group-hover:text-red-300 transition">
                        {item.label}
                      </h3>
                      <p className="text-xs text-gray-200 group-hover:text-white transition">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  
                  {/* Hover Border Effect */}
                  <div className="absolute inset-0 border-2 border-red-600 opacity-0 group-hover:opacity-100 transition duration-300 rounded-2xl"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Card Details Modal */}
      {selectedCard && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedCard(null)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gray-900 border-4 border-red-600 rounded-xl p-8 max-w-2xl w-full max-h-80 overflow-y-auto"
          >
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl font-bold text-white">{selectedCard}</h2>
              <button
                onClick={() => setSelectedCard(null)}
                className="text-white hover:text-red-600 text-3xl"
              >
                ✕
              </button>
            </div>

            {selectedCard === 'Work Permit' && (
              <div>
                <p className="text-gray-300 mb-4">🛂 <span className="text-red-500 font-semibold">Work Authorization:</span> Currently on Optional Practical Training (OPT) in the United States</p>
                <p className="text-gray-300 mb-4">Valid until: August 2026</p>
                <p className="text-gray-300">I am a Master's student at California State University, Fullerton, eligible for extended OPT benefits and actively seeking full-time employment opportunities.</p>
              </div>
            )}

            {selectedCard === 'Skills' && (
              <div className="space-y-3">
                <p className="text-gray-300"><span className="text-red-500 font-semibold">Backend:</span> Node.js, C#/.NET, Python, Java</p>
                <p className="text-gray-300"><span className="text-red-500 font-semibold">Frontend:</span> React, Angular, TypeScript, Tailwind CSS</p>
                <p className="text-gray-300"><span className="text-red-500 font-semibold">Cloud & DevOps:</span> AWS, Azure, Docker, Kubernetes, CI/CD</p>
                <p className="text-gray-300"><span className="text-red-500 font-semibold">Databases:</span> MongoDB, SQL Server, PostgreSQL, Redis</p>
              </div>
            )}

            {selectedCard === 'Experience' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">🏢 GrabOn - Software Engineer</h3>
                  <p className="text-gray-400 text-sm mb-2">January 2023 - July 2024 (1 year 7 months)</p>
                  <p className="text-gray-300">Developed and maintained full-stack applications using React, Node.js, and cloud technologies</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">🏫 CIE IIIT Hyderabad - Software Engineer</h3>
                  <p className="text-gray-400 text-sm mb-2">August 2022 - January 2023 (6 months)</p>
                  <p className="text-gray-300">Built and optimized backend services and APIs for research projects</p>
                </div>
              </div>
            )}

            {selectedCard === 'Certifications' && (
              <div className="space-y-3">
                <p className="text-gray-300">✓ Introduction to HTML5</p>
                <p className="text-gray-300">✓ Programming Fundamentals</p>
                <p className="text-gray-300">✓ Hackerrank Problem Solving</p>
                <p className="text-gray-300">✓ Deploy to Kubernetes in Google Cloud</p>
              </div>
            )}

            {selectedCard === 'Recommendations' && (
              <div className="space-y-4">
                <p className="text-gray-300">Recommendations from colleagues and managers highlighting expertise in:</p>
                <p className="text-gray-300">• Full-stack development and system architecture</p>
                <p className="text-gray-300">• Cloud deployment and DevOps practices</p>
                <p className="text-gray-300">• Team collaboration and problem-solving</p>
                <p className="text-gray-400 text-sm mt-4">View my LinkedIn for detailed recommendations →</p>
              </div>
            )}

            {selectedCard === 'Projects' && (
              <div className="space-y-4">
                <p className="text-gray-300">🎯 Full-stack projects showcasing:</p>
                <p className="text-gray-300">• E-commerce platforms with payment integration</p>
                <p className="text-gray-300">• Real-time applications with WebSockets</p>
                <p className="text-gray-300">• Microservices architecture and deployment</p>
                <p className="text-gray-300">• Cloud-native applications on AWS & Azure</p>
                <p className="text-gray-400 text-sm mt-4">View projects in the main portfolio section →</p>
              </div>
            )}

            {selectedCard === 'Music' && (
              <div>
                <p className="text-gray-300">🎵 I enjoy exploring different genres and artists when not coding.</p>
                <p className="text-gray-300 mt-4">Music helps me stay creative and focused during development sessions!</p>
              </div>
            )}

            {selectedCard === 'Reading' && (
              <div>
                <p className="text-gray-300">📚 I regularly read about:</p>
                <p className="text-gray-300 mt-3">• System design and architecture patterns</p>
                <p className="text-gray-300">• Latest technologies and frameworks</p>
                <p className="text-gray-300">• Software engineering best practices</p>
              </div>
            )}

            {selectedCard === 'Blogs' && (
              <div>
                <p className="text-gray-300">✍️ I write about:</p>
                <p className="text-gray-300 mt-3">• Technical tutorials and how-tos</p>
                <p className="text-gray-300">• My journey in software engineering</p>
                <p className="text-gray-300">• Tips and tricks for developers</p>
              </div>
            )}

            {selectedCard === 'Contact Me' && (
              <div className="space-y-4">
                <div>
                  <p className="text-red-500 font-semibold mb-2">📧 Email</p>
                  <p className="text-gray-300">yaswanth0412@gmail.com</p>
                </div>
                <div>
                  <p className="text-red-500 font-semibold mb-2">💼 LinkedIn</p>
                  <p className="text-gray-300">www.linkedin.com/in/sai-yaswanthreddy-754976192</p>
                </div>
                <div>
                  <p className="text-red-500 font-semibold mb-2">📍 Location</p>
                  <p className="text-gray-300">Fullerton, California, United States</p>
                </div>
              </div>
            )}

            <button
              onClick={() => setSelectedCard(null)}
              className="mt-8 w-full px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}
