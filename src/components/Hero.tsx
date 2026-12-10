import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Code2, Layers, PenTool, Sparkles } from 'lucide-react'
import { featured, featuredApp, profile } from '../data'
import { Magnetic } from './ui'
import { GoldDust } from './GoldDust'

const ease = [0.22, 1, 0.36, 1] as const

function SplitWords({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  return (
    <span>
      {text.split(' ').map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          {/* className goes on the moving word itself: gradient text (background-clip) on a parent
              is not painted through transformed children, so it would only appear once the animation ends. */}
          <motion.span
            className={`inline-block ${className ?? ''}`}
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

/** Pointer position in the range -1…1, smoothed. */
function usePointer() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1)
      y.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])
  return { x: useSpring(x, { stiffness: 60, damping: 20 }), y: useSpring(y, { stiffness: 60, damping: 20 }) }
}

type Pointer = ReturnType<typeof usePointer>

/** Frosted card that floats gently and drifts with the pointer by `depth`. */
function Floating({
  children,
  className,
  pointer,
  depth,
  delay,
  float = 10,
  rotate = 0,
}: {
  children: React.ReactNode
  className: string
  pointer: Pointer
  depth: number
  delay: number
  float?: number
  rotate?: number
}) {
  const reduce = useReducedMotion()
  const px = useTransform(pointer.x, (v) => v * depth)
  const py = useTransform(pointer.y, (v) => v * depth)
  return (
    <motion.div className={`absolute ${className}`} style={{ x: px, y: py }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 20, rotate }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate }}
        transition={{ duration: 1, delay, ease }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -float, 0] }}
          transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function Chip({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex w-52 items-center gap-3 rounded-2xl border border-gold-300/15 bg-ink/60 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-300/10 text-gold-200">{icon}</span>
      <span>
        <span className="block font-display text-lg font-semibold leading-none text-ivory">{title}</span>
        <span className="mt-1 block text-[10px] text-ivory/50">{text}</span>
      </span>
    </div>
  )
}

function RotatingBadge() {
  const text = 'WEB DEVELOPER • GRAPHIC DESIGNER • '
  return (
    <div className="relative h-28 w-28">
      <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full [animation-duration:18s]">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-gold-200/70 text-[8.6px] tracking-[0.18em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <Sparkles className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 text-gold-300" />
    </div>
  )
}

export function Hero() {
  const pointer = usePointer()
  const [first, ...rest] = profile.name.split(' ')

  return (
    <section id="home" className="relative overflow-hidden bg-ink text-ivory">
      {/* soft gold glow + faint grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgb(212_181_122/0.13)_0%,transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(239_232_218/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(239_232_218/0.035)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_50%_45%,black_15%,transparent_65%)]" />
      <GoldDust className="[mask-image:linear-gradient(to_bottom,black_70%,transparent)]" />

      <div className="relative mx-auto flex min-h-svh max-w-6xl flex-col items-center justify-center px-6 pb-28 pt-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.35em] text-gold-300 sm:text-xs"
        >
          <span className="h-px w-8 bg-gold-300/60 sm:w-12" />
          Hello, I&apos;m
          <span className="h-px w-8 bg-gold-300/60 sm:w-12" />
        </motion.p>

        {/* The name is the headline */}
        <h1 className="font-display text-[4.2rem] font-medium leading-[0.9] text-ivory min-[400px]:text-[4.8rem] sm:text-[7.5rem] lg:text-[10rem] xl:text-[11.5rem]">
          <SplitWords text={first} delay={0.4} />
          <span className="italic">
            <SplitWords text={rest.join(' ')} delay={0.5} className="text-gold" />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-ivory/80 sm:gap-x-4 sm:text-sm sm:tracking-[0.3em]"
        >
          Web Developer
          <span className="h-1.5 w-1.5 rotate-45 bg-gold-300" />
          Graphic Designer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease }}
          className="mt-8 max-w-xl text-base leading-relaxed text-ivory/60 md:text-lg"
        >
          <span className="font-display text-xl italic text-ivory/90 md:text-2xl">Crafting refined digital experiences.</span>
          <br />
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.25, ease }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-gold-300 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-gold-200"
            >
              View work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-white/[0.03] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur transition-colors hover:border-gold-300/50 hover:text-gold-200"
            >
              Get in touch
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-10 hidden items-center gap-4 text-left sm:flex"
        >
          <div className="flex -space-x-2">
            {[featured.cover, featuredApp.screens[1].image, featured.pages[1].image].map((src) => (
              <img key={src} src={src} alt="" className="h-10 w-10 rounded-full border-2 border-ink object-cover object-top" />
            ))}
          </div>
          <p className="text-sm leading-snug text-ivory/60">
            Trusted by a boutique resort
            <br />& a coffee shop team.
          </p>
        </motion.div>
      </div>

      {/* Floating skill cards around the name (large screens) */}
      <div className="pointer-events-none absolute inset-0 z-20 mx-auto hidden max-w-[1440px] xl:block">
        <Floating pointer={pointer} depth={-14} delay={1.3} className="left-[5%] top-[24%]" rotate={-5}>
          <Chip icon={<Code2 className="h-4 w-4" />} title="Development" text="Websites & web apps" />
        </Floating>
        <Floating pointer={pointer} depth={18} delay={1.45} className="right-[5%] top-[30%]" rotate={4}>
          <Chip icon={<PenTool className="h-4 w-4" />} title="Graphic Design" text="Brand & visual identity" />
        </Floating>
        <Floating pointer={pointer} depth={20} delay={1.6} className="left-[8%] top-[66%]" rotate={3} float={8}>
          <Chip icon={<Layers className="h-4 w-4" />} title="UI / UX" text="Interfaces people enjoy" />
        </Floating>
        <Floating pointer={pointer} depth={-16} delay={1.2} className="right-[8%] top-[64%]" float={8}>
          <RotatingBadge />
        </Floating>
      </div>

      {/* Bottom notes */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-30 mx-auto hidden max-w-7xl justify-between px-10 lg:flex">
        <p className="text-[11px] uppercase tracking-[0.25em] text-ivory/60">
          Based in {profile.location} · Available for projects
        </p>
        <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-ivory/60">
          <Sparkles className="h-3.5 w-3.5 text-gold-300" />
          Less noise. More craft.
        </p>
      </div>
    </section>
  )
}
