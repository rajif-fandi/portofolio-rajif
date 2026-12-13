import { MotionConfig } from 'framer-motion'
import { Background, ScrollProgress } from './components/Background'
import { Navbar } from './components/Navbar'
import { ShelfHero } from './components/ShelfHero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip font-sans text-ivory selection:bg-gold-300/30 selection:text-ivory">
        <Background />
        <ScrollProgress />
        <Navbar />
        <main>
          <ShelfHero />
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  )
}
