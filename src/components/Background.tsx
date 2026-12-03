import { useEffect } from 'react'
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring } from 'framer-motion'

/** Fixed page background: warm gold glows, faint grid, film grain and a cursor light. */
export function Background() {
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const sx = useSpring(x, { stiffness: 120, damping: 20 })
  const sy = useSpring(y, { stiffness: 120, damping: 20 })
  const spotlight = useMotionTemplate`radial-gradient(650px circle at ${sx}px ${sy}px, rgb(212 181 122 / 0.06), transparent 80%)`

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="animate-glow absolute -right-[15%] -top-[25%] h-[70vh] w-[60vw] rounded-full bg-gold-400/[0.09] blur-[140px]" />
      <div
        className="animate-glow absolute -bottom-[30%] -left-[15%] h-[60vh] w-[55vw] rounded-full bg-[#7a5a2a]/[0.12] blur-[140px]"
        style={{ animationDelay: '-7s' }}
      />
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_65%)]" />
      <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      <div className="grain absolute inset-0" />
    </div>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-50 h-px origin-left bg-gradient-to-r from-gold-500 via-gold-200 to-gold-500"
      style={{ scaleX }}
    />
  )
}
