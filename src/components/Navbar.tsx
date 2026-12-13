import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { navItems } from '../data'

export function Navbar() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-40 flex items-center justify-center px-4 md:justify-between md:px-8"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <a
        href="#home"
        aria-label="Rajif Fandi — home"
        className="hidden h-11 w-11 items-center justify-center rounded-full border border-gold-300/30 bg-ink/60 font-display text-lg italic text-gold-200 backdrop-blur-xl transition-colors hover:bg-gold-300 hover:text-ink md:flex"
      >
        RF
      </a>

      <nav
        className={`flex items-center gap-0 rounded-full border px-1 py-1 sm:gap-0.5 sm:px-1.5 sm:py-1.5 backdrop-blur-xl transition-all duration-500 ${
          scrolled ? 'border-gold-300/15 bg-ink/75 shadow-2xl shadow-black/10' : 'border-gold-300/15 bg-ink/85 shadow-xl shadow-black/5'
        }`}
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`relative rounded-full px-2 py-1.5 text-[9.5px] uppercase tracking-[0.06em] transition-colors min-[400px]:px-2.5 min-[400px]:tracking-[0.12em] sm:px-4 sm:text-[11px] sm:tracking-[0.2em] ${
              active === item.id ? 'text-ink' : 'text-ivory/60 hover:text-gold-200'
            }`}
          >
            {active === item.id && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-gold-300"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">{item.label}</span>
          </a>
        ))}
      </nav>

      <span className="hidden w-11 md:block" />
    </motion.header>
  )
}
