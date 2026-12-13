import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, X } from 'lucide-react'
import { projects, type Project } from '../data'
import { AppShowcase } from './AppShowcase'
import { Showcase } from './Showcase'
import { Reveal, SectionHeading, SpotlightCard, Tag } from './ui'


function Gallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const items = project.gallery ?? []
  const [i, setI] = useState(0)
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setI((n) => (n + 1) % items.length)
      if (e.key === 'ArrowLeft') setI((n) => (n - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [items.length, onClose])

  const item = items[i]
  const arrow =
    'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/30 bg-ink/70 text-ivory backdrop-blur transition-colors hover:bg-gold-300 hover:text-ink'

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} gallery`}
    >
      <div className="flex items-center gap-4 border-b border-gold-300/10 px-4 py-3 md:px-8">
        <p className="font-display text-xl text-ivory">{project.title}</p>
        <span className="text-xs tracking-[0.2em] text-muted">
          {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <span className="flex-1" />
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-gold-300/30 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-gold-200 transition-colors hover:bg-gold-300 hover:text-ink sm:flex"
          >
            View in Figma <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        <button
          onClick={onClose}
          aria-label="Close"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-300/30 text-ivory transition-colors hover:bg-gold-300 hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-6 md:px-20" onClick={onClose}>
        <button onClick={(e) => (e.stopPropagation(), go(-1))} aria-label="Previous" className={`${arrow} left-3 md:left-6`}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <AnimatePresence mode="wait">
          <motion.img
            key={item.src}
            src={item.src}
            alt={`${project.title} — ${item.caption}`}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-full max-w-full rounded-xl object-contain shadow-[0_40px_100px_-30px_rgba(0,0,0,0.3)]"
          />
        </AnimatePresence>
        <button onClick={(e) => (e.stopPropagation(), go(1))} aria-label="Next" className={`${arrow} right-3 md:right-6`}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <p className="px-4 text-center text-[11px] uppercase tracking-[0.25em] text-gold-300">{item.caption}</p>
      <div className="flex justify-start gap-2 overflow-x-auto px-4 py-4 md:justify-center">
        {items.map((g, n) => (
          <button
            key={g.src}
            onClick={() => setI(n)}
            aria-label={g.caption}
            className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border transition md:h-16 md:w-16 ${
              n === i ? 'border-gold-300 opacity-100' : 'border-transparent opacity-45 hover:opacity-80'
            }`}
          >
            <img src={g.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
          </button>
        ))}
      </div>
    </motion.div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const hasGallery = !!project.gallery?.length
  const Wrapper = hasGallery ? 'button' : project.link ? 'a' : 'div'
  const wrapperProps = hasGallery
    ? { type: 'button' as const, onClick: () => setOpen(true), 'aria-label': `Open ${project.title} gallery` }
    : project.link
      ? { href: project.link, target: '_blank', rel: 'noreferrer' }
      : {}
  return (
    <SpotlightCard className="h-full">
      {createPortal(
        <AnimatePresence>{open && <Gallery project={project} onClose={() => setOpen(false)} />}</AnimatePresence>,
        document.body,
      )}
      <Wrapper {...wrapperProps} className="flex h-full w-full flex-col text-left">
        <div className="relative h-52 overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className={`h-full w-full object-cover ${hasGallery ? 'object-center' : 'object-top'} grayscale-[40%] transition duration-[900ms] ease-out group-hover:scale-105 group-hover:grayscale-0`}
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-gold-400/20 to-transparent" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
          <span className="absolute left-4 top-4 font-display text-lg italic text-gold-200/90">
            {String(index + 1).padStart(2, '0')}
          </span>
          {hasGallery && (
            <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-200 backdrop-blur">
              <Images className="h-3.5 w-3.5" /> {project.gallery!.length} designs
            </span>
          )}
          {(hasGallery || project.link) && (
            <span className="absolute right-4 top-4 flex h-10 w-10 -rotate-45 items-center justify-center rounded-full bg-gold-300 text-ink opacity-0 transition-all duration-500 group-hover:rotate-0 group-hover:opacity-100">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold-300">{project.category}</p>
          <div className="mt-2 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-medium text-ivory transition-colors group-hover:text-gold-200">
              {project.title}
            </h3>
            {project.year && <span className="text-xs text-muted">{project.year}</span>}
          </div>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.skills.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>
      </Wrapper>
    </SpotlightCard>
  )
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeading
        index="III"
        eyebrow="Selected work"
        title={
          <>
            Things I&apos;ve <span className="text-gold italic">built</span>.
          </>
        }
      />

      <Showcase />

      <div className="hairline my-32 h-px md:my-40" />

      <AppShowcase />

      <Reveal className="mt-32 mb-10 flex items-end justify-between gap-6 md:mt-40">
        <h3 className="font-display text-3xl font-medium text-ivory md:text-4xl">
          More <span className="italic text-gold-200">projects</span>
        </h3>
        <span className="hairline hidden h-px flex-1 md:block" />
        <span className="text-[11px] uppercase tracking-[0.3em] text-muted">{projects.length} works</span>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.08} className="h-full">
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
