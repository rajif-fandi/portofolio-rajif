import { useState, useEffect } from 'react'

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about')
  const [scrollProgress, setScrollProgress] = useState(0)

  // Scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = docHeight > 0 ? scrollTop / docHeight : 0
      setScrollProgress(scrolled)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for scroll spy
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
      observer.disconnect()
    }
  }, [])

  const scrollToSection = (id: string) => {
    setActiveSection(id)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
  ]

  const experiences = [
    {
      title: 'Project Lead - P2MW Kemendikbudristek Grant',
      year: '2025',
      description: 'Secured national-level funding for creative business development. Managed end-to-end project planning, product development, and systematic reporting.',
      skills: ['Project Management', 'Leadership', 'Business Strategy'],
    },
    {
      title: 'Creative & Documentation Team - KKN Sanger Learning',
      year: 'Feb - Mar 2026',
      description: 'Produced 12 digital educational contents and developed tutorial modules utilizing Generative AI tools to boost community productivity.',
      skills: ['Generative AI', 'Video Editing', 'Content Creation'],
    },
    {
      title: 'E-sports & Multimedia Committee - WBI Open Day',
      year: '2025 - 2026',
      description: 'Managed event operations, multimedia broadcasting, and e-sports coordination for the campus exhibition across two consecutive years.',
      skills: ['Event Management', 'Multimedia', 'Teamwork'],
    },
  ]

  const projects = [
    {
      title: 'Cryptohub Web Application',
      image: '/cryptohub.png',
      year: '2025',
      description: 'Academic Project: Developed a modern web interface for cryptocurrency tracking and management. Built responsive UI components and integrated data structures.',
      link: 'https://cryptohub-tawny-eight.vercel.app/',
      skills: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    },
    {
      title: 'Campus Performance Monitoring System',
      image: '/portalakad.png',
      description: 'Academic Project: Modeled and designed the architecture of the existing campus portal as a final course project. Successfully structured complete Data Flow Diagrams (DFD), Entity Relationship Diagrams (ERD), and UML Class Diagrams.',
      link: 'https://portalakad.my.id/',
      skills: ['System Design', 'UML', 'Database Architecture'],
    },
    {
      title: 'Multimedia Content - Instagram Reel',
      image: '/multmedcontent.png',
      description: 'Produced and edited a dynamic, engaging multimedia video reel tailored for social media.',
      link: 'https://www.instagram.com/reel/DMt4WnxzJRI/?igsh=bnY3OHVseGN3d2hi',
      skills: ['Video Editing', 'Multimedia', 'Social Media Content'],
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-teal-300/30">
      {/* Desktop Layout */}
      <div className="hidden lg:grid lg:grid-cols-[40%_60%] min-h-screen">
        {/* Sticky Left Sidebar */}
        <div className="sticky top-0 h-screen flex flex-col justify-between border-r border-slate-800 bg-slate-950/50 backdrop-blur-sm px-12 py-20 overflow-y-auto">
          {/* Header */}
          <div>
            {/* Progress indicator */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-slate-800">
              <div
                className="h-full bg-teal-400 transition-all duration-300"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>

            {/* Profile Picture */}
            <div className="mb-8 animate-fadeIn">
              <img
                src="/profil.jpeg"
                alt="Rajif Fandi"
                className="w-32 h-32 rounded-full border-2 border-teal-400/50 ring-2 ring-teal-400/20 object-cover"
              />
            </div>

            <h1 className="text-5xl font-bold tracking-tight mb-2 animate-fadeIn text-slate-200">
              Rajif Fandi
            </h1>
            <p className="text-lg text-slate-300 mb-1 animate-slideInLeft animation-delay-100">
              Software Engineering Student
            </p>
            <p className="text-lg text-slate-300 mb-8 animate-slideInLeft animation-delay-200">
              & UI/UX Enthusiast
            </p>
            <p className="text-sm text-slate-400 leading-relaxed animate-slideInLeft animation-delay-300">
              Bridging technical functionality with visual aesthetics through code, design, and multimedia.
            </p>

            {/* Navigation */}
            <nav className="mt-16 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block text-sm uppercase tracking-widest transition-all duration-300 pb-2 border-b-2 w-full text-left ${
                    activeSection === item.id
                      ? 'border-teal-400 text-slate-200'
                      : 'border-transparent text-slate-600 hover:text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Footer Socials */}
          <div className="flex gap-4">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-teal-400 transition-colors"
              aria-label="GitHub"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
            <a
              href="mailto:rajiffandi842@gmail.com"
              className="text-slate-400 hover:text-teal-400 transition-colors"
              aria-label="Email"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </a>
            <a
              href="https://www.instagram.com/rj.fandi/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-teal-400 transition-colors"
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        {/* Scrollable Right Content */}
        <div className="overflow-y-auto">
          <div className="px-12 py-20 space-y-32 max-w-3xl">
            {/* About Section */}
            <section id="about" className="space-y-6 animate-fadeIn">
              <h2 className="text-3xl font-bold tracking-tight text-slate-200">About</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  I&apos;m a Software Engineering Technology student at Politeknik Wilmar Bisnis Indonesia with a strong passion for web and mobile development, UI/UX design, and multimedia production. My journey has been driven by the desire to create solutions that are not only technically robust but also highly user-centric.
                </p>
                <p>
                  I believe that great software comes from understanding both the technical foundations and the human experience. Whether it&apos;s crafting intuitive interfaces or optimizing backend systems, I&apos;m committed to delivering excellence in every aspect of development.
                </p>
              </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="space-y-8 animate-fadeIn">
              <h2 className="text-3xl font-bold tracking-tight text-slate-200">Experience</h2>
              <div className="space-y-12">
                {experiences.map((exp, idx) => (
                  <div
                    key={idx}
                    className="group border-l-2 border-slate-700/50 pl-6 hover:border-teal-400 transition-colors duration-300 relative"
                  >
                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-teal-400 rounded-full group-hover:scale-125 transition-transform duration-300" />
                    <div className="flex items-baseline gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-slate-200">{exp.title}</h3>
                      <span className="text-sm text-slate-500 ml-auto">{exp.year}</span>
                    </div>
                    <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-3 py-1 bg-teal-400/10 rounded-full text-teal-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="space-y-8 animate-fadeIn">
              <h2 className="text-3xl font-bold tracking-tight text-slate-200">Projects</h2>
              <div className="space-y-8">
                {projects.map((project, idx) => (
                  <div
                    key={idx}
                    className={`group border border-slate-700/50 rounded-lg p-6 transition-all duration-300 ${
                      project.link
                        ? 'cursor-pointer hover:bg-slate-800/30 hover:border-teal-400/50'
                        : 'hover:bg-slate-800/30 hover:border-teal-400/50'
                    }`}
                    {...(project.link && {
                      onClick: () => window.open(project.link, '_blank'),
                    })}
                  >
                    <div className="mb-4 h-40 bg-slate-800/50 rounded-md flex items-center justify-center overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-teal-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {project.image ? (
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-slate-500 text-sm">Project Showcase</span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold text-slate-200 group-hover:text-teal-400 transition-colors">{project.title}</h3>
                        {project.link && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                        )}
                      </div>
                      {project.year && (
                        <span className="text-sm text-slate-500 ml-auto">{project.year}</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-3 py-1 bg-teal-400/10 rounded-full text-teal-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Footer */}
            <div className="border-t border-slate-800 pt-12 pb-20 text-center text-sm text-slate-500">
              <p>Designed & built by Rajif Fandi</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden bg-slate-950">
        <div className="border-b border-slate-800 bg-slate-950/95 sticky top-0 z-10 backdrop-blur-sm">
          <div className="max-w-2xl mx-auto px-6 py-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2 text-slate-200">Rajif Fandi</h1>
            <p className="text-base text-slate-300 mb-1">Software Engineering Student</p>
            <p className="text-base text-slate-300 mb-4">& UI/UX Enthusiast</p>
            
            {/* Mobile Navigation */}
            <nav className="flex gap-6 overflow-x-auto pb-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-xs uppercase tracking-widest whitespace-nowrap pb-2 border-b-2 transition-all duration-300 ${
                    activeSection === item.id
                      ? 'border-teal-400 text-slate-200'
                      : 'border-transparent text-slate-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile Content */}
        <div className="max-w-2xl mx-auto px-6 py-8 space-y-20">
          {/* About */}
          <section id="about" className="space-y-4 pt-4">
            <h2 className="text-2xl font-bold text-slate-200">About</h2>
            <div className="space-y-3 text-sm text-slate-400 leading-relaxed">
              <p>
                I&apos;m a Software Engineering Technology student at Politeknik Wilmar Bisnis Indonesia with a strong passion for web and mobile development, UI/UX design, and multimedia production.
              </p>
              <p>
                I believe in creating solutions that are not only technically robust but also highly user-centric.
              </p>
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-200">Experience</h2>
            <div className="space-y-8">
              {experiences.map((exp, idx) => (
                <div key={idx} className="border-l-2 border-slate-700/50 pl-4 space-y-2">
                  <div>
                    <h3 className="font-semibold text-slate-200">{exp.title}</h3>
                    <p className="text-xs text-slate-500">{exp.year}</p>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2 py-1 bg-teal-400/10 rounded text-teal-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-200">Projects</h2>
            <div className="space-y-6">
              {projects.map((project, idx) => (
                <div
                  key={idx}
                  className={`border border-slate-700/50 rounded-lg p-4 space-y-3 bg-slate-800/20 ${
                    project.link ? 'cursor-pointer active:bg-slate-800/40' : ''
                  }`}
                  {...(project.link && {
                    onClick: () => window.open(project.link, '_blank'),
                  })}
                >
                  <div className="h-32 bg-slate-800/50 rounded-md flex items-center justify-center overflow-hidden relative">
                    {project.image ? (
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-slate-500 text-xs">Project Showcase</span>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-slate-200">{project.title}</h3>
                      {project.link && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                      )}
                    </div>
                    {project.year && <p className="text-xs text-slate-500">{project.year}</p>}
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2 py-1 bg-teal-400/10 rounded text-teal-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Mobile Socials */}
          <div className="flex gap-4 justify-center pt-8 border-t border-slate-800">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-teal-400 transition-colors"
              aria-label="GitHub"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
            <a
              href="mailto:rajiffandi842@gmail.com"
              className="text-slate-400 hover:text-teal-400 transition-colors"
              aria-label="Email"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </a>
            <a
              href="https://www.instagram.com/rj.fandi/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-teal-400 transition-colors"
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-slate-500 pb-12">
            <p>Designed & built by Rajif Fandi</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
          opacity: 0;
        }
        .animation-delay-100 { animation-delay: 100ms; }
        .animation-delay-200 { animation-delay: 200ms; }
        .animation-delay-300 { animation-delay: 300ms; }
      `}</style>
    </div>
  )
}