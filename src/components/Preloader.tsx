import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'
import { markIntroSeen } from '../intro'

const curtain = [0.76, 0, 0.24, 1] as const

/**
 * Opening intro: the RF monogram is drawn in gold while a counter runs to 100,
 * then the screen splits like a curtain to reveal the site.
 * `onReveal` fires as the curtain starts to open, so the hero can animate in underneath.
 */
export function Preloader({ onReveal }: { onReveal: () => void }) {
  const [count, setCount] = useState(0)
  const [phase, setPhase] = useState<'wait' | 'draw' | 'open' | 'done'>('wait')

  // Lock scrolling and start at the top while the intro is on screen.
  useEffect(() => {
    window.scrollTo(0, 0)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [])

  // Wait (briefly) for the display font so the monogram is drawn in the right typeface.
  useEffect(() => {
    let cancelled = false
    const go = () => !cancelled && setPhase((p) => (p === 'wait' ? 'draw' : p))
    const timeout = window.setTimeout(go, 700)
    document.fonts?.load('italic 500 96px "Cormorant Garamond"').then(go, go)
    return () => {
      cancelled = true
      window.clearTimeout(timeout)
    }
  }, [])

  useEffect(() => {
    if (phase !== 'draw') return
    const controls = animate(0, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
    })
    const t = window.setTimeout(() => {
      setPhase('open')
      onReveal()
      markIntroSeen()
    }, 1900)
    return () => {
      controls.stop()
      window.clearTimeout(t)
    }
  }, [phase, onReveal])

  useEffect(() => {
    if (phase !== 'open') return
    const t = window.setTimeout(() => {
      document.documentElement.style.overflow = ''
      setPhase('done')
    }, 1100)
    return () => window.clearTimeout(t)
  }, [phase])

  const opening = phase === 'open'

  return (
    <>
      {phase !== 'done' && (
        <div className="fixed inset-0 z-[100]" aria-hidden="true">
          {/* Curtain halves */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-ink"
            animate={{ y: opening ? '-100%' : 0 }}
            transition={{ duration: 1, ease: curtain }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
            animate={{ y: opening ? '100%' : 0 }}
            transition={{ duration: 1, ease: curtain }}
          />

          {/* Gold seam that flashes across as the curtain splits */}
          <motion.div
            className="absolute inset-x-0 top-1/2 h-px origin-center bg-gradient-to-r from-transparent via-gold-300 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={opening ? { scaleX: 1, opacity: [0, 1, 0] } : { scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.9, ease: curtain }}
          />

          {/* Centre: monogram */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center"
            animate={opening ? { opacity: 0, scale: 0.94, filter: 'blur(6px)' } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.45, ease: 'easeIn' }}
          >
            <svg viewBox="0 0 220 130" className="w-52 overflow-visible sm:w-72">
              <motion.text
                x="110"
                y="96"
                textAnchor="middle"
                className="font-display"
                style={{ fontStyle: 'italic', fontWeight: 500, fontSize: 104 }}
                stroke="#d4b57a"
                strokeWidth={0.9}
                strokeDasharray="420"
                initial={{ strokeDashoffset: 420, fill: 'rgba(212,181,122,0)' }}
                animate={
                  phase === 'wait'
                    ? { strokeDashoffset: 420, fill: 'rgba(212,181,122,0)' }
                    : { strokeDashoffset: 0, fill: 'rgba(212,181,122,1)' }
                }
                transition={{
                  strokeDashoffset: { duration: 1.3, ease: [0.65, 0, 0.35, 1] },
                  fill: { duration: 0.5, delay: 1.05, ease: 'easeOut' },
                }}
              >
                RF
              </motion.text>
            </svg>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={phase === 'wait' ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-3 text-[10px] uppercase tracking-[0.45em] text-ivory/50"
            >
              Rajif Fandi — Portfolio
            </motion.p>
          </motion.div>

          {/* Progress line + counter */}
          <motion.div
            className="absolute inset-x-6 bottom-8 flex items-end justify-between gap-6 sm:inset-x-10 sm:bottom-10"
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative mb-3 h-px flex-1 overflow-hidden bg-ivory/10">
              <div className="absolute inset-y-0 left-0 bg-gold-300" style={{ width: `${count}%` }} />
            </div>
            <span className="font-display text-5xl tabular-nums leading-none text-ivory/90 sm:text-6xl">
              {count}
              <span className="text-gold-300">%</span>
            </span>
          </motion.div>
        </div>
      )}
    </>
  )
}
