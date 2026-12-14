import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/* ------------------------------------------------------------------ */
/* The archive room of the Project Library: each featured project is a */
/* manila case file. Its front cover lies closed over the work and     */
/* swings down as you scroll to it, leaving the case sheet open.       */
/* ------------------------------------------------------------------ */

export const MANILA = '#dcc596'
const MANILA_EDGE = '#c9ae7b'
export const manilaGrain =
  'repeating-linear-gradient(0deg, rgba(120,90,40,0.05) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 5px)'
export const SHEET = '#fffdf6'

/** Red rubber stamp, as used on a confidential file. */
export function RedStamp({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex flex-col items-center rounded-[4px] border-[3px] border-double border-[#b3362c] px-4 py-1.5 font-mono font-bold uppercase leading-tight tracking-[0.2em] text-[#b3362c] mix-blend-multiply ${className}`}
      style={{ maskImage: 'radial-gradient(circle at 35% 40%, black 55%, rgba(0,0,0,0.75) 85%)' }}
    >
      {children}
    </span>
  )
}

export function ArchiveFolder({
  vol,
  title,
  meta,
  stamp,
  children,
}: {
  vol: string
  title: string
  meta: string
  stamp?: ReactNode
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.65', 'start 0.15'] })
  // the cover is hinged at its bottom edge and falls towards you
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 88])
  const coverOpacity = useTransform(scrollYProgress, [0.75, 1], [1, 0])
  const coverEvents = useTransform(scrollYProgress, (v) => (v > 0.7 ? 'none' : 'auto'))
  const sheetY = useTransform(scrollYProgress, [0.2, 1], [24, 0])
  const stampScale = useTransform(scrollYProgress, [0.85, 1], [2.2, 1])
  const stampOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 0.9])

  return (
    <div ref={ref} className="relative pt-9" style={{ perspective: 2200 }}>
      {/* folder tab */}
      <span
        className="absolute left-6 top-0 flex h-10 items-start rounded-t-[8px] px-5 pt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#3b2f1c] md:left-10"
        style={{ background: MANILA, backgroundImage: manilaGrain }}
      >
        Vol. {vol} — {title}
      </span>

      {/* back of the folder, with the case sheet inside */}
      <div
        className="relative rounded-[10px] p-2.5 shadow-[0_40px_70px_-45px_rgba(0,0,0,0.5)] sm:p-4"
        style={{ background: MANILA, backgroundImage: manilaGrain, boxShadow: `inset 0 0 0 1px ${MANILA_EDGE}` }}
      >
        <motion.div
          className="relative rounded-[4px] px-5 pb-10 pt-8 shadow-[0_2px_8px_rgba(0,0,0,0.12)] sm:px-8 md:px-12 md:pt-12 lg:pb-32"
          style={{ background: SHEET, y: sheetY }}
        >
          {/* header line of the case sheet */}
          <div className="mb-8 flex flex-wrap items-end justify-between gap-2 border-b border-[#b3362c]/50 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#111]/50 md:mb-12">
            <span>
              Case file · Vol. <span className="text-[#111]">{vol}</span>
            </span>
            <span>{meta}</span>
          </div>
          {stamp && (
            <motion.div
              className="pointer-events-none absolute -top-12 right-2 z-20 rotate-[-6deg] sm:-top-12 sm:right-4 md:-top-6 md:right-10"
              style={{ scale: stampScale, opacity: stampOpacity }}
            >
              <div className="origin-top-right scale-[0.68] sm:scale-100">{stamp}</div>
            </motion.div>
          )}
          {children}
        </motion.div>
      </div>

      {/* front cover: closed over the work until you scroll to it */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 top-9 origin-bottom rounded-[10px]"
        style={{
          rotateX,
          opacity: coverOpacity,
          pointerEvents: coverEvents,
          background: MANILA,
          backgroundImage: manilaGrain,
          boxShadow: `inset 0 0 0 1px ${MANILA_EDGE}, 0 -6px 18px -10px rgba(0,0,0,0.35)`,
        }}
      >
        {/* typed label, glued on */}
        <div className="absolute left-1/2 top-[min(22%,9rem)] w-[min(420px,80%)] -translate-x-1/2 -rotate-1 border border-black/10 bg-[#fffdf6] px-6 py-5 text-center shadow-[0_4px_10px_-6px_rgba(0,0,0,0.4)]">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#111]/50">Project Library · Archive</p>
          <p className="mt-3 font-display text-3xl font-medium leading-none text-[#111] md:text-5xl">{title}</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#111]/60">Vol. {vol}</p>
        </div>
        {stamp && <div className="absolute right-[10%] top-[calc(min(22%,9rem)+11rem)] rotate-[-10deg] opacity-90">{stamp}</div>}
        <p className="absolute inset-x-0 bottom-6 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-[#3b2f1c]/60">
          Scroll to open the file ↓
        </p>
      </motion.div>
    </div>
  )
}
