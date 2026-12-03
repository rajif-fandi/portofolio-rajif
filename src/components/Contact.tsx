import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { profile } from '../data'
import { GithubIcon, InstagramIcon, Magnetic, Reveal } from './ui'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-gold-300/15 bg-gradient-to-b from-gold-400/[0.07] to-transparent px-6 py-20 text-center md:px-16 md:py-28">
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
          <div className="relative">
            <p className="text-[11px] uppercase tracking-[0.35em] text-gold-300"><span className="font-display text-base italic normal-case tracking-normal text-muted">IV</span> &nbsp;— Contact</p>
            <h2 className="mx-auto mt-6 max-w-3xl font-display text-5xl font-medium leading-[1.02] text-ivory md:text-7xl">
              Let&apos;s build something <span className="text-gold italic">remarkable</span> together.
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-muted">
              Have a project, an internship opportunity, or just want to say hi? My inbox is always open.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.4}>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-gold-300 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-gold-200"
                >
                  <Mail className="h-4 w-4" />
                  Say hello
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <button
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-full border border-gold-300/20 px-5 py-3.5 text-sm text-ivory/70 transition-colors hover:border-gold-300/50 hover:text-ivory"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'ok' : 'copy'}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                  >
                    {copied ? <Check className="h-4 w-4 text-gold-300" /> : <Copy className="h-4 w-4" />}
                  </motion.span>
                </AnimatePresence>
                {copied ? 'Copied!' : profile.email}
              </button>
            </div>

            <div className="mt-12 flex justify-center gap-3">
              {[
                { href: profile.socials.github, label: 'GitHub', icon: <GithubIcon /> },
                { href: profile.socials.instagram, label: 'Instagram', icon: <InstagramIcon /> },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -4, rotate: 6 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-300/15 text-muted transition-colors hover:border-gold-300/50 hover:text-gold-200"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="hairline mt-16 h-px" />
      <footer className="mt-8 flex flex-col items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-muted md:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Designed & built with care.</p>
        <a href="#home" className="transition-colors hover:text-gold-300">
          Back to top ↑
        </a>
      </footer>
    </section>
  )
}
