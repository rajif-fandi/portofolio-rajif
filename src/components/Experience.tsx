import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experiences } from '../data'
import { Reveal, SectionHeading, Tag } from './ui'

export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeading index="II" eyebrow="Experience" title={<>Where I&apos;ve <span className="text-gold italic">contributed</span>.</>} />

      <div ref={ref} className="relative">
        {/* track + animated fill */}
        <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gold-300/10 md:left-1/2" />
        <motion.div
          style={{ scaleY }}
          className="absolute left-[11px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-gold-200 via-gold-400 to-gold-500 md:left-1/2"
        />

        <div className="space-y-12 md:space-y-20">
          {experiences.map((exp, i) => {
            const left = i % 2 === 0
            return (
              <div key={exp.title} className="relative grid grid-cols-1 md:grid-cols-2 md:gap-16">
                {/* node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="absolute left-0 top-1 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-gold-300/50 bg-ink md:left-1/2 md:-translate-x-1/2"
                >
                  <span className="h-2 w-2 rounded-full bg-gold-300 shadow-[0_0_12px_2px] shadow-gold-300/60" />
                </motion.div>

                <Reveal
                  y={0}
                  className={`pl-10 md:pl-0 ${left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}`}
                >
                  <motion.div
                    initial={{ x: left ? -40 : 40 }}
                    whileInView={{ x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="group rounded-2xl border border-gold-300/10 bg-surface/60 p-6 transition-colors duration-300 hover:border-gold-300/30 hover:bg-surface md:p-8"
                  >
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold-300">{exp.year}</p>
                    <h3 className="mt-3 font-display text-2xl font-medium text-ivory md:text-3xl">{exp.title}</h3>
                    <p
                      className={`mt-1 flex items-center gap-2 text-sm text-muted ${left ? 'md:justify-end' : ''}`}
                    >
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.company}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{exp.description}</p>
                    <div className={`mt-5 flex flex-wrap gap-2 ${left ? 'md:justify-end' : ''}`}>
                      {exp.skills.map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </div>
                  </motion.div>
                </Reveal>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
