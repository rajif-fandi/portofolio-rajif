import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll, type MotionValue } from 'framer-motion'
import { Check, Copy } from 'lucide-react'
import { profile } from '../data'
import { GithubIcon, InstagramIcon } from './ui'

/* ------------------------------------------------------------------ */
/* Contact: an old red postbox. As you scroll to it its slot flap lifts */
/* and a postcard slides out of it (and back in as you scroll up): a handwritten note, typed    */
/* address lines, a stamp and a postmark. "Say hello" posts the card   */
/* back through the slot and opens your mail app.                      */
/* ------------------------------------------------------------------ */

const CARD = '#fbf6ea'
const grain =
  'repeating-linear-gradient(0deg, rgba(120,95,50,0.035) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(120,95,50,0.03) 0 1px, transparent 1px 4px)'
const ease = [0.22, 1, 0.36, 1] as const
const headline = "Let's build something remarkable together."
const note = 'Have a project, an internship opportunity, or just want to say hi? My inbox is always open.'
const instagram = '@' + profile.socials.instagram.replace(/\/$/, '').split('/').pop()

/** Words written one after another, as if by hand. */
function Handwritten({ text, className, delay = 0 }: { text: string; className: string; delay?: number }) {
  return (
    <motion.p
      className={className}
      variants={{ shown: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      {text.split(' ').map((w, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          variants={{
            hidden: { opacity: 0, y: 6, filter: 'blur(3px)' },
            shown: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.35 } },
          }}
        >
          {w}{' '}
        </motion.span>
      ))}
    </motion.p>
  )
}

/** Postage stamp with perforated edges. */
function Stamp() {
  return (
    <motion.div
      className="relative h-[104px] w-[86px] shrink-0 p-[6px] md:h-[118px] md:w-[96px]"
      style={{
        background: '#fff',
        // perforations: a row of bites along every edge, solid paper inside
        maskImage: 'radial-gradient(circle at 4px 4px, transparent 2.6px, black 3px), linear-gradient(black, black)',
        maskSize: '8px 8px, calc(100% - 8px) calc(100% - 8px)',
        maskPosition: '-4px -4px, center',
        maskRepeat: 'repeat, no-repeat',
      }}
      variants={{
        hidden: { opacity: 0, rotate: 14, y: -30, scale: 1.2 },
        shown: { opacity: 1, rotate: 4, y: 0, scale: 1, transition: { delay: 1.1, type: 'spring', stiffness: 260, damping: 18 } },
      }}
    >
      <div className="relative flex h-full flex-col items-center justify-between overflow-hidden bg-[#1f3a33] py-2 text-[#f1ede4]">
        <span className="text-[7px] font-semibold uppercase tracking-[0.25em] opacity-80">Indonesia</span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f1ede4]/80 font-display text-lg italic">RF</span>
        <span className="font-display text-sm leading-none">2026</span>
        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.12),transparent_45%)]" />
      </div>
    </motion.div>
  )
}

/** Round postmark with wavy cancel lines, struck over the stamp. */
function Postmark() {
  return (
    <motion.svg
      viewBox="0 0 200 110"
      className="pointer-events-none absolute -left-24 top-3 w-[170px] text-[#111] mix-blend-multiply md:-left-28 md:w-[190px]"
      variants={{
        hidden: { opacity: 0, scale: 1.7, rotate: -18 },
        shown: { opacity: 0.62, scale: 1, rotate: -8, transition: { delay: 1.6, type: 'spring', stiffness: 420, damping: 16 } },
      }}
    >
      <defs>
        <path id="pm-top" d="M 22 55 A 33 33 0 0 1 88 55" />
        <path id="pm-bottom" d="M 18 55 A 37 37 0 0 0 92 55" />
      </defs>
      <circle cx="55" cy="55" r="45" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="55" cy="55" r="29" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text fontSize="8.5" fontFamily="ui-monospace, monospace" letterSpacing="2" fill="currentColor">
        <textPath href="#pm-top" startOffset="50%" textAnchor="middle">
          PROJECT LIBRARY
        </textPath>
      </text>
      <text fontSize="8" fontFamily="ui-monospace, monospace" letterSpacing="2" fill="currentColor">
        <textPath href="#pm-bottom" startOffset="50%" textAnchor="middle">
          INDONESIA
        </textPath>
      </text>
      <text x="55" y="59" fontSize="11" fontFamily="ui-monospace, monospace" textAnchor="middle" fill="currentColor">
        2026
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M 104 ${33 + i * 11} q 12 -6 24 0 t 24 0 t 24 0 t 22 0`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      ))}
    </motion.svg>
  )
}

/** Vintage red pillar box. `open` lifts the slot flap; `rise` (0–100) pushes a card up out of the slot. */
function Postbox({
  shown,
  open,
  posting,
  rise,
  slotOpacity,
  slotCard,
}: {
  shown: boolean
  open: boolean
  posting: boolean
  rise: MotionValue<number>
  slotOpacity: MotionValue<number>
  slotCard: RefObject<HTMLDivElement | null>
}) {
  const hidden = useMotionTemplate`${rise}%`
  const red = 'linear-gradient(90deg, #6d120e, #a8251c 14%, #d23a2e 38%, #e2503f 50%, #c3302a 66%, #9a1f18 86%, #5e0f0b)'
  return (
    <motion.div
      className="relative z-10 mx-auto w-[170px] md:w-[210px]"
      initial={{ opacity: 0, y: 40 }}
      animate={shown ? { opacity: 1, y: 0, rotate: posting ? [0, -2, 2, -1, 0] : 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease }}
      aria-hidden
    >
      {/* domed cap */}
      <div className="relative h-14 rounded-t-[110px] md:h-16" style={{ background: red }}>
        <span className="absolute left-1/2 top-2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#e2503f] shadow-[inset_-2px_-2px_3px_rgba(0,0,0,0.35)]" />
        <span className="pointer-events-none absolute inset-0 rounded-t-[110px] bg-[radial-gradient(ellipse_at_40%_20%,rgba(255,255,255,0.28),transparent_55%)]" />
      </div>
      {/* rim */}
      <div className="relative -mx-2 h-3.5 rounded-[3px] shadow-[0_4px_6px_-2px_rgba(0,0,0,0.4)]" style={{ background: red }} />

      {/* body */}
      <div className="relative h-[270px] overflow-hidden md:h-[330px]" style={{ background: red }}>
        {/* letter slot, with its flap */}
        <div
          className="relative mx-auto mt-6 h-6 w-[72%] rounded-[3px] bg-[#1c0605] shadow-[inset_0_3px_6px_rgba(0,0,0,0.8),0_1px_0_rgba(255,255,255,0.25)]"
          style={{ perspective: 300 }}
        >
          <motion.span
            className="absolute -inset-x-1 -top-1 h-5 origin-top rounded-[3px] shadow-[0_2px_3px_rgba(0,0,0,0.35)]"
            style={{ background: red }}
            animate={{ rotateX: open || posting ? -72 : 0 }}
            transition={{ duration: 0.35, ease }}
          />
        </div>
        {/* collection plate */}
        <div className="mx-auto mt-6 w-[72%] rounded-[3px] border-2 border-[#5e0f0b]/50 bg-[#f6efdf] px-2 py-2 text-center shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)]">
          <p className="whitespace-nowrap font-mono text-[7px] uppercase tracking-[0.15em] text-[#111]/60 md:text-[8px] md:tracking-[0.25em]">Letters · Postcards</p>
          <p className="mt-0.5 font-display text-base italic leading-tight text-[#111] md:text-lg">Project Library</p>
          <p className="mt-0.5 whitespace-nowrap font-mono text-[7px] uppercase tracking-[0.15em] text-[#111]/50 md:tracking-[0.2em]">Collection: anytime</p>
        </div>
        {/* embossed monogram */}
        <div className="mx-auto mt-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#5e0f0b]/50 font-display text-lg italic text-[#5e0f0b] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] md:h-12 md:w-12">
          RF
        </div>
        {/* door with keyhole */}
        <div className="absolute inset-x-6 bottom-5 top-[70%] md:bottom-6 md:top-[64%] rounded-[4px] border-2 border-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
          <span className="absolute left-1/2 top-3 h-3 w-2 -translate-x-1/2 rounded-full bg-[#1c0605]" />
        </div>
        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_30%)]" />
      </div>

      {/* the card coming up out of the slot: everything below the slot's middle is still inside the box */}
      <motion.div
        ref={slotCard}
        style={{ opacity: slotOpacity }}
        className="pointer-events-none absolute left-[22%] right-[22%] top-[106px] aspect-[1.45] -translate-y-full overflow-hidden md:top-[114px]"
      >
        <motion.div
          className="h-full w-full rounded-[3px] border border-black/10 shadow-[0_-6px_12px_-6px_rgba(0,0,0,0.3)]"
          style={{ background: CARD, backgroundImage: grain, y: hidden }}
        >
          <div className="mx-[12%] mt-[14%] h-[2px] bg-[#111]/15" />
          <div className="mx-[12%] mt-[8%] h-[2px] w-1/2 bg-[#111]/10" />
        </motion.div>
      </motion.div>

      {/* plinth and floor shadow */}
      <div className="relative -mx-3 h-5 rounded-[3px] bg-[linear-gradient(90deg,#1a1a1a,#3d3d3d_50%,#1a1a1a)]" />
      <span className="pointer-events-none absolute -bottom-6 left-1/2 h-8 w-[150%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.25),transparent)]" />
    </motion.div>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [sending, setSending] = useState(false)
  const timers = useRef<number[]>([])
  const stage = useRef<HTMLDivElement>(null)
  const inView = useInView(stage, { margin: '-120px' })
  const card = useRef<HTMLElement>(null)
  const slotCard = useRef<HTMLDivElement>(null)

  // The card follows the scroll, both ways, every time:
  //   0 → RISE   it is pushed up out of the slot (the small card in the postbox)
  //   RISE → 1   it leaves the box and grows into the full postcard, from exactly where the small one stood
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start 0.85', 'start 0.3'] })
  const posted = useMotionValue(0) // 1 while "Say hello" has posted the card
  const RISE = 0.35
  const rise = useMotionValue(100)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const scaleX = useMotionValue(1)
  const scaleY = useMotionValue(1)
  const rotate = useMotionValue(0)
  const shown = useMotionValue(0)
  const slotOpacity = useMotionValue(0)
  const ink = useMotionValue(0)
  const [flapOpen, setFlapOpen] = useState(false)
  const [written, setWritten] = useState(false)

  const place = useCallback(() => {
    const v = scrollYProgress.get() * (1 - posted.get())
    const clamp = (n: number) => Math.min(1, Math.max(0, n))
    const up = clamp(v / RISE)
    const t = clamp((v - RISE) / (1 - RISE))
    const fly = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 // ease in and out
    rise.set((1 - up) * 100)
    shown.set(v >= RISE ? 1 : 0)
    slotOpacity.set(v >= RISE ? 0 : 1) // the small card becomes the big one
    ink.set(clamp((v - 0.85) / 0.15)) // the printed face shows only once the card has landed
    const a = card.current
    const c = slotCard.current
    const st = stage.current
    if (a && c && st) {
      const sr = st.getBoundingClientRect()
      const cr = c.getBoundingClientRect()
      const sx = cr.width / a.offsetWidth
      const sy = cr.height / a.offsetHeight
      x.set((cr.left - sr.left - a.offsetLeft) * (1 - fly))
      y.set((cr.top - sr.top - a.offsetTop) * (1 - fly))
      scaleX.set(sx + (1 - sx) * fly)
      scaleY.set(sy + (1 - sy) * fly)
      rotate.set(-1.2 * fly)
    }
    setFlapOpen(v > 0.005)
    setWritten(v > 0.95)
  }, [scrollYProgress, posted, rise, shown, slotOpacity, ink, x, y, scaleX, scaleY, rotate])
  useMotionValueEvent(scrollYProgress, 'change', place)
  useMotionValueEvent(posted, 'change', place)
  useEffect(() => {
    const raf = requestAnimationFrame(place) // once laid out
    window.addEventListener('resize', place)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', place)
    }
  }, [place])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      timers.current.push(window.setTimeout(() => setCopied(false), 1800))
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  // the card is posted back through the slot first, then the mail app opens
  const sayHello = (e: React.MouseEvent) => {
    e.preventDefault()
    if (sending) return
    setSending(true)
    animate(posted, 1, { duration: 0.75, ease: [0.55, 0, 0.75, 0.2] })
    timers.current.push(window.setTimeout(() => (window.location.href = `mailto:${profile.email}`), 1400))
    timers.current.push(
      window.setTimeout(() => {
        setSending(false)
        animate(posted, 0, { type: 'spring', stiffness: 60, damping: 15 })
      }, 3200),
    )
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <p className="mb-10 flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.35em] text-[#111]/60 md:mb-14">
        <span className="font-display text-base italic normal-case tracking-normal text-muted">IV</span>
        <span className="h-px w-10 bg-[#111]/30" />
        Contact
      </p>

      <div ref={stage} className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[210px_1fr] lg:gap-16">
        <Postbox shown={inView} open={flapOpen} posting={sending} rise={rise} slotOpacity={slotOpacity} slotCard={slotCard} />

        {/* the postcard, which comes out of the slot */}
        <motion.article
          ref={card}
          initial="hidden"
          // the note, stamp and address are written each time the card comes all the way out
          animate={written ? 'shown' : 'hidden'}
          className="relative z-20 overflow-hidden rounded-[6px] border border-black/10 shadow-[0_40px_70px_-40px_rgba(0,0,0,0.45)]"
          style={{ background: CARD, backgroundImage: grain, x, y, scaleX, scaleY, rotate, opacity: shown, transformOrigin: '0 0' }}
        >
          <motion.div style={{ opacity: ink }} className="grid gap-8 px-6 py-8 md:grid-cols-[1.25fr_1px_1fr] md:gap-10 md:px-12 md:py-12">
            {/* message side */}
            <div className="flex flex-col">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#111]/45">Post card · Project Library</p>
              <p className="mt-6 font-hand text-2xl text-[#111]/70">Dear reader,</p>
              <Handwritten
                text={headline}
                delay={0.15}
                className="mt-2 font-hand text-[2.6rem] font-semibold leading-[1.02] text-[#111] md:text-[3.4rem]"
              />
              <Handwritten text={note} delay={0.7} className="mt-4 max-w-md font-hand text-2xl leading-snug text-[#111]/75" />
              <motion.p
                className="mt-6 font-hand text-3xl text-[#111]"
                variants={{ hidden: { opacity: 0, x: -10 }, shown: { opacity: 1, x: 0, transition: { delay: 1.6 } } }}
              >
                — Rajif
              </motion.p>
            </div>

            {/* divider down the middle, as printed on every postcard */}
            <span className="hidden bg-[#111]/20 md:block" />

            {/* address side */}
            <div className="relative flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-2 pt-1">
                {[
                  { href: profile.socials.github, label: 'GitHub', icon: <GithubIcon className="h-4 w-4" /> },
                  { href: profile.socials.instagram, label: 'Instagram', icon: <InstagramIcon className="h-4 w-4" /> },
                ].map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    whileHover={{ y: -3, rotate: 6 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111]/20 text-[#111]/70 transition-colors hover:border-[#111] hover:text-[#111]"
                  >
                    {s.icon}
                  </motion.a>
                ))}
                </div>
                <div className="relative">
                  <Stamp />
                  <Postmark />
                </div>
              </div>

              <div className="mt-6 space-y-0 font-mono text-[13px] text-[#111]">
                {[
                  ['To', profile.name],
                  ['Mail', profile.email],
                  ['Insta', instagram],
                  ['From', `${profile.location} · open to remote`],
                ].map(([k, v], i) => (
                  <motion.div
                    key={k}
                    className="grid grid-cols-[52px_1fr] items-end gap-2 border-b border-[#111]/25 py-2.5"
                    variants={{
                      hidden: { clipPath: 'inset(0 100% 0 0)' },
                      shown: { clipPath: 'inset(0 0% 0 0)', transition: { delay: 0.3 + i * 0.2, duration: 0.6, ease: 'linear' } },
                    }}
                  >
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#111]/45">{k}</span>
                    <span className="truncate">{v}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  onClick={sayHello}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#111] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#3a3a3a]"
                >
                  Say hello
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </a>
                <button
                  type="button"
                  onClick={copy}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-2 rounded-full border border-[#111]/25 px-4 py-3 text-[11px] uppercase tracking-[0.15em] text-[#111]/75 transition-colors hover:border-[#111]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? 'ok' : 'copy'}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </motion.span>
                  </AnimatePresence>
                  {copied ? 'Copied' : 'Copy email'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.article>

        <AnimatePresence>
          {sending && (
            <motion.p
              className="pointer-events-none absolute inset-x-0 -bottom-10 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-[#111]/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Posted — opening your mail app…
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="hairline mt-20 h-px" />
      <footer className="mt-8 flex flex-col items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-muted md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed & built with care.
        </p>
        <a href="#home" className="transition-colors hover:text-[#111]">
          Back to top ↑
        </a>
      </footer>
    </section>
  )
}
