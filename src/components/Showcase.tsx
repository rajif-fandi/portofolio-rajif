import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Expand, X } from 'lucide-react'
import { featured } from '../data'
import { Magnetic, Reveal, Tag } from './ui'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * A full-page screenshot inside a fixed-size frame that slowly scrolls to the bottom,
 * rests there only briefly, then glides back to the top. Pauses on hover.
 * Holds are fixed times (not a share of the loop), so long pages don't linger on the footer.
 */
function AutoScrollScreen({ src, alt, speed = 95 }: { src: string; alt: string; speed?: number }) {
  const frame = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const anim = useRef<Animation | null>(null)
  const [dist, setDist] = useState(0)

  const measure = useCallback(() => {
    const f = frame.current
    const i = img.current
    if (!f || !i || !i.naturalWidth) return
    const rendered = (f.clientWidth / i.naturalWidth) * i.naturalHeight
    setDist(Math.round(Math.max(0, rendered - f.clientHeight)))
  }, [])

  useEffect(() => {
    const ro = new ResizeObserver(measure)
    if (frame.current) ro.observe(frame.current)
    return () => ro.disconnect()
  }, [measure])

  useEffect(() => {
    const i = img.current
    if (!i || dist <= 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const holdTop = 1500
    const down = Math.max(4000, (dist / speed) * 1000)
    const holdBottom = 800
    const up = Math.min(3000, Math.max(1400, down * 0.12))
    const total = holdTop + down + holdBottom + up
    const end = `translateY(-${dist}px)`
    const a = i.animate(
      [
        { transform: 'translateY(0)', offset: 0 },
        { transform: 'translateY(0)', offset: holdTop / total, easing: 'cubic-bezier(0.45, 0, 0.55, 1)' },
        { transform: end, offset: (holdTop + down) / total },
        { transform: end, offset: (holdTop + down + holdBottom) / total, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
        { transform: 'translateY(0)', offset: 1 },
      ],
      { duration: total, iterations: Infinity },
    )
    anim.current = a
    return () => {
      a.cancel()
      anim.current = null
    }
  }, [dist, speed])

  return (
    <div
      ref={frame}
      className="absolute inset-0 overflow-hidden"
      onPointerEnter={() => anim.current?.pause()}
      onPointerLeave={() => anim.current?.play()}
    >
      <img
        ref={img}
        src={src}
        alt={alt}
        onLoad={measure}
        draggable={false}
        className="absolute inset-x-0 top-0 w-full select-none"
      />
    </div>
  )
}

function BrowserFrame({ url, children, onExpand }: { url: string; children: React.ReactNode; onExpand: () => void }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gold-300/20 bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.3)] ring-1 ring-black/5">
      <div className="flex items-center gap-3 border-b border-black/5 bg-[#ececea] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="mx-auto flex min-w-0 max-w-sm flex-1 items-center justify-center gap-2 rounded-md bg-white px-3 py-1 text-[11px] text-muted">
          <svg className="h-3 w-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <AnimatePresence mode="wait">
            <motion.span
              key={url}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="truncate"
            >
              {url}
            </motion.span>
          </AnimatePresence>
        </div>
        <button
          onClick={onExpand}
          aria-label="View full page"
          className="text-muted transition-colors hover:text-gold-200"
        >
          <Expand className="h-3.5 w-3.5" />
        </button>
      </div>
      <button
        onClick={onExpand}
        aria-label="View full page"
        className="group/screen relative block aspect-[16/10] w-full cursor-zoom-in bg-ink"
      >
        {children}
      </button>
    </div>
  )
}

function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="group/screen relative w-[130px] rounded-[1.8rem] border border-gold-300/30 bg-[#1a1814] p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)] xl:w-[150px]">
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.45rem] bg-ink">
        <AutoScrollScreen src={src} alt={alt} speed={60} />
        <div className="absolute left-1/2 top-1.5 h-4 w-14 -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  )
}

function Lightbox({ index, setIndex, onClose }: { index: number; setIndex: (i: number) => void; onClose: () => void }) {
  const page = featured.pages[index]
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIndex((index + 1) % featured.pages.length)
      if (e.key === 'ArrowLeft') setIndex((index - 1 + featured.pages.length) % featured.pages.length)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [index, setIndex, onClose])

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [index])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${featured.title} — ${page.label}`}
    >
      <div className="flex items-center gap-4 border-b border-gold-300/10 px-4 py-3 md:px-8">
        <p className="hidden font-display text-xl text-ivory md:block">{featured.title}</p>
        <div className="flex flex-1 gap-1 overflow-x-auto md:justify-center">
          {featured.pages.map((p, i) => (
            <button
              key={p.label}
              onClick={() => setIndex(i)}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs uppercase tracking-[0.15em] transition-colors ${
                i === index ? 'bg-gold-300 text-ink' : 'text-muted hover:text-ivory'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-300/30 text-ivory transition-colors hover:bg-gold-300 hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div ref={scroller} className="flex-1 overflow-y-auto px-4 py-8 md:px-8" onClick={onClose}>
        <AnimatePresence mode="wait">
          <motion.img
            key={page.image}
            src={page.image}
            alt={`${featured.title} — ${page.label} page`}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="mx-auto w-full max-w-5xl rounded-lg border border-gold-300/15 shadow-2xl"
          />
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export function Showcase() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const page = featured.pages[active]

  return (
    <div className="relative">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Story */}
        <Reveal className="lg:col-span-5">
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-gold-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-300" />
            </span>
            Featured · Live
          </p>
          <h3 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-ivory md:text-5xl">
            {featured.title}
          </h3>
          <p className="mt-5 leading-relaxed text-muted">{featured.description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-gold-300/10 bg-gold-300/10">
            {[
              ['Role', featured.role],
              ['Year', featured.year],
              ['Industry', featured.category.split(' · ')[0]],
              ['Pages', `${featured.pages.length} designed`],
            ].map(([k, v]) => (
              <div key={k} className="bg-[#fffdf6] p-4">
                <dt className="text-[10px] uppercase tracking-[0.25em] text-muted">{k}</dt>
                <dd className="mt-1 font-mono text-[13px] text-ivory">{v}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-8 space-y-2.5">
            {featured.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-sm text-ivory/80">
                <span className="h-px w-5 bg-gold-300/60" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-2">
            {featured.skills.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={featured.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-gold-300 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-gold-200"
              >
                Visit {featured.domain}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/80 transition-colors hover:text-gold-200"
            >
              <Expand className="h-3.5 w-3.5" />
              Explore all pages
            </button>
          </div>
        </Reveal>

        {/* Devices */}
        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative">
            <div className="animate-glow pointer-events-none absolute -inset-10 rounded-full bg-gold-400/10 blur-3xl" />
            {/* Page switcher */}
            <div className="relative mb-3 flex flex-wrap justify-end gap-1 md:mb-4 lg:pl-12">
              {featured.pages.map((p, i) => (
                <button
                  key={p.label}
                  onClick={() => setActive(i)}
                  className={`relative px-1.5 py-2 text-[10.5px] uppercase tracking-[0.1em] xl:px-2 xl:text-[11px] transition-colors ${
                    i === active ? 'text-gold-200' : 'text-muted hover:text-ivory'
                  }`}
                >
                  {i === active && (
                    <motion.span
                      layoutId="showcase-tab"
                      className="absolute inset-x-1.5 -bottom-px h-px bg-gold-300 xl:inset-x-2"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  {p.label}
                </button>
              ))}
            </div>
            <div className="relative lg:pl-12">
              <BrowserFrame url={`${featured.domain}${page.path === '/' ? '' : page.path}`} onExpand={() => setOpen(true)}>
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={page.image}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <AutoScrollScreen src={page.image} alt={`${featured.title} — ${page.label} page`} />
                  </motion.div>
                </AnimatePresence>
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-white/85 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ivory/80 opacity-0 backdrop-blur transition-opacity group-hover/screen:opacity-100">
                  Click to view full page
                </span>
              </BrowserFrame>

              <motion.div
                className="absolute -bottom-24 -left-4 hidden md:block lg:-left-10"
                initial={{ opacity: 0, y: 40, rotate: -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: -4 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.4, ease }}
                whileHover={{ rotate: 0, y: -8 }}
              >
                <PhoneFrame src={featured.mobile} alt={`${featured.title} on mobile`} />
              </motion.div>
            </div>

          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {open && <Lightbox index={active} setIndex={setActive} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </div>
  )
}
