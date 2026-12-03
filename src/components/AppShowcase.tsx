import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Lock, Pause, Play } from 'lucide-react'
import { featuredApp } from '../data'
import { Magnetic, Reveal, Tag } from './ui'

const ease = [0.22, 1, 0.36, 1] as const
const screens = featuredApp.screens

function Phone({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div
      className={`rounded-[2.2rem] border border-gold-300/30 bg-[#1a1814] p-1.5 shadow-[0_40px_90px_-25px_rgba(0,0,0,0.95)] ${className}`}
    >
      <div className="relative aspect-[375/812] overflow-hidden rounded-[1.85rem] bg-[#e9e4dc]">
        <AnimatePresence initial={false}>
          <motion.img
            key={src}
            src={src}
            alt={alt}
            draggable={false}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 h-full w-full select-none object-cover object-top"
          />
        </AnimatePresence>
      </div>
    </div>
  )
}

/** Three-phone fan: the active screen in front, its neighbours tilted behind. Auto-advances. */
export function AppShowcase() {
  const [active, setActive] = useState(1)
  const reduceMotion = useReducedMotion()
  const [playing, setPlaying] = useState(!reduceMotion)
  const [hovered, setHovered] = useState(false)

  const prev = (active - 1 + screens.length) % screens.length
  const next = (active + 1) % screens.length

  useEffect(() => {
    if (!playing || hovered) return
    const id = setInterval(() => setActive((i) => (i + 1) % screens.length), 3800)
    return () => clearInterval(id)
  }, [playing, hovered])

  return (
    <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-16">
      {/* Devices — on the left for large screens, mirroring the Gili Amor showcase */}
      <Reveal className="order-2 lg:order-1 lg:col-span-7">
        <div
          className="relative"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="animate-glow pointer-events-none absolute inset-x-0 top-10 bottom-10 rounded-full bg-gold-400/10 blur-3xl" />

          <div className="relative mx-auto flex h-[380px] max-w-xl items-center justify-center sm:h-[540px]">
            {/* back-left */}
            <motion.button
              onClick={() => setActive(prev)}
              aria-label={`Show ${screens[prev].label}`}
              className="absolute left-0 w-[34%] origin-bottom-right sm:left-[4%] sm:w-[30%]"
              initial={{ opacity: 0, x: 40, rotate: 0 }}
              whileInView={{ opacity: 0.55, x: 0, rotate: -9 }}
              whileHover={{ opacity: 0.85, rotate: -6 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
            >
              <Phone src={screens[prev].image} alt={`${featuredApp.title} — ${screens[prev].label}`} />
            </motion.button>

            {/* back-right */}
            <motion.button
              onClick={() => setActive(next)}
              aria-label={`Show ${screens[next].label}`}
              className="absolute right-0 w-[34%] origin-bottom-left sm:right-[4%] sm:w-[30%]"
              initial={{ opacity: 0, x: -40, rotate: 0 }}
              whileInView={{ opacity: 0.55, x: 0, rotate: 9 }}
              whileHover={{ opacity: 0.85, rotate: 6 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
            >
              <Phone src={screens[next].image} alt={`${featuredApp.title} — ${screens[next].label}`} />
            </motion.button>

            {/* front */}
            <motion.div
              className="relative z-10 w-[46%] sm:w-[40%]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease }}
            >
              <Phone
                src={screens[active].image}
                alt={`${featuredApp.title} — ${screens[active].label}`}
                className="ring-1 ring-gold-300/20"
              />
            </motion.div>
          </div>

          {/* caption + controls */}
          <div className="relative mt-8 flex flex-col items-center gap-5">
            <AnimatePresence mode="wait">
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="text-center font-display text-xl italic text-ivory/85"
              >
                {screens[active].caption}
              </motion.p>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-center gap-1">
              {screens.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => setActive(i)}
                  className={`relative px-2 py-2 text-[10px] uppercase tracking-[0.15em] transition-colors sm:px-2.5 sm:text-[11px] ${
                    i === active ? 'text-gold-200' : 'text-muted hover:text-ivory'
                  }`}
                >
                  {i === active && (
                    <motion.span
                      layoutId="app-tab"
                      className="absolute inset-x-2 -bottom-px h-px bg-gold-300"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  {s.label}
                </button>
              ))}
              <button
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                className="ml-2 flex h-8 w-8 items-center justify-center rounded-full border border-gold-300/20 text-gold-200 transition-colors hover:bg-gold-300 hover:text-ink"
              >
                {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              </button>
            </div>

            {/* progress */}
            <div className="flex gap-1.5">
              {screens.map((s, i) => (
                <span key={s.label} className="h-px w-6 overflow-hidden bg-gold-300/15">
                  {i === active && (
                    <motion.span
                      key={`${active}-${playing && !hovered}`}
                      className="block h-full bg-gold-300"
                      initial={{ width: playing && !hovered ? '0%' : '100%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: playing && !hovered ? 3.8 : 0, ease: 'linear' }}
                    />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Story */}
      <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-5">
        <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-gold-300">
          <Lock className="h-3 w-3" />
          {featuredApp.subtitle}
        </p>
        <h3 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-ivory md:text-5xl">
          {featuredApp.title}
        </h3>
        <p className="mt-5 leading-relaxed text-muted">{featuredApp.description}</p>

        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-gold-300/10 bg-gold-300/10">
          {[
            ['Role', featuredApp.role],
            ['Year', featuredApp.year],
            ['Platform', 'Mobile-first PWA'],
            ['Screens', `${screens.length} shown`],
          ].map(([k, v]) => (
            <div key={k} className="bg-ink p-4">
              <dt className="text-[10px] uppercase tracking-[0.25em] text-muted">{k}</dt>
              <dd className="mt-1 text-sm text-ivory">{v}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-8 space-y-2.5">
          {featuredApp.highlights.map((h) => (
            <li key={h} className="flex items-center gap-3 text-sm text-ivory/80">
              <span className="h-px w-5 shrink-0 bg-gold-300/60" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-2">
          {featuredApp.skills.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href={featuredApp.url}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-gold-300/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-200 transition-colors hover:bg-gold-300 hover:text-ink"
            >
              Open app
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <span className="text-[11px] uppercase tracking-[0.2em] text-muted">Login required · internal tool</span>
        </div>
      </Reveal>
    </div>
  )
}
