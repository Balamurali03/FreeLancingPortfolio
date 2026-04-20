import { useState } from 'react'
import CinematicIntro from './components/CinematicIntro.jsx'
import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Expertise from './sections/Expertise.jsx'
import Projects from './sections/Projects.jsx'
import Services from './sections/Services.jsx'
import Process from './sections/Process.jsx'
import TechStack from './sections/TechStack.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './components/Footer.jsx'
import { motion } from 'framer-motion'

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)

  return (
    <>
      {/* Atmospheric overlays */}
      <div className="noise-overlay" />
      <div className="scanlines" />

      {/* Custom cursor */}
      <Cursor />

      {/* Cinematic intro sequence */}
      <CinematicIntro onComplete={() => setIntroComplete(true)} />

      {/* Main site — appears after intro */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      >
        <ScrollProgress />
        <Nav />

        <main>
          <Hero />
          <About />
          <Expertise />
          <Projects />
          <Services />
          <Process />
          <TechStack />
          <Contact />
        </main>

        <Footer />
      </motion.div>
    </>
  )
}
