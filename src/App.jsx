import { useState } from 'react'
import Navbar from './components/Navbar'
import WhoIsWatching from './components/WhoIsWatching'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [showPortfolio, setShowPortfolio] = useState(false)

  return (
    <div className="min-h-screen bg-black">
      {!showPortfolio && <WhoIsWatching onSelect={() => setShowPortfolio(true)} />}
      {showPortfolio && (
        <>
          <Navbar />
          <div id="hero"><Hero /></div>
          <div id="about"><About /></div>
          <div id="experience"><Experience /></div>
          <div id="projects"><Projects /></div>
          <div id="skills"><Skills /></div>
          <div id="contact"><Contact /></div>
          <Footer />
        </>
      )}
    </div>
  )
}

export default App
