import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Background, ScrollProgress } from './components/Background'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Preloader } from './components/Preloader'
import { shouldPlayIntro } from './intro'

export default function App() {
  const [playIntro] = useState(shouldPlayIntro)
  // Navbar and hero mount as the intro curtain opens, so their entrance animations play in view.
  const [ready, setReady] = useState(!playIntro)
  const reveal = useCallback(() => setReady(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip font-sans text-ivory selection:bg-gold-300/30 selection:text-ivory">
        <Background />
        <ScrollProgress />
        {playIntro && <Preloader onReveal={reveal} />}
        {ready && <Navbar />}
        <main>
          {ready ? <Hero /> : <div className="min-h-svh" />}
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  )
}
