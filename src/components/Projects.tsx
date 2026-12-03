import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '../data'
import { AppShowcase } from './AppShowcase'
import { Showcase } from './Showcase'
import { Reveal, SectionHeading, SpotlightCard, Tag } from './ui'


function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Wrapper = project.link ? 'a' : 'div'
  return (
    <SpotlightCard className="h-full">
      <Wrapper
        {...(project.link ? { href: project.link, target: '_blank', rel: 'noreferrer' } : {})}
        className="flex h-full flex-col"
      >
        <div className="relative h-52 overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover object-top grayscale-[40%] transition duration-[900ms] ease-out group-hover:scale-105 group-hover:grayscale-0"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-gold-400/20 to-transparent" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
          <span className="absolute left-4 top-4 font-display text-lg italic text-gold-200/90">
            {String(index + 1).padStart(2, '0')}
          </span>
          {project.link && (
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
