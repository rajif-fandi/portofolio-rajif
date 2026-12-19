import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { featured, featuredApp, profile, projects } from '../data'
import { Magnetic } from './ui'
import { RedStamp } from './Archive'

/* ------------------------------------------------------------------ */
/* Each piece of work is a tape on the shelf: a coloured spine with    */
/* its title, and a cover that turns to face you when it is centred.   */
/* ------------------------------------------------------------------ */

interface Tape {
  title: string
  project: string
  meta: string
  image: string
  cloth: string // book cloth colour (cover + spine)
  ink: string // foil / print colour on the cloth
  plate?: 'wide' | 'tall' // shape of the artwork plate on the cover
  fit?: 'cover' | 'contain'
  pos?: string // artwork object-position
}

/** What the inside pages say when a book is opened, shared by every book from the same project. */
interface Story {
  about: string
  tags: string[]
  href?: string // public link, when the work is public
  hrefLabel?: string
}

const giliStory = (about: string): Story => ({ about, tags: featured.skills, href: featured.url, hrefLabel: 'Visit giliamor.com' })
const linkyStory = (about: string): Story => ({ about, tags: ['Figma', 'Graphic Design', 'Visual Identity'] })
// Juno's is a private, in-use app: no link
const junosStory = (about: string): Story => ({ about, tags: featuredApp.skills })

const stories: Record<string, Story> = {
  'Gili Amor': giliStory(featured.description),
  'Rooms & Suites': giliStory('The rooms page of the Gili Amor website: each room with its photos, details and a direct way to book.'),
  'Manna Bar': giliStory("A page of its own for the resort's beachfront bar, so it can be found and shared on its own."),
  'Island Days': giliStory('The experiences page of the Gili Amor website, laying out what guests can do on the island.'),
  Gallery: giliStory("An editorial photo gallery for Gili Amor that lets the resort's light and colour do the talking."),
  'The Smarter Card': linkyStory('Instagram launch post for Linky, an NFC smart business card — part of a full campaign designed in Figma.'),
  'Tap. Connect. Done.': linkyStory('Instagram post that explains Linky in three beats: tap the card, connect, done.'),
  'No Friction': linkyStory('Instagram post for Linky built around one promise: sharing your contact with no friction and no delay.'),
  'Felt Card Holder': linkyStory("Product mockup of Linky's felt card holder, used across the campaign's social and print pieces."),
  'Meet Linky': linkyStory('Roll-up banner introducing Linky at events, laid out to be read from a distance.'),
  'Feather Flag': linkyStory('Outdoor feather flag for Linky, carrying the brand mark tall and clear.'),
  "Juno's Ops": junosStory(featuredApp.description),
  'Daily Dashboard': junosStory("The managers' daily overview in Juno's operations app, used by a coffee shop team every day."),
  'Shift Checklists': junosStory("Photo-verified checklists per shift and department in Juno's, replacing the team's paper lists."),
  'Portal Akademik': {
    about: projects[1].description,
    tags: projects[1].skills,
    href: projects[1].link,
    hrefLabel: 'Visit portalakad.my.id',
  },
  'Multimedia Reel': { about: projects[2].description, tags: projects[2].skills, href: projects[2].link, hrefLabel: 'Watch on Instagram' },
}

const tapes: Tape[] = [
  { title: 'Gili Amor', project: 'Gili Amor', meta: 'Live website · 2026', image: featured.cover, cloth: '#1f3a33', ink: '#f1ede4', pos: 'center' },
  { title: 'The Smarter Card', project: 'Linky', meta: 'Brand campaign · 2026', image: '/projects/linky/smart-card.jpg', cloth: '#2e1b57', ink: '#f1ede4', pos: 'center 40%' },
  { title: "Juno's Ops", project: "Juno's", meta: 'Web app · 2026', image: '/projects/junos/login.jpg', cloth: '#ece4d3', ink: '#2a2218', plate: 'tall', pos: 'center 30%' },
  { title: 'Rooms & Suites', project: 'Gili Amor', meta: 'Live website · 2026', image: '/projects/giliamor/rooms.jpg?v=2', cloth: '#d8d2c6', ink: '#1f1a14' },
  { title: 'Tap. Connect. Done.', project: 'Linky', meta: 'Instagram series · 2026', image: '/projects/linky/tap-connect.jpg', cloth: '#151312', ink: '#f1ede4', pos: 'center 35%' },
  { title: 'Portal Akademik', project: 'Portal', meta: 'System design · 2025', image: '/portalakad.png', cloth: '#1c3270', ink: '#efe8da', pos: 'left top' },
  { title: 'Manna Bar', project: 'Gili Amor', meta: 'Live website · 2026', image: '/projects/giliamor/manna-bar.jpg?v=2', cloth: '#7d3320', ink: '#f3e6c8' },
  { title: 'Meet Linky', project: 'Linky', meta: 'Roll-up banner · 2026', image: '/projects/linky/standing-meet.jpg', cloth: '#5b3d9e', ink: '#f3e6c8', plate: 'tall' },
  { title: 'Daily Dashboard', project: "Juno's", meta: 'Web app · 2026', image: '/projects/junos/dashboard.jpg', cloth: '#4e3c2b', ink: '#f1ede4', plate: 'tall' },
  { title: 'Multimedia Reel', project: 'Reel', meta: 'Video content · 2025', image: '/multmedcontent.png', cloth: '#bdb5a5', ink: '#1f1a14', pos: 'left top' },
  { title: 'Island Days', project: 'Gili Amor', meta: 'Live website · 2026', image: '/projects/giliamor/experience.jpg?v=2', cloth: '#24505e', ink: '#efe8da' },
  { title: 'Felt Card Holder', project: 'Linky', meta: 'Product mockup · 2026', image: '/projects/linky/card-holder.jpg', cloth: '#5d6650', ink: '#f1ede4', pos: 'center' },
  { title: 'Shift Checklists', project: "Juno's", meta: 'Web app · 2026', image: '/projects/junos/operations.jpg', cloth: '#26221e', ink: '#f1ede4', plate: 'tall' },
  { title: 'No Friction', project: 'Linky', meta: 'Instagram series · 2026', image: '/projects/linky/no-friction.jpg', cloth: '#431a38', ink: '#f3e6c8', pos: 'center 30%' },
  { title: 'Gallery', project: 'Gili Amor', meta: 'Live website · 2026', image: '/projects/giliamor/gallery.jpg?v=2', cloth: '#ddd3bf', ink: '#2e251b' },
  { title: 'Feather Flag', project: 'Linky', meta: 'Print · 2026', image: '/projects/linky/flag.jpg', cloth: '#6c4fb5', ink: '#ffffff', plate: 'tall', fit: 'contain' },
]

const N = tapes.length
const H = 320 // tape height at the centre (px, before fit-scaling)
const COVER = 222 // cover width
const SPINE = 46 // spine width
const GAP = 16 // space between spines, like books standing apart on a shelf
const DEPTH = 0.28 // how deep a sideways book looks, as a share of its cover width
const SHRINK = 0.055 // size lost per step away from the centre
const VISIBLE = 6.4 // tapes shown either side before they fade out
const pad = (n: number) => String(n).padStart(2, '0')
const ease = [0.22, 1, 0.36, 1] as const

/** Signed distance from the playhead, wrapped so the shelf loops. */
const dist = (i: number, pos: number) => {
  let d = (i - pos) % N
  if (d < -N / 2) d += N
  if (d >= N / 2) d -= N
  return d
}

/** Horizontal offset of a tape whose distance from the centre is u (>= 0). */
const offset = (u: number) => {
  const first = COVER / 2 + SPINE / 2 + GAP + 26 // breathing room around the open cover
  // ease out of the centre fast, so two books swapping places never meet mid-turn
  if (u <= 1) return first * (1 - (1 - u) * (1 - u))
  const step = SPINE + GAP
  const a = (v: number) => v - (SHRINK / 2) * v * v
  return first + step * (a(u) - a(1))
}

/** Offset when no book is pulled out: spines evenly spaced from the centre. */
const closedOffset = (u: number) => (SPINE + GAP) * (u - (SHRINK / 2) * u * u)

const linen =
  'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.045) 0 1px, transparent 1px 3px)'

/** Raised band across the spine, like a bound hardback. */
function Band({ ink }: { ink: string }) {
  return (
    <span className="relative block h-[5px] w-full">
      <span className="absolute inset-x-0 top-0 h-px bg-white/25" />
      <span className="absolute inset-x-0 top-px h-[3px] bg-black/30" />
      <span className="absolute inset-x-2 top-[2px] h-px opacity-60" style={{ background: ink }} />
    </span>
  )
}

function Spine({ tape, n }: { tape: Tape; n: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: tape.cloth, color: tape.ink }}>
      <span className="absolute inset-0" style={{ backgroundImage: linen }} />
      <div className="relative flex h-full flex-col items-center py-2.5">
        <Band ink={tape.ink} />
        <span
          className="mt-2.5 flex h-[22px] w-[22px] items-center justify-center rounded-full border font-display text-[10px] italic"
          style={{ borderColor: tape.ink }}
        >
          RF
        </span>
        <span className="mt-2.5 block w-full">
          <Band ink={tape.ink} />
        </span>
        <span
          className="flex flex-1 items-center py-3 font-display text-[18px] font-semibold uppercase leading-none tracking-[0.06em] [writing-mode:vertical-rl]"
          style={{ textShadow: '0 1px 0 rgba(0,0,0,0.35)' }}
        >
          {tape.title}
        </span>
        <Band ink={tape.ink} />
        <span className="my-2 text-[8px] font-semibold tracking-[0.12em] opacity-80">{pad(n)}</span>
        <Band ink={tape.ink} />
      </div>
      {/* rounded spine: light falls across the curve */}
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.45),rgba(0,0,0,0.05)_22%,rgba(255,255,255,0.16)_42%,rgba(255,255,255,0.04)_60%,rgba(0,0,0,0.3)_88%,rgba(0,0,0,0.5))]" />
    </div>
  )
}

function Cover({ tape }: { tape: Tape }) {
  const year = tape.meta.split('·').pop()?.trim()
  const tall = tape.plate === 'tall'
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: tape.cloth, color: tape.ink }}>
      <span className="absolute inset-0" style={{ backgroundImage: linen }} />
      {/* blind-stamped frame */}
      <span className="absolute bottom-3 left-[20px] right-3 top-3 border opacity-35" style={{ borderColor: tape.ink }} />

      <div className={`absolute bottom-5 left-[26px] right-[18px] top-5 flex ${tall ? 'flex-row gap-3' : 'flex-col'} items-center`}>
        {tall ? (
          <>
            <div className="flex h-full flex-1 flex-col justify-between py-1 text-left">
              <span className="text-[7px] font-semibold uppercase tracking-[0.3em] opacity-75">Rajif Fandi</span>
              <span>
                <span className="block h-px w-6 opacity-60" style={{ background: tape.ink }} />
                <span className="mt-3 block font-display text-[23px] font-semibold leading-[0.95]">{tape.title}</span>
                <span className="mt-3 block text-[7px] uppercase tracking-[0.25em] opacity-75">{tape.project}</span>
              </span>
              <span className="text-[7px] uppercase tracking-[0.25em] opacity-70">{year}</span>
            </div>
            <Plate tape={tape} className="h-full w-[78px] shrink-0" />
          </>
        ) : (
          <>
            <span className="text-[7px] font-semibold uppercase tracking-[0.35em] opacity-75">Rajif Fandi</span>
            <span className="mt-2 line-clamp-2 block text-center font-display text-[21px] font-semibold leading-[0.95]">{tape.title}</span>
            <span className="mt-2 text-[8px] opacity-70">◆</span>
            <Plate tape={tape} className="mt-2 w-full flex-1" />
            <span className="mt-3 text-[7px] uppercase tracking-[0.3em] opacity-75">
              {tape.project} · {year}
            </span>
          </>
        )}
      </div>

      {/* hinge groove next to the spine, then light across the board */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-[14px] bg-[linear-gradient(90deg,rgba(0,0,0,0.35),rgba(0,0,0,0.05)_55%,rgba(255,255,255,0.12)_70%,rgba(0,0,0,0.18)_85%,transparent)]" />
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,rgba(255,255,255,0.14),transparent_35%,transparent_70%,rgba(0,0,0,0.16))]" />
    </div>
  )
}

/** The artwork, mounted on the cover like a tipped-in print. */
function Plate({ tape, className }: { tape: Tape; className: string }) {
  return (
    <span className={`block min-h-0 overflow-hidden bg-[#f7f3ea] p-[3px] shadow-[0_6px_14px_-6px_rgba(0,0,0,0.6)] ${className}`}>
      <span className="block h-full w-full overflow-hidden" style={{ background: tape.fit === 'contain' ? tape.cloth : '#111' }}>
        <img
          src={tape.image}
          alt=""
          draggable={false}
          loading="lazy"
          className={`h-full w-full ${tape.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
          style={{ objectPosition: tape.pos ?? 'top' }}
        />
      </span>
    </span>
  )
}

/** Fore-edge of the page block. */
const pagesSide =
  'repeating-linear-gradient(90deg, rgba(120,105,80,0.22) 0 1px, transparent 1px 2.5px), linear-gradient(90deg, #e9e0cc, #f8f3e6 40%, #efe6d2)'
/** Page block seen from above. */
const pagesTop =
  'repeating-linear-gradient(0deg, rgba(120,105,80,0.2) 0 1px, transparent 1px 2.5px), linear-gradient(0deg, #e6dcc6, #f7f2e5)'

/* ------------------------------------------------------------------ */
/* An opened book: it leaves the shelf, grows, and its cover swings    */
/* open into a two-page spread — the artwork on the left (the inside   */
/* of the cover) and the project notes on the right.                   */
/* On narrow screens the book opens upwards instead, pages stacked.    */
/* ------------------------------------------------------------------ */

const paper = 'linear-gradient(90deg, #f3eee2, #fbf8f1 12%, #fbf8f1 88%, #f1ebdd)'

function OpenBook({ tape, n, onClose }: { tape: Tape; n: number; onClose: () => void }) {
  const story = stories[tape.title]
  const [vertical] = useState(() => window.matchMedia('(max-width: 639px)').matches)
  const swing = [0.65, 0, 0.25, 1] as const

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const seeProject = () => {
    onClose()
    // wait for the book to close and the page to unlock before scrolling
    window.setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 1100)
  }

  // the closed book is the right (or lower) half of the spread, so start shifted to centre that half
  const shut = vertical ? { y: '-25%', x: 0 } : { x: '-25%', y: 0 }

  return (
    <motion.div
      data-shelf-keep
      role="dialog"
      aria-modal="true"
      aria-label={`${tape.title} — project notes`}
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      initial="shut"
      animate="open"
      exit="shut"
      variants={{ shut: { opacity: 1, transition: { duration: 1.05 } }, open: { opacity: 1 } }}
    >
      <motion.div
        className="absolute inset-0 bg-[#faf8f3]/80 backdrop-blur-md"
        onClick={onClose}
        variants={{
          shut: { opacity: 0, transition: { duration: 0.35, delay: 0.7 } },
          open: { opacity: 1, transition: { duration: 0.4 } },
        }}
      />

      <motion.div
        className={`relative ${vertical ? 'h-[min(88svh,760px)] w-[min(92vw,430px)]' : 'h-[min(640px,82vh)] w-[min(1040px,92vw)]'}`}
        style={{ perspective: 2400 }}
        variants={{
          shut: { ...shut, scale: 0.45, opacity: 0, transition: { duration: 0.45, delay: 0.55, ease } },
          open: { x: 0, y: 0, scale: 1, opacity: 1, transition: { duration: 0.6, ease } },
        }}
      >
        {/* soft shadow under the open book */}
        <span className="pointer-events-none absolute -inset-x-6 -bottom-8 h-16 rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.22),transparent)]" />

        {/* back board + right (or lower) page: the project notes */}
        <div
          className={`absolute overflow-hidden rounded-[3px] p-[7px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] ${vertical ? 'inset-x-0 bottom-0 top-1/2' : 'inset-y-0 left-1/2 right-0'}`}
          style={{ background: tape.cloth }}
        >
          <div className="relative h-full overflow-y-auto" style={{ background: paper }}>
            {/* gutter shadow at the binding */}
            <span
              className={`pointer-events-none absolute ${vertical ? 'inset-x-0 top-0 h-8 bg-gradient-to-b' : 'inset-y-0 left-0 w-10 bg-gradient-to-r'} from-black/15 to-transparent`}
            />
            <div className={`relative flex min-h-full flex-col ${vertical ? 'px-6 py-6' : 'px-10 py-10 lg:px-12'}`}>
              <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#111]/50">
                Rajif Fandi Project Library · № {pad(n)}
              </p>
              <h2 className={`mt-3 font-display font-semibold leading-[0.95] text-[#111] ${vertical ? 'text-3xl' : 'text-4xl lg:text-5xl'}`}>
                {tape.title}
              </h2>
              <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-[#111]/60">
                {tape.project} · {tape.meta}
              </p>
              <span className="my-5 block h-px w-12 bg-[#111]/30" />
              <p className={`leading-relaxed text-[#111]/75 ${vertical ? 'text-[13px]' : 'text-[15px]'}`}>{story.about}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {story.tags.map((t) => (
                  <span key={t} className="rounded-full border border-[#111]/15 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-[#111]/70">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                {story.href && (
                  <a
                    href={story.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#111] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#3a3a3a]"
                  >
                    {story.hrefLabel}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={seeProject}
                  className="inline-flex items-center gap-2 rounded-full border border-[#111]/25 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#111] transition-colors hover:border-[#111]"
                >
                  See all projects
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* the cover: swings open around the binding; its inside is the artwork page */}
        <motion.div
          className={`absolute ${vertical ? 'inset-x-0 bottom-0 top-1/2 origin-top' : 'inset-y-0 left-1/2 right-0 origin-left'}`}
          style={{ transformStyle: 'preserve-3d' }}
          variants={{
            shut: vertical
              ? { rotateX: 0, transition: { duration: 0.6, ease: swing } }
              : { rotateY: 0, transition: { duration: 0.6, ease: swing } },
            open: vertical
              ? { rotateX: 180, transition: { duration: 1, delay: 0.4, ease: swing } }
              : { rotateY: -180, transition: { duration: 1, delay: 0.4, ease: swing } },
          }}
        >
          {/* outside of the cover */}
          <div className="absolute inset-0 overflow-hidden rounded-[3px] [backface-visibility:hidden]">
            <Cover tape={tape} />
          </div>
          {/* inside of the cover: the artwork, tipped in on paper */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[3px] p-[7px] [backface-visibility:hidden]"
            style={{ background: tape.cloth, transform: vertical ? 'rotateX(180deg)' : 'rotateY(180deg)' }}
          >
            <div className={`relative flex h-full flex-col ${vertical ? 'p-4' : 'p-8'}`} style={{ background: paper }}>
              <span
                className={`pointer-events-none absolute ${vertical ? 'inset-x-0 bottom-0 h-8 bg-gradient-to-t' : 'inset-y-0 right-0 w-10 bg-gradient-to-l'} from-black/15 to-transparent`}
              />
              <div className="relative min-h-0 flex-1 bg-[#efe9dc] p-2 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
                <img
                  src={tape.image}
                  alt={tape.title}
                  draggable={false}
                  // the Gili Amor captures are whole long pages: show the top of the page, large enough to read
                  className={`h-full w-full ${tape.project === 'Gili Amor' ? 'object-cover object-top' : 'object-contain'}`}
                />
              </div>
              <p className="relative mt-3 text-center text-[9px] uppercase tracking-[0.3em] text-[#111]/55">
                Plate {pad(n)} — {tape.title}
              </p>
            </div>
          </div>
        </motion.div>

        {/* close */}
        <motion.button
          type="button"
          onClick={onClose}
          className={`absolute z-10 inline-flex items-center gap-2 rounded-full border border-[#111]/15 bg-white/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#111] shadow-lg shadow-black/10 backdrop-blur transition-colors hover:bg-[#111] hover:text-white ${vertical ? '-top-3 right-0 -translate-y-full' : '-top-4 right-0 -translate-y-full'}`}
          variants={{
            shut: { opacity: 0, y: 8, transition: { duration: 0.2 } },
            open: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 1.1 } },
          }}
        >
          <X className="h-3.5 w-3.5" />
          Close book
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

export function ShelfHero() {
  const reduce = useReducedMotion()
  const host = useRef<HTMLDivElement>(null)
  const boxes = useRef<(HTMLButtonElement | null)[]>([])
  const shadow = useRef<HTMLDivElement>(null)
  // the book pulled out to face you (-1: every book shows its spine) and the book opened to read
  const [selected, setSelected] = useState(-1)
  const [reading, setReading] = useState<number | null>(null)
  const sim = useRef({
    pos: 0,
    target: 0,
    dragging: false,
    moved: 0,
    active: 0,
    hovered: -1,
    lift: new Array<number>(N).fill(0),
    sel: -1,
    face: 0, // 0 = all closed, 1 = the selected book faces you
    reading: -1,
  })

  const select = useCallback((i: number) => {
    sim.current.sel = i
    setSelected(i)
  }, [])
  const goTo = useCallback(
    (i: number) => {
      const s = sim.current
      const n = ((i % N) + N) % N
      // move the shortest way round the loop
      s.target = s.pos + dist(n, s.pos)
      select(n)
    },
    [select],
  )
  const step = useCallback((d: number) => goTo(Math.round(sim.current.target) + d), [goTo])
  const openBook = useCallback((i: number) => {
    sim.current.reading = i
    setReading(i)
  }, [])

  useEffect(() => {
    const el = host.current
    if (!el) return
    const s = sim.current
    let raf = 0
    let last = performance.now()
    let visible = true

    const layout = () => {
      const fit = Math.min(1.08, Math.max(0.55, el.clientWidth / 1150))
      for (let i = 0; i < N; i++) {
        const b = boxes.current[i]
        if (!b) continue
        const d = dist(i, s.pos)
        const u = Math.abs(d)
        const t = Math.max(0, 1 - u) // 1 when centred
        // smoothstep; 0 = cover facing, 1 = spine facing. Only a selected book turns to face you.
        const turn = 1 - t * t * (3 - 2 * t) * s.face
        const scale = (1 - SHRINK * Math.min(u, 9)) * fit
        const x = Math.sign(d) * (closedOffset(u) + (offset(u) - closedOffset(u)) * s.face) * fit
        const angle = turn * 90
        // sideways books are drawn shallow (only the spine reads), and regain full depth as they turn to face you
        const k = 1 - turn * (1 - DEPTH)
        // keep the spine on the shelf line, and bring a turning book forward so its corners clear the neighbours
        const back =
          (-((COVER * k) / 2 - SPINE / 2) * Math.sin((angle * Math.PI) / 180) + 70 * s.face * Math.sin(Math.PI * Math.min(u, 1))) * scale
        const shown = u < VISIBLE + 0.6
        // lift the book under the pointer a little, like pulling it off the shelf
        s.lift[i] += ((i === s.hovered && !s.dragging ? 1 : 0) - s.lift[i]) * 0.18
        const y = -s.lift[i] * 26 * fit
        b.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${back.toFixed(1)}px) scale(${scale.toFixed(3)}) rotateY(${angle.toFixed(2)}deg) scaleX(${k.toFixed(3)})`
        b.style.visibility = shown && i !== s.reading ? '' : 'hidden' // the opened book has left the shelf
        b.style.zIndex = String(100 - Math.round(u * 4))
      }
      const span = (v: number) => closedOffset(v) + (offset(v) - closedOffset(v)) * s.face
      const inner = (span(VISIBLE - 1.2) * fit).toFixed(0)
      const outer = (span(VISIBLE - 0.1) * fit).toFixed(0)
      const mask = `linear-gradient(90deg, transparent calc(50% - ${outer}px), black calc(50% - ${inner}px), black calc(50% + ${inner}px), transparent calc(50% + ${outer}px))`
      el.style.maskImage = mask
      el.style.webkitMaskImage = mask
      const sh = shadow.current
      if (sh) {
        sh.style.width = `${Math.round(span(VISIBLE) * fit * 2.15)}px`
        sh.style.height = `${Math.round(70 * fit)}px`
        sh.style.marginTop = `${Math.round((H / 2) * fit - 28 * fit)}px`
      }
      const a = ((Math.round(s.pos) % N) + N) % N
      s.active = a
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      s.face += ((s.sel >= 0 ? 1 : 0) - s.face) * Math.min(1, dt * (reduce ? 30 : 6))
      if (!s.dragging) s.pos += (s.target - s.pos) * Math.min(1, dt * 5.5)
      layout()
      if (visible) raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(([e]) => {
      const was = visible
      visible = e.isIntersecting
      if (visible && !was) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(el)

    // drag to browse
    let id: number | null = null
    let lastX = 0
    const down = (e: PointerEvent) => {
      id = e.pointerId
      s.dragging = true
      s.moved = 0
      lastX = e.clientX
    }
    const move = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      const dx = e.clientX - lastX
      lastX = e.clientX
      s.moved += Math.abs(dx)
      s.pos -= dx / 70
      if (s.moved > 6 && !el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId)
    }
    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      id = null
      s.dragging = false
      s.target = Math.round(s.pos)
      // a pulled-out book follows the shelf: whichever lands in the middle is the one facing you
      if (s.sel >= 0 && s.moved > 6) {
        s.sel = ((s.target % N) + N) % N
        setSelected(s.sel)
      }
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    const onResize = () => layout()
    window.addEventListener('resize', onResize)

    layout()
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      window.removeEventListener('resize', onResize)
    }
  }, [reduce])

  const onTape = (i: number) => {
    const s = sim.current
    if (s.moved > 6) return
    // first click pulls the book out to face you; a click on the facing cover opens it
    if (i === s.sel && i === s.active && s.face > 0.6) openBook(i)
    else goTo(i)
  }

  // a click anywhere that is not a book (or a shelf control) puts every book back
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const s = sim.current
      if (s.sel < 0 || s.reading >= 0 || s.moved > 6) return
      if ((e.target as Element | null)?.closest?.('[data-shelf-keep]')) return
      select(-1)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [select])

  const closeBook = useCallback(() => {
    setReading(null)
    // back on the shelf while the blurred backdrop still covers it, so it never pops in afterwards
    window.setTimeout(() => (sim.current.reading = -1), 650)
  }, [])

  const [first, ...rest] = profile.name.split(' ')
  const cur = selected >= 0 ? tapes[selected] : null

  return (
    <section id="home" className="relative isolate overflow-hidden bg-ink text-[#111]">
      {/* fine grid fading out from the shelf, and a soft spotlight on the books */}
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[45%] h-[70vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,0,0,0.045),transparent)]" />

      <div className="relative mx-auto flex min-h-svh max-w-[1500px] flex-col px-5 pb-8 pt-24 md:px-10 md:pt-24">
        {/* top meta row */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-between gap-3 text-[9px] uppercase tracking-[0.22em] text-[#111]/70 sm:text-[10px]"
        >
          {/* a library tag: punched hole, red catalogue rule, typed label */}
          <span className="relative flex -rotate-1 items-center gap-2 rounded-[3px] border border-black/10 bg-[#fffdf6] py-1.5 pl-2.5 pr-3 font-mono shadow-[0_6px_14px_-10px_rgba(0,0,0,0.45)]">
            <span className="h-2 w-2 shrink-0 rounded-full border border-black/20 bg-[#efe8d8] shadow-[inset_0_1px_1px_rgba(0,0,0,0.25)]" />
            <span className="absolute inset-x-2 top-[3px] h-px bg-[#b3362c]/50" />
            <span>
              <span className="hidden sm:inline">The </span>Project Library
            </span>
            <span className="hidden text-[#111]/45 sm:inline">· Vol. {pad(N)}</span>
          </span>
          {/* circulation status, stamped like a library card */}
          <RedStamp className="rotate-[4deg] !px-2.5 !py-1 text-[9px] sm:text-[10px]">
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b3362c]/50" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#b3362c]" />
              </span>
              Available
            </span>
          </RedStamp>
        </motion.div>

        {/* name, small screens */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="mt-6 text-center font-display text-[3.4rem] font-medium leading-[0.9] tracking-[-0.02em] sm:text-[4.5rem] md:mt-5 md:text-[5.25rem] lg:text-[6rem]"
        >
          {first} <span className="italic">{rest.join(' ')}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
          className="mt-3 flex items-center justify-center gap-3 whitespace-nowrap text-[9.5px] uppercase tracking-[0.18em] text-[#111]/60 sm:text-[11px] sm:tracking-[0.3em] md:mb-6"
        >
          <span className="hidden h-px w-10 bg-[#111]/30 sm:block" />
          Web Developer & Graphic Designer
          <span className="hidden h-px w-10 bg-[#111]/30 sm:block" />
        </motion.p>

        {/* stage */}
        <div className="relative z-10 flex flex-1 items-center justify-center">
          {/* huge name either side, like the reference's side titles */}

          {/* oval floor shadow under the shelf */}
          <div
            ref={shadow}
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 rounded-[50%]"
            style={{ background: 'radial-gradient(closest-side, rgba(17,17,17,0.2), rgba(17,17,17,0.09) 55%, transparent)' }}
          />
          <motion.div
            ref={host}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.55, ease }}
            className="relative -my-[70px] h-[370px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[460px] md:h-[540px]"
            style={{ perspective: '1700px', perspectiveOrigin: '50% -90%' }}
            onPointerLeave={() => (sim.current.hovered = -1)}
            onPointerMove={(e) => {
              const s = sim.current
              if (s.hovered < 0 || e.pointerType !== 'mouse') return
              const b = boxes.current[s.hovered]
              if (!b) return
              // the button itself is edge-on for a sideways book, so measure the faces you can actually see
              const r = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity }
              for (const f of Array.from(b.children)) {
                const fr = f.getBoundingClientRect()
                if (fr.width < 1 || fr.height < 1) continue
                r.left = Math.min(r.left, fr.left)
                r.right = Math.max(r.right, fr.right)
                r.top = Math.min(r.top, fr.top)
                r.bottom = Math.max(r.bottom, fr.bottom)
              }
              const slack = 34 // px the book rises; keep it up while the pointer is in that gap
              if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom + slack) s.hovered = -1
            }}
          >
            <div className="absolute left-1/2 top-1/2" style={{ transformStyle: 'preserve-3d' }}>
              {tapes.map((tape, i) => (
                <button
                  key={tape.title}
                  ref={(n) => {
                    boxes.current[i] = n
                  }}
                  type="button"
                  data-shelf-keep
                  onClick={() => onTape(i)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') sim.current.hovered = i
                  }}
                  aria-label={i === selected ? `Open ${tape.title}` : `Pull out ${tape.title}`}
                  className="absolute left-0 top-0 block will-change-transform"
                  style={{ width: COVER, height: H, transformStyle: 'preserve-3d' }}
                >
                  {/* front cover */}
                  <span
                    className="absolute inset-0 [backface-visibility:hidden]"
                    style={{ transform: `translateZ(${SPINE / 2}px)` }}
                  >
                    <Cover tape={tape} />
                  </span>
                  {/* back cover */}
                  <span
                    className="absolute inset-0 [backface-visibility:hidden]"
                    style={{ transform: `rotateY(180deg) translateZ(${SPINE / 2}px)`, background: tape.cloth }}
                  >
                    <span className="absolute inset-0 bg-black/30" style={{ backgroundImage: linen }} />
                  </span>
                  {/* spine (left side) */}
                  <span
                    className="absolute top-0 h-full [backface-visibility:hidden]"
                    style={{ width: SPINE, left: (COVER - SPINE) / 2, transform: `rotateY(-90deg) translateZ(${COVER / 2}px)` }}
                  >
                    <Spine tape={tape} n={i + 1} />
                  </span>
                  {/* page block, fore-edge (right side) — set in from the boards */}
                  <span
                    className="absolute [backface-visibility:hidden]"
                    style={{
                      width: SPINE - 5,
                      height: H - 8,
                      top: 4,
                      left: (COVER - SPINE + 5) / 2,
                      transform: `rotateY(90deg) translateZ(${COVER / 2 - 3}px)`,
                      background: pagesSide,
                      boxShadow: 'inset 0 0 6px rgba(0,0,0,0.18)',
                    }}
                  />
                  {/* top: boards with the page block between them */}
                  <span
                    className="absolute left-0 [backface-visibility:hidden]"
                    style={{
                      width: COVER,
                      height: SPINE,
                      top: (H - SPINE) / 2,
                      transform: `rotateX(90deg) translateZ(${H / 2}px)`,
                      background: tape.cloth,
                    }}
                  >
                    <span
                      className="absolute bottom-[3px] left-[5px] right-[3px] top-[3px]"
                      style={{ background: pagesTop, boxShadow: 'inset 0 0 5px rgba(0,0,0,0.2)' }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* active title; above the stage, whose box reaches down over the arrows */}
        <div className="relative z-20 mt-2 flex flex-col items-center text-center">
          <div className="flex items-center gap-4" data-shelf-keep>
            <button
              onClick={() => step(-1)}
              aria-label="Previous"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#111]/20 transition-colors hover:bg-[#111] hover:text-[#fff]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="min-w-[13rem] sm:min-w-[20rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={cur ? selected : 'shelf'}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#111]/50">
                    <span className="hidden sm:inline">Rajif Fandi </span>Project Library
                    {cur ? ` · № ${pad(selected + 1)}` : ''}
                  </p>
                  <p className="font-display text-3xl font-semibold leading-none text-[#111] sm:text-4xl">
                    {cur ? cur.title : 'Pick a book'}
                  </p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-[#111]/60">
                    {cur ? (
                      <>
                        {cur.project} · {cur.meta}
                      </>
                    ) : (
                      `${N} projects on the shelf`
                    )}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <button
              onClick={() => step(1)}
              aria-label="Next"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#111]/20 transition-colors hover:bg-[#111] hover:text-[#fff]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-[#111] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#3a3a3a]"
              >
                View work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#111]/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111] transition-colors hover:border-[#111] hover:text-[#111]"
              >
                Get in touch
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* timeline scrubber */}
        <div className="mt-8">
          <div className="relative flex h-6 items-end justify-between" data-shelf-keep>
            <span className="absolute inset-x-0 bottom-0 h-px bg-[#111]/20" />
            {tapes.map((t, i) => (
              <button
                key={t.title}
                onClick={() => goTo(i)}
                aria-label={`Go to ${t.title}`}
                className="group relative flex h-6 w-4 items-end justify-center"
              >
                <span
                  className={`block w-px transition-all duration-300 ${
                    i === selected ? 'h-5 bg-[#111]' : 'h-2 bg-[#111]/35 group-hover:h-3.5'
                  }`}
                />
                {i === selected && (
                  <motion.span
                    layoutId="shelf-dot"
                    className="absolute -bottom-[3px] h-[7px] w-[7px] rounded-full bg-[#111]"
                  />
                )}
              </button>
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[9px] uppercase tracking-[0.25em] text-[#111]/60 sm:text-[10px]">
            <span>
              {selected >= 0 ? pad(selected + 1) : '--'} / {pad(N)}
            </span>
            <span className="hidden sm:block">{cur ? 'Click the cover to open the book' : 'Click a spine to pull a book out'}</span>
            <span>Less noise. More craft.</span>
          </div>
        </div>
      </div>

      {createPortal(
        <AnimatePresence
          onExitComplete={() => {
            // the book goes back on the shelf once it has closed
            sim.current.reading = -1
          }}
        >
          {reading !== null && <OpenBook key={reading} tape={tapes[reading]} n={reading + 1} onClose={closeBook} />}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  )
}
