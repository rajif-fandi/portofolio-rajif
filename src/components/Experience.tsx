import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { experiences } from '../data'
import { SectionHeading } from './ui'

/* ------------------------------------------------------------------ */
/* Experience, read as a book from the Project Library.                */
/* The section pins to the screen and every stretch of scrolling turns */
/* one leaf: cover → contents & title page → one spread per role       */
/* (year and place on the left, the story on the right).               */
/* On narrow screens the book opens upwards and its leaves flip up.    */
/* ------------------------------------------------------------------ */

const N = experiences.length
const LEAVES = N + 1 // cover, title page, then one leaf per role after the first
const SPREADS = LEAVES + 1 // closed, contents, then one per role
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']
const CLOTH = '#1f3a33'
const INK = '#f1ede4'
const paper = 'linear-gradient(90deg, #f3eee2, #fbf8f1 12%, #fbf8f1 88%, #f1ebdd)'
const linen =
  'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.045) 0 1px, transparent 1px 3px)'

/** Which spread a role sits on (spread 0 is the closed book, 1 the contents). */
const spreadOf = (k: number) => k + 2

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const on = () => setNarrow(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return narrow
}

/** True when the book opens upwards (pages stacked) rather than sideways. */
const Upright = createContext(false)

/* ---------------------------- the pages ---------------------------- */

function Page({ children, side, folio }: { children: ReactNode; side: 'left' | 'right'; folio?: number }) {
  const upright = useContext(Upright)
  // the binding is between the pages: at the side on a wide spread, along the middle when stacked
  const gutter = upright
    ? side === 'right'
      ? 'inset-x-0 top-0 h-8 bg-gradient-to-b'
      : 'inset-x-0 bottom-0 h-8 bg-gradient-to-t'
    : side === 'right'
      ? 'inset-y-0 left-0 w-10 bg-gradient-to-r'
      : 'inset-y-0 right-0 w-10 bg-gradient-to-l'
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[3px] p-[6px]" style={{ background: CLOTH }}>
      <div className="relative h-full overflow-hidden" style={{ background: paper }}>
        {/* gutter shadow at the binding */}
        <span className={`pointer-events-none absolute from-black/15 to-transparent ${gutter}`} />
        <div className="relative flex h-full flex-col px-6 py-6 md:px-10 md:py-9 lg:px-12">{children}</div>
        {folio !== undefined && (
          <span
            className={`absolute bottom-3 font-mono text-[10px] text-[#111]/40 md:bottom-4 ${side === 'right' ? 'right-6 md:right-10' : 'left-6 md:left-10'}`}
          >
            {folio}
          </span>
        )}
      </div>
    </div>
  )
}

function CoverFace() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[3px]" style={{ background: CLOTH, color: INK }}>
      <span className="absolute inset-0" style={{ backgroundImage: linen }} />
      <span className="absolute inset-4 border opacity-35 md:inset-6" style={{ borderColor: INK }} />
      <span className="absolute inset-y-0 left-0 w-5 bg-[linear-gradient(90deg,rgba(0,0,0,0.35),rgba(0,0,0,0.05)_55%,rgba(255,255,255,0.12)_70%,transparent)]" />
      <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
        <span className="text-[9px] font-semibold uppercase tracking-[0.4em] opacity-75">Rajif Fandi</span>
        <span className="mt-5 block h-px w-10 opacity-60" style={{ background: INK }} />
        <span className="mt-5 font-display text-4xl font-semibold leading-none md:text-6xl">Experience</span>
        <span className="mt-3 font-display text-lg italic opacity-80 md:text-xl">Where I&apos;ve contributed</span>
        <span
          className="mt-6 flex h-12 w-12 items-center justify-center rounded-full border font-display text-lg italic"
          style={{ borderColor: INK }}
        >
          RF
        </span>
        <span className="absolute bottom-7 text-[9px] uppercase tracking-[0.35em] opacity-70 md:bottom-10">Project Library · Vol. II</span>
      </div>
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,rgba(255,255,255,0.14),transparent_35%,transparent_70%,rgba(0,0,0,0.16))]" />
    </div>
  )
}

function Contents({ onJump }: { onJump: (spread: number) => void }) {
  return (
    <Page side="left">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#111]/45">Contents</p>
      <span className="mt-3 block h-px w-10 bg-[#111]/30" />
      <ol className="mt-4 space-y-1.5 md:mt-6 md:space-y-3">
        {experiences.map((e, k) => (
          <li key={e.title}>
            <button type="button" onClick={() => onJump(spreadOf(k))} className="group flex w-full items-baseline gap-3 text-left">
              <span className="w-6 shrink-0 font-display text-sm italic text-[#111]/50">{roman[k]}</span>
              <span className="truncate font-display text-[15px] text-[#111] decoration-[#111]/30 underline-offset-4 group-hover:underline md:text-lg">
                {e.company}
              </span>
              <span className="min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-[#111]/30" />
              <span className="font-mono text-[10px] text-[#111]/50">{spreadOf(k) * 2}</span>
            </button>
          </li>
        ))}
      </ol>
    </Page>
  )
}

function TitlePage() {
  return (
    <Page side="right" folio={3}>
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#111]/45">{N} chapters</p>
        <p className="mt-4 font-display text-4xl font-medium leading-[1] text-[#111] md:text-5xl">
          Where I&apos;ve <span className="italic">contributed</span>.
        </p>
        <span className="mt-5 block h-px w-12 bg-[#111]/30" />
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#111]/60">
          Work for clients, a national grant, and the communities I&apos;ve helped — one chapter each.
        </p>
        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-[#111]/40">Scroll to turn the page →</p>
      </div>
    </Page>
  )
}

/** Left page of a chapter: when and where. */
function InfoPage({ k }: { k: number }) {
  const e = experiences[k]
  return (
    <Page side="left" folio={spreadOf(k) * 2}>
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#111]/45">Chapter {roman[k]}</p>
      <div className="flex flex-1 flex-col justify-center">
        <p className="font-display text-[2.6rem] font-medium leading-[0.95] text-[#111] md:text-6xl lg:text-7xl">{e.year}</p>
        <span className="my-4 block h-px w-12 bg-[#111]/30 md:my-6" />
        <p className="font-display text-xl italic leading-tight text-[#111] md:text-3xl">{e.company}</p>
      </div>
      {/* chapter stamp */}
      <span className="absolute right-5 top-5 flex h-16 w-16 rotate-[-12deg] flex-col items-center justify-center rounded-full border-[2.5px] border-[#111]/75 text-[#111]/75 md:right-9 md:top-8 md:h-20 md:w-20">
        <span className="absolute inset-[4px] rounded-full border border-dashed border-[#111]/50" />
        <span className="font-display text-2xl font-semibold leading-none md:text-3xl">{roman[k]}</span>
        <span className="mt-0.5 text-[6px] font-bold uppercase tracking-[0.2em] md:text-[7px]">Chapter</span>
      </span>
    </Page>
  )
}

/** Right page of a chapter: the role and what was done. */
function StoryPage({ k }: { k: number }) {
  const e = experiences[k]
  return (
    <Page side="right" folio={spreadOf(k) * 2 + 1}>
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#111]/45">Entry {String(k + 1).padStart(2, '0')}</p>
      <h3 className="mt-3 font-display text-2xl font-semibold leading-[1.05] text-[#111] md:mt-5 md:text-4xl">{e.title}</h3>
      <span className="my-4 block h-px w-10 bg-[#111]/30 md:my-6" />
      <p className="text-[13px] leading-relaxed text-[#111]/75 md:text-[15px]">{e.description}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pb-4 pt-4 md:gap-2">
        {e.skills.map((s) => (
          <span
            key={s}
            className="rounded-full border border-[#111]/15 px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] text-[#111]/70 md:px-3 md:text-[10px]"
          >
            {s}
          </span>
        ))}
      </div>
    </Page>
  )
}

/* ---------------------------- the leaves --------------------------- */

/**
 * One leaf of the book, hinged at the spine. Its turn follows the scroll:
 * leaf j turns while the reader is between spread j and spread j + 1.
 */
function Leaf({
  j,
  progress,
  narrow,
  front,
  back,
}: {
  j: number
  progress: MotionValue<number>
  narrow: boolean
  front: ReactNode
  back: ReactNode
}) {
  const t = useTransform(progress, (p) => {
    const x = Math.min(1, Math.max(0, (p - j - 0.15) / 0.7))
    return x * x * (3 - 2 * x) // ease in and out of each turn
  })
  const rotate = useTransform(t, (v) => v * (narrow ? 180 : -180))
  // turned leaves pile up on the left, the latest on top; unturned ones stack on the right, the next on top
  const zIndex = useTransform(t, (v) => (v > 0.5 ? 10 + j : 100 - j))
  // light falls off as the leaf lifts and comes back as it lands
  const frontShade = useTransform(t, [0, 0.5], [0, 0.3])
  const backShade = useTransform(t, [0.5, 1], [0.3, 0])

  return (
    <motion.div
      className={`absolute ${narrow ? 'inset-x-0 bottom-0 top-1/2 origin-top' : 'inset-y-0 left-1/2 right-0 origin-left'}`}
      style={{
        transformStyle: 'preserve-3d',
        zIndex,
        ...(narrow ? { rotateX: rotate } : { rotateY: rotate }),
      }}
    >
      <div className="absolute inset-0 [backface-visibility:hidden]">
        {front}
        <motion.span className="pointer-events-none absolute inset-0 rounded-[3px] bg-black" style={{ opacity: frontShade }} />
      </div>
      <div className="absolute inset-0 [backface-visibility:hidden]" style={{ transform: narrow ? 'rotateX(180deg)' : 'rotateY(180deg)' }}>
        {back}
        <motion.span className="pointer-events-none absolute inset-0 rounded-[3px] bg-black" style={{ opacity: backShade }} />
      </div>
    </motion.div>
  )
}

/* ----------------------------- section ----------------------------- */

export function Experience() {
  const track = useRef<HTMLDivElement>(null)
  const narrow = useNarrow()
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ['start start', 'end end'],
  })
  const progress = useTransform(scrollYProgress, (v) => v * LEAVES)
  const [spread, setSpread] = useState(0)
  useMotionValueEvent(progress, 'change', (p) => setSpread(Math.min(SPREADS - 1, Math.max(0, Math.round(p)))))

  // the closed book is only its right (or lower) half: keep that half centred until the cover opens
  const open = useTransform(progress, [0, 1], [0, 1], { clamp: true })
  const shift = useTransform(open, (v) => `${(1 - v) * -25}%`)
  const lift = useTransform(open, [0, 1], [0.9, 1])

  /** Scroll to the point where a given spread lies open. */
  const jump = (s: number) => {
    const el = track.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const run = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + (s / LEAVES) * run, behavior: 'smooth' })
  }

  // leaf j: front shows on the right before it turns, back on the left after
  const leaves: { front: ReactNode; back: ReactNode }[] = [
    { front: <CoverFace />, back: <Contents onJump={jump} /> },
    { front: <TitlePage />, back: <InfoPage k={0} /> },
    ...experiences.slice(1).map((_, i) => ({
      front: <StoryPage k={i} />,
      back: <InfoPage k={i + 1} />,
    })),
  ]

  const tabs = ['Contents', ...experiences.map((_, k) => roman[k])]
  const tabSpread = (i: number) => (i === 0 ? 1 : spreadOf(i - 1))
  const current = experiences[spread - 2]

  return (
    <section id="experience" className="scroll-mt-24 pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="II"
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <span className="text-gold italic">contributed</span>.
            </>
          }
        />
      </div>

      {/* tall track: scrolling through it turns the pages of the pinned book */}
      <div ref={track} className="relative" style={{ height: `${SPREADS * 75}svh` }}>
        <div className="sticky top-0 flex h-svh flex-col items-center justify-center gap-6 overflow-hidden px-4 pt-16 md:pt-10">
          <Upright.Provider value={narrow}>
            <motion.div
              className={`relative ${narrow ? 'h-[min(72svh,620px)] w-[min(92vw,420px)]' : 'h-[min(600px,70vh)] w-[min(1060px,88vw)]'}`}
              style={{
                perspective: 2600,
                ...(narrow ? { y: shift } : { x: shift }),
                scale: lift,
              }}
            >
              {/* shadow under the book */}
              <span className="pointer-events-none absolute -inset-x-8 -bottom-10 h-16 rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.2),transparent)]" />

              {/* the last page, under every leaf */}
              <div className={`absolute ${narrow ? 'inset-x-0 bottom-0 top-1/2' : 'inset-y-0 left-1/2 right-0'}`}>
                <StoryPage k={N - 1} />
              </div>

              {leaves.map((l, j) => (
                <Leaf key={j} j={j} progress={progress} narrow={narrow} front={l.front} back={l.back} />
              ))}
            </motion.div>
          </Upright.Provider>

          {/* chapter tabs: where you are, and a way to jump */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-1.5">
              {tabs.map((label, i) => {
                const s = tabSpread(i)
                const on = spread === s || (i === 0 && spread < 2)
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => jump(s)}
                    aria-label={i === 0 ? 'Go to contents' : `Go to chapter ${label}`}
                    className={`min-w-9 rounded-full border px-3 py-1.5 font-display text-sm transition-colors ${
                      on ? 'border-[#111] bg-[#111] text-white' : 'border-[#111]/20 text-[#111]/70 hover:border-[#111]/60'
                    } ${i === 0 ? 'font-mono text-[10px] uppercase tracking-[0.2em]' : 'italic'}`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
            <p className="h-4 max-w-[88vw] truncate font-mono text-[10px] uppercase tracking-[0.25em] text-[#111]/50">
              {spread === 0 ? 'Scroll to open the book' : current ? `${current.company} · ${current.year}` : 'Contents'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
