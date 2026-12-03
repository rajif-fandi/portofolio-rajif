import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../data'
import { Magnetic } from './ui'

const ease = [0.22, 1, 0.36, 1] as const

function SplitWords({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: delay + i * 0.09, ease }}
          >
            {word}
            {' '}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 140])
  const opacity = useTransform(scrollY, [0, 500], [1, 0])

  return (
    <section id="home" className="relative flex min-h-svh items-center px-6 pt-28 pb-20">
      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col-reverse items-start gap-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-8 flex items-center gap-4 text-[11px] uppercase tracking-[0.35em] text-gold-300"
            >
              <span className="h-px w-10 bg-gold-300/50" />
              {profile.name} — Portfolio
            </motion.p>

            <h1 className="font-display text-[3.4rem] font-medium leading-[0.95] text-ivory sm:text-7xl md:text-8xl lg:text-[8.5rem]">
              <SplitWords text="Crafting refined" delay={0.4} />
              <br />
              <span className="italic">
                <SplitWords text="digital" delay={0.65} className="text-gold" />
              </span>
              <SplitWords text="experiences." delay={0.75} />
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.2, ease }}
              className="mt-10 grid max-w-2xl gap-6 border-t border-gold-300/15 pt-8 md:grid-cols-[1fr_auto] md:items-end"
            >
              <p className="text-base leading-relaxed text-muted md:text-lg">
                {profile.role} at {profile.campus}. {profile.tagline}
              </p>
              <Magnetic>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-gold-300 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-gold-200"
                >
                  View work
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease }}
            className="relative shrink-0"
          >
            <div className="animate-spin-slow absolute -inset-[3px] rounded-full bg-[conic-gradient(from_0deg,#a8823f,#f3e6c8,#a8823f,#5c4520,#a8823f)]" />
            <img
              src="/profil.jpeg"
              alt={profile.name}
              className="relative h-28 w-28 rounded-full border-4 border-ink object-cover grayscale-[35%] transition duration-700 hover:grayscale-0 md:h-48 md:w-48"
            />
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold-300/30 bg-ink px-3 py-1 text-[9px] uppercase tracking-[0.25em] text-gold-200 md:text-[10px]">
              Available
            </span>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted md:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown className="h-4 w-4 text-gold-300" />
        </motion.span>
      </motion.a>
    </section>
  )
}
