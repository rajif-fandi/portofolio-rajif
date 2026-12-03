import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Code2, Layers, PenTool, Sparkles } from 'lucide-react'
import { featured, featuredApp, profile } from '../data'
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
  const photoX = useTransform(pointer.x, (v) => v * -6)

  return (
    <section id="home" className="relative overflow-hidden bg-ink text-ivory">
      {/* soft gold glow + faint grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,rgb(212_181_122/0.14)_0%,transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(239_232_218/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(239_232_218/0.035)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_30%_20%,black_10%,transparent_60%)]" />

      <div className="relative mx-auto grid min-h-svh max-w-7xl grid-cols-1 items-end gap-6 px-6 pt-28 lg:grid-cols-12 lg:gap-0 lg:px-10">
        {/* Copy */}
        <div className="relative z-30 pb-6 lg:col-span-6 lg:self-center lg:pb-28">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-7 flex items-center gap-4 text-[10px] uppercase tracking-[0.35em] text-gold-300 sm:text-[11px]"
          >
            <span className="h-px w-10 bg-gold-300/60" />
            {profile.name} — {profile.role}
          </motion.p>

          <h1 className="font-display text-[3.2rem] font-medium leading-[0.95] text-ivory sm:text-7xl lg:text-[5rem] xl:text-[5.6rem]">
            <SplitWords text="Crafting refined" delay={0.4} />
            <br />
            <span className="italic">
              <SplitWords text="digital experiences." delay={0.65} className="text-gold" />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease }}
            className="mt-7 max-w-md text-base leading-relaxed text-ivory/60 md:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.25, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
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
            className="mt-10 hidden items-center gap-4 sm:flex"
          >
            <div className="flex -space-x-2">
              {[featured.cover, featuredApp.screens[1].image, featured.pages[1].image].map((src) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="h-10 w-10 rounded-full border-2 border-ink object-cover object-top"
                />
              ))}
            </div>
            <p className="text-sm leading-snug text-ivory/60">
              Trusted by a boutique resort
              <br />& a coffee shop team.
            </p>
          </motion.div>
        </div>

        {/* Portrait — anchored bottom-right on large screens. No transform/opacity on these wrappers: they would isolate the blend. */}
        <div className="relative -mx-6 lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:w-[58%]">
          <div className="relative -mr-[4%] ml-auto w-[105%] max-w-[560px] sm:w-[85%] lg:absolute lg:bottom-0 lg:right-[-5%] lg:mr-0 lg:h-[82svh] lg:max-h-[820px] lg:w-auto lg:max-w-none">
            {/* The photo sits on the same ink black; lighten lets the gold glow show through its background. */}
            <motion.img
              src="/portrait.jpg"
              alt={profile.name}
              draggable={false}
              style={{ x: photoX }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.5, ease }}
              className="relative z-10 block h-auto w-full select-none mix-blend-lighten lg:h-full lg:w-auto"
            />

            {/* Floating cards, kept off the face */}
            <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
              <Floating pointer={pointer} depth={16} delay={1.45} className="right-[-1%] top-[67%]" rotate={4}>
                <Chip icon={<PenTool className="h-4 w-4" />} title="Graphic Design" text="Brand & visual identity" />
              </Floating>
              <Floating pointer={pointer} depth={-14} delay={1.3} className="left-[-7%] top-[47%]" rotate={-3}>
                <Chip icon={<Code2 className="h-4 w-4" />} title="Development" text="Websites & web apps" />
              </Floating>
              <Floating pointer={pointer} depth={20} delay={1.6} className="left-[-18%] top-[63%]" rotate={3} float={8}>
                <Chip icon={<Layers className="h-4 w-4" />} title="UI / UX" text="Interfaces people enjoy" />
              </Floating>
            </div>
          </div>
        </div>
      </div>

      {/* Rotating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute right-8 top-28 z-30 hidden xl:block"
      >
        <RotatingBadge />
      </motion.div>

      {/* Soft fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-b from-transparent to-ink md:h-32" />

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
