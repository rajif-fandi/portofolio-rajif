import { useEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'
import { Code2, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { designTools, devTools, experiences, featuredCount, profile, projects, type Tool } from '../data'

const totalProjects = projects.length + featuredCount
import { Reveal, SectionHeading, SpotlightCard } from './ui'

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView || !ref.current) return
    const controls = animate(0, to, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix
      },
    })
    return () => controls.stop()
  }, [inView, to, suffix])

  return <span ref={ref}>0{suffix}</span>
}

/** Repeat the list so one half of the track is always wider than the viewport. */
function fill(tools: Tool[], min = 12) {
  const out: Tool[] = []
  while (out.length < min) out.push(...tools)
  return out
}

function LogoRow({ label, tools, reverse = false }: { label: string; tools: Tool[]; reverse?: boolean }) {
  const half = fill(tools)
  return (
    <div>
      <p className="mb-3 px-8 font-display text-lg italic text-ivory/60">{label}</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div
          className={`animate-marquee flex w-max gap-3 hover:[animation-play-state:paused] ${
            reverse ? '[animation-direction:reverse]' : ''
          }`}
        >
          {[...half, ...half].map((t, i) => (
            <div
              key={i}
              aria-hidden={i >= half.length || undefined}
              className="group/logo flex w-32 shrink-0 flex-col items-center gap-3 rounded-xl border border-gold-300/10 bg-ink/40 px-4 py-5 transition-colors duration-300 hover:border-gold-300/40 hover:bg-gold-300/[0.04]"
            >
              <img
                src={t.logo}
                alt={t.name}
                loading="lazy"
                draggable={false}
                className={`h-10 w-10 object-contain transition-transform duration-300 group-hover/logo:-translate-y-0.5 group-hover/logo:scale-110 ${
                  t.mono ? 'invert' : ''
                }`}
              />
              <span className="whitespace-nowrap text-[11px] tracking-wide text-ivory/60 transition-colors group-hover/logo:text-gold-200">
                {t.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeading index="I" eyebrow="About" title={<>Where code meets <span className="text-gold italic">craft</span>.</>} />

      <div className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 md:grid-cols-6">
        {/* Story */}
        <Reveal className="md:col-span-4 md:row-span-2">
          <SpotlightCard className="h-full">
            <div className="flex h-full flex-col justify-between gap-8 p-8">
              <Sparkles className="h-6 w-6 text-gold-300" />
              <div className="space-y-4 text-base leading-relaxed text-muted md:text-lg">
                <p>
                  I&apos;m a <span className="font-display text-xl italic text-gold-200">web developer and graphic designer</span>.
                  I build websites and web apps end-to-end — from interface design to database and deployment — and
                  create the visual identity that goes with them.
                </p>
                <p>
                  My work is already used by real businesses: a boutique resort that takes bookings and payments
                  through the website I built, and a coffee shop team that runs its daily operations on my app.
                </p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Stats */}
        <Reveal delay={0.1} className="md:col-span-2">
          <SpotlightCard className="h-full">
            <div className="flex h-full flex-col justify-end p-8">
              <p className="font-display text-7xl font-medium text-gold text-ivory">
                <Counter to={totalProjects} suffix="+" />
              </p>
              <p className="mt-2 text-sm text-muted">Projects shipped across web & design</p>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-2">
          <SpotlightCard className="h-full">
            <div className="flex h-full flex-col justify-end p-8">
              <p className="font-display text-7xl font-medium text-gold text-ivory">
                <Counter to={experiences.length} />
              </p>
              <p className="mt-2 text-sm text-muted">Professional & organisational roles</p>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Education */}
        <Reveal delay={0.1} className="md:col-span-3">
          <SpotlightCard className="h-full">
            <div className="flex h-full items-start gap-4 p-8">
              <div className="rounded-2xl border border-gold-300/20 p-3 text-gold-200">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted">Education</p>
                <p className="mt-2 font-display text-2xl font-medium text-ivory">{profile.campus}</p>
                <p className="mt-1 text-sm text-muted">Software Engineering Technology</p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Location */}
        <Reveal delay={0.15} className="md:col-span-3">
          <SpotlightCard className="h-full">
            <div className="flex h-full items-start gap-4 p-8">
              <div className="rounded-2xl border border-gold-300/20 p-3 text-gold-200">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted">Based in</p>
                <p className="mt-2 font-display text-2xl font-medium text-ivory">{profile.location}</p>
                <p className="mt-1 text-sm text-muted">Open to remote collaboration</p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Tools — logo marquees */}
        <Reveal delay={0.1} className="md:col-span-6">
          <SpotlightCard>
            <div className="space-y-6 py-8">
              <div className="flex items-center gap-3 px-8">
                <Code2 className="h-5 w-5 text-gold-300" />
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted">Tools I work with</p>
              </div>
              <LogoRow label="Development" tools={devTools} />
              <LogoRow label="Design & Media" tools={designTools} reverse />
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}
