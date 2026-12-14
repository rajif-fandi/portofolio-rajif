import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, X } from 'lucide-react'
import { projects, type Project } from '../data'
import { AppShowcase } from './AppShowcase'
import { Showcase } from './Showcase'
import { ArchiveFolder, MANILA, RedStamp, SHEET, manilaGrain } from './Archive'
import { Reveal, SectionHeading } from './ui'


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

/**
 * A project filed as a small manila folder in the archive drawer: a typed tab, a photo clipped to the
 * case sheet, and the notes under it. The slot stays put while the folder lifts, so hovering its bottom
 * edge never makes it bounce.
 */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const hasGallery = !!project.gallery?.length
  const Wrapper = hasGallery ? 'button' : project.link ? 'a' : 'div'
  const wrapperProps = hasGallery
    ? { type: 'button' as const, onClick: () => setOpen(true), 'aria-label': `Open ${project.title} gallery` }
    : project.link
      ? { href: project.link, target: '_blank', rel: 'noreferrer' }
      : {}
  const no = String(index + 3).padStart(2, '0') // Vol. 01 and 02 are the featured files above
  return (
    <div className="group h-full">
      {createPortal(
        <AnimatePresence>{open && <Gallery project={project} onClose={() => setOpen(false)} />}</AnimatePresence>,
        document.body,
      )}
      <div className="relative h-full pt-7 transition-transform duration-300 ease-out group-hover:-translate-y-3">
        {/* folder tab */}
        <span
          className="absolute left-5 top-0 flex h-9 items-start rounded-t-[6px] px-4 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#3b2f1c]"
          style={{ background: MANILA, backgroundImage: manilaGrain }}
        >
          Vol. {no} — {project.title.split(' ')[0]}
        </span>
        <Wrapper
          {...wrapperProps}
          className="flex h-full w-full flex-col rounded-[8px] p-2.5 text-left shadow-[0_20px_40px_-28px_rgba(0,0,0,0.5)] transition-shadow duration-300 group-hover:shadow-[0_30px_50px_-28px_rgba(0,0,0,0.55)]"
          style={{ background: MANILA, backgroundImage: manilaGrain }}
        >
          <div className="flex h-full flex-col rounded-[3px] p-4" style={{ background: SHEET }}>
            {/* photo clipped to the sheet */}
            <div className="relative -rotate-[1.2deg] bg-white p-1.5 pb-6 shadow-[0_6px_14px_-8px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:rotate-0">
              <div className="relative h-44 overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className={`h-full w-full object-cover ${hasGallery ? 'object-center' : 'object-top'} transition duration-[900ms] ease-out group-hover:scale-105`}
                  />
                ) : (
                  <div className="h-full w-full bg-[#ece5d6]" />
                )}
                {hasGallery && (
                  <span className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.15em] text-[#111] backdrop-blur">
                    <Images className="h-3 w-3" /> {project.gallery!.length} designs
                  </span>
                )}
              </div>
              <span className="absolute bottom-1.5 left-2 font-mono text-[9px] uppercase tracking-[0.15em] text-[#111]/45">
                Plate {no}
              </span>
              {/* paper clip */}
              <span className="absolute -top-3 right-8 h-8 w-3 rounded-full border-2 border-[#8a8a8a] bg-transparent" />
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-b border-[#b3362c]/40 pb-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#111]/50">
              <span className="truncate">{project.category}</span>
              {project.year && <span>{project.year}</span>}
            </div>
            <div className="mt-3 flex items-start justify-between gap-3">
              <h3 className="font-display text-2xl font-medium leading-tight text-[#111]">{project.title}</h3>
              {(hasGallery || project.link) && (
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#111]/20 text-[#111] transition-colors duration-300 group-hover:border-[#111] group-hover:bg-[#111] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              )}
            </div>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[#111]/65">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.skills.map((sk) => (
                <span key={sk} className="rounded-full border border-[#111]/15 px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] text-[#111]/65">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </Wrapper>
      </div>
    </div>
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

      <ArchiveFolder vol="01" title="Gili Amor" meta="Hospitality · Live website · 2026">
        <Showcase />
      </ArchiveFolder>

      <div className="h-24 md:h-32" />

      <ArchiveFolder
        vol="02"
        title="Juno's"
        meta="Operations app · 2026"
        stamp={
          <RedStamp className="text-[13px] md:text-[15px]">
            Confidential
            <span className="text-[8px] tracking-[0.25em] md:text-[9px]">Private client app</span>
          </RedStamp>
        }
      >
        <AppShowcase />
      </ArchiveFolder>

      <Reveal className="mt-32 mb-10 flex items-end justify-between gap-6 md:mt-40">
        <h3 className="font-display text-3xl font-medium text-ivory md:text-4xl">
          More <span className="italic text-gold-200">projects</span>
        </h3>
        <span className="hairline hidden h-px flex-1 md:block" />
        <span className="text-[11px] uppercase tracking-[0.3em] text-muted">{projects.length} works</span>
      </Reveal>

      {/* the archive drawer the smaller files stand in */}
      <div className="rounded-[12px] border border-black/10 bg-[#e9e2d2] p-3 shadow-[0_24px_40px_-30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.6)] sm:p-4">
        <div className="grid grid-cols-1 gap-5 rounded-[8px] bg-[#ddd4c1] p-4 pt-6 shadow-[inset_0_10px_18px_-8px_rgba(0,0,0,0.3)] md:grid-cols-3 md:p-6 md:pt-8">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08} className="h-full">
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
        <div className="flex justify-center pt-3">
          <span className="rounded-[3px] border-2 border-[#3a3a3a]/70 bg-[#fffdf6] px-4 py-1 text-center shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)]">
            <span className="block font-mono text-[9px] uppercase tracking-[0.25em] text-[#111]/45">Drawer 03 · Archive</span>
            <span className="block font-display text-lg italic leading-tight text-[#111]">More case files</span>
          </span>
        </div>
      </div>
    </section>
  )
}
