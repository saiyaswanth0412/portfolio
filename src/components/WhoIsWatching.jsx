import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import RecruiterProfile from './RecruiterProfile'

export default function WhoIsWatching({ onSelect }) {
  const [showScreen, setShowScreen] = useState(true)
  const [showProfiles, setShowProfiles] = useState(false)
  const [selected, setSelected] = useState(null)
  const [showName, setShowName] = useState(true)
  const [showRecruiterProfile, setShowRecruiterProfile] = useState(false)

  const profiles = [
    { id: 1, name: 'Recruiter', color: 'from-cyan-500 to-blue-500', icon: '👔' },
    { id: 2, name: 'Developer', color: 'from-gray-500 to-gray-700', icon: '💻' },
    { id: 3, name: 'Stalker', color: 'from-red-600 to-red-800', icon: '🔴' },
    { id: 4, name: 'Adventurer', color: 'from-yellow-500 to-orange-500', icon: '🎯' },
  ]

  // Netflix sound effect (using Web Audio API)
  const playNetflixSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const now = audioContext.currentTime

    // Create oscillators for Netflix "ta-dum" sound
    const notes = [
      { freq: 659.25, time: now, duration: 0.1 },
      { freq: 493.88, time: now + 0.1, duration: 0.1 },
      { freq: 587.33, time: now + 0.2, duration: 0.3 },
    ]

    notes.forEach(({ freq, time, duration }) => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()

      osc.frequency.value = freq
      osc.connect(gain)
      gain.connect(audioContext.destination)

      gain.gain.setValueAtTime(0.3, time)
      gain.gain.exponentialRampToValueAtTime(0.01, time + duration)

      osc.start(time)
      osc.stop(time + duration)
    })
  }

  useEffect(() => {
    // Show name first, then transition to profiles after 3 seconds
    const nameTimer = setTimeout(() => {
      setShowName(false)
      playNetflixSound()
      setShowProfiles(true)
    }, 3000)

    return () => clearTimeout(nameTimer)
  }, [])

  const handleSelect = (profile) => {
    setSelected(profile.id)
    playNetflixSound()
    setTimeout(() => {
      if (profile.name === 'Recruiter') {
        setShowRecruiterProfile(true)
      } else {
        setShowScreen(false)
        onSelect?.(profile)
      }
    }, 500)
  }

  if (!showScreen) return null

  // Show recruiter profile if selected
  if (showRecruiterProfile) {
    return <RecruiterProfile onClose={() => setShowRecruiterProfile(false)} />
  }

  // Show name screen first
  if (showName) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black z-50 flex items-center justify-center"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-7xl md:text-8xl font-black text-white tracking-wider"
        >
          SAI YASWANTH
          <span className="text-red-600">REDDY</span>
        </motion.h1>
      </motion.div>
    )
  }

  // Show "Who's Watching?" screen with profiles
  if (!showProfiles) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center"
    >
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-6xl md:text-7xl font-black text-white mb-20 tracking-wider"
      >
        Who's Watching?
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-wrap gap-8 md:gap-12 justify-center"
      >
        {profiles.map((profile, index) => (
          <motion.div
            key={profile.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + index * 0.15 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(profile)}
            className="cursor-pointer group"
          >
            <motion.div
              animate={selected === profile.id ? { scale: 1.2 } : { scale: 1 }}
              className={`w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br ${profile.color} rounded-xl overflow-hidden flex items-center justify-center text-6xl md:text-7xl group-hover:shadow-2xl group-hover:shadow-red-600/50 transition-all`}
            >
              {profile.icon}
            </motion.div>
            <p className="text-white text-center mt-4 text-lg md:text-xl font-semibold group-hover:text-red-600 transition">
              {profile.name}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 text-gray-600 text-sm"
      >
        Click to watch
      </motion.p>
    </motion.div>
  )
}
