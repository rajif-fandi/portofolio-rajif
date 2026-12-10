import { useEffect, useRef } from 'react'

interface Mote {
  x: number
  y: number
  vx: number
  vy: number
  /** base drift the mote eases back to after being pushed */
  bx: number
  by: number
  r: number
  a: number
  phase: number
  speed: number
  hue: number
}

const GOLDS = [
  [243, 230, 200],
  [230, 207, 156],
  [212, 181, 122],
  [194, 157, 92],
]

/**
 * Slow-floating gold dust on a canvas. Motes twinkle, drift upward and are gently
 * pushed away from the pointer. Pauses off-screen; static with reduced motion.
 */
export function GoldDust({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let motes: Mote[] = []
    let raf = 0
    let visible = true
    const pointer = { x: -9999, y: -9999 }

    const make = (anywhere: boolean): Mote => {
      const big = Math.random() < 0.08
      const bx = (Math.random() - 0.5) * 0.12
      const by = -(0.05 + Math.random() * 0.18)
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 10,
        vx: bx,
        vy: by,
        bx,
        by,
        r: big ? 2.2 + Math.random() * 2.6 : 0.7 + Math.random() * 1.4,
        a: big ? 0.28 + Math.random() * 0.22 : 0.55 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.4,
        hue: Math.floor(Math.random() * GOLDS.length),
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const target = Math.min(220, Math.round((w * h) / (w < 640 ? 7000 : 6000)))
      motes = Array.from({ length: target }, () => make(true))
      if (reduce) draw(0)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      for (const m of motes) {
        const twinkle = 0.55 + 0.45 * Math.sin(m.phase + (t / 1000) * m.speed)
        const [r, g, b] = GOLDS[m.hue]
        const alpha = m.a * twinkle
        if (m.r > 2) {
          // soft bokeh
          const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3)
          grad.addColorStop(0, `rgba(${r},${g},${b},${alpha})`)
          grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(m.x, m.y, m.r * 3, 0, Math.PI * 2)
          ctx.fill()
        } else {
          // faint halo, then a bright core
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha * 0.18})`
          ctx.beginPath()
          ctx.arc(m.x, m.y, m.r * 3.2, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`
          ctx.beginPath()
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalCompositeOperation = 'source-over'
    }

    const step = (t: number) => {
      const R = 130
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i]
        const dx = m.x - pointer.x
        const dy = m.y - pointer.y
        const d2 = dx * dx + dy * dy
        if (d2 < R * R && d2 > 0.01) {
          const d = Math.sqrt(d2)
          const f = ((R - d) / R) * 0.6
          m.vx += (dx / d) * f
          m.vy += (dy / d) * f
        }
        // ease back toward the calm drift
        m.vx += (m.bx - m.vx) * 0.04
        m.vy += (m.by - m.vy) * 0.04
        m.x += m.vx
        m.y += m.vy
        if (m.y < -12 || m.x < -20 || m.x > w + 20 || m.y > h + 20) motes[i] = make(false)
      }
      draw(t)
      raf = requestAnimationFrame(step)
    }

    const start = () => {
      if (!raf && visible && !reduce && !document.hidden) raf = requestAnimationFrame(step)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }
    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    resize()
    start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
