export interface Experience {
  title: string
  company: string
  year: string
  description: string
  skills: string[]
}

export interface Project {
  title: string
  image?: string
  year?: string
  category: string
  description: string
  link?: string
  skills: string[]
  /** When set, the card opens an in-page gallery instead of following `link`. */
  gallery?: { src: string; caption: string }[]
}

export interface ShowcasePage {
  label: string
  path: string
  image: string
}

export interface FeaturedProject {
  title: string
  url: string
  domain: string
  category: string
  year: string
  role: string
  description: string
  highlights: string[]
  skills: string[]
  cover: string
  mobile: string
  pages: ShowcasePage[]
}

export const featured: FeaturedProject = {
  title: 'Gili Amor Boutique Resort',
  url: 'https://www.giliamor.com/',
  domain: 'giliamor.com',
  category: 'Hospitality · Live Website',
  year: '2026',
  role: 'Web Design & Development',
  description:
    'A complete website for a boutique resort on Gili Trawangan — designed to feel calm, warm and premium, with direct booking, room showcases, curated experiences and a dedicated page for its beachfront bar.',
  highlights: ['Direct booking flow & promo code', 'Rooms, experiences & dining pages', 'Editorial gallery & FAQ', 'Fully responsive'],
  skills: ['Next.js', 'Tailwind CSS', 'UI/UX Design', 'Responsive Web'],
  cover: '/projects/giliamor/cover.jpg?v=2',
  mobile: '/projects/giliamor/mobile.jpg?v=2',
  pages: [
    { label: 'Home', path: '/', image: '/projects/giliamor/home.jpg?v=2' },
    { label: 'Rooms', path: '/rooms', image: '/projects/giliamor/rooms.jpg?v=2' },
    { label: 'Experiences', path: '/island-experience', image: '/projects/giliamor/experience.jpg?v=2' },
    { label: 'Manna Bar', path: '/manna-bar', image: '/projects/giliamor/manna-bar.jpg?v=2' },
    { label: 'Gallery', path: '/gallery', image: '/projects/giliamor/gallery.jpg?v=2' },
    { label: 'Travel', path: '/getting-here', image: '/projects/giliamor/getting-here.jpg?v=2' },
    { label: 'Booking', path: '/book', image: '/projects/giliamor/book.jpg?v=2' },
  ],
}

export interface AppScreen {
  label: string
  image: string
  caption: string
}

export interface FeaturedApp {
  title: string
  subtitle: string
  year: string
  role: string
  description: string
  highlights: string[]
  skills: string[]
  screens: AppScreen[]
}

export const featuredApp: FeaturedApp = {
  title: "Juno's Operational Manual",
  subtitle: 'Coffee shop operations app · Web',
  year: '2026',
  role: 'Product Design & Full-stack',
  description:
    'A private operations app built for a coffee shop team, now in daily use — replacing paper checklists with photo-verified shift tasks, complaint logging, manager approval and an automatic best-employee score.',
  highlights: [
    'Photo-proof checklists per shift & department',
    'Manager approval flow feeding performance scores',
    'Payroll slips, roles & access control',
    'Bilingual (ID / EN), used on desktop & mobile',
  ],
  skills: ['Next.js', 'Supabase', 'Tailwind CSS', 'PWA'],
  screens: [
    { label: 'Login', image: '/projects/junos/login.jpg', caption: 'Frosted-glass sign-in, one account per staff' },
    { label: 'Dashboard', image: '/projects/junos/dashboard.jpg', caption: 'Daily overview for managers' },
    { label: 'Operations', image: '/projects/junos/operations.jpg', caption: 'Shift checklists by department' },
    { label: 'Complaints', image: '/projects/junos/complaints.jpg', caption: 'Log errors & guest complaints' },
    { label: 'Approval', image: '/projects/junos/approval.jpg', caption: 'Review photo evidence before scoring' },
    { label: 'Help Center', image: '/projects/junos/help.jpg', caption: 'Built-in tutorials for every role' },
  ],
}

export const featuredCount = 2

export const profile = {
  name: 'Rajif Fandi',
  role: 'Web Developer & Graphic Designer',
  tagline: 'I design and build websites, web apps and brand visuals for real businesses — from the first sketch to a product people use every day.',
  email: 'rajiffandi842@gmail.com',
  location: 'Indonesia',
  campus: 'Politeknik Wilmar Bisnis Indonesia',
  socials: {
    github: 'https://github.com/',
    instagram: 'https://www.instagram.com/rj.fandi/',
  },
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export interface Tool {
  name: string
  logo: string
  /** Logo is black/single-colour and needs inverting on the dark background. */
  mono?: boolean
}

export const devTools: Tool[] = [
  { name: 'React', logo: '/logos/react.svg' },
  { name: 'Next.js', logo: '/logos/nextjs.svg', mono: true },
  { name: 'TypeScript', logo: '/logos/typescript.svg' },
  { name: 'JavaScript', logo: '/logos/javascript.svg' },
  { name: 'Tailwind CSS', logo: '/logos/tailwindcss.svg' },
  { name: 'Framer Motion', logo: '/logos/framer-motion.svg' },
  { name: 'Supabase', logo: '/logos/supabase.svg' },
  { name: 'Vercel', logo: '/logos/vercel.svg', mono: true },
  { name: 'GitHub', logo: '/logos/github.svg', mono: true },
  { name: 'VS Code', logo: '/logos/vscode.svg' },
]

export const designTools: Tool[] = [
  { name: 'Figma', logo: '/logos/figma.svg' },
  { name: 'Canva', logo: '/logos/canva.svg' },
  { name: 'Photoshop', logo: '/logos/photoshop.svg' },
  { name: 'Illustrator', logo: '/logos/illustrator.svg' },
  { name: 'Premiere Pro', logo: '/logos/premierepro.svg' },
  { name: 'After Effects', logo: '/logos/aftereffects.svg' },
]

export const experiences: Experience[] = [
  {
    title: 'Web Developer & POS System Developer',
    company: 'Gili Amor Boutique Resort',
    year: '2026',
    description:
      'Designed and built giliamor.com end-to-end — direct booking with online payments (Xendit) and an admin panel for bookings, room rates, promos and add-ons. Also developed a point-of-sale (POS) system for the resort’s daily transactions.',
    skills: ['Next.js', 'Supabase', 'Payment Gateway', 'POS System'],
  },
  {
    title: 'Web & Multimedia Specialist (Contract)',
    company: 'Huelogy / OC Production Sdn. Bhd.',
    year: '3-Month Contract',
    description: 'Designed Krispysang UI/UX & logo, created Linky card designs, and produced B2B marketing media.',
    skills: ['UI/UX Design', 'Brand Identity', 'Graphic Design', 'Digital Marketing'],
  },
  {
    title: 'Project Lead',
    company: 'P2MW Kemendikbudristek Grant',
    year: '2025',
    description: 'Secured national-level funding for creative business development. Managed end-to-end project planning, product development, and systematic reporting.',
    skills: ['Project Management', 'Leadership', 'Business Strategy'],
  },
  {
    title: 'Creative & Documentation Team',
    company: 'KKN Sanger Learning',
    year: 'Feb – Mar 2026',
    description: 'Produced 12 digital educational contents and developed tutorial modules utilizing Generative AI tools to boost community productivity.',
    skills: ['Generative AI', 'Video Editing', 'Content Creation'],
  },
  {
    title: 'E-sports & Multimedia Committee',
    company: 'WBI Open Day',
    year: '2025 – 2026',
    description: 'Managed event operations, multimedia broadcasting, and e-sports coordination for the campus exhibition across two consecutive years.',
    skills: ['Event Management', 'Multimedia', 'Teamwork'],
  },
]

export const projects: Project[] = [
  {
    title: 'Linky',
    category: 'Brand Campaign · Print & Social',
    image: '/projects/linky/cover.jpg',
    year: '2026',
    description: 'NFC smart business card campaign: Instagram slides, product mockups, roll-up banners and feather flags, all designed in Figma.',
    link: 'https://www.figma.com/design/E73agIzmBtINDlBKoPyT9d/Linky?node-id=0-1&t=z7140rGMGJ0Vwcpv-1',
    skills: ['Figma', 'Graphic Design', 'Visual Identity'],
    gallery: [
      { src: '/projects/linky/smart-card.jpg', caption: 'Instagram — The Smarter Business Card' },
      { src: '/projects/linky/tap-connect.jpg', caption: 'Instagram — Tap. Connect. Done.' },
      { src: '/projects/linky/one-tap.jpg', caption: 'Instagram — One Tap' },
      { src: '/projects/linky/no-friction.jpg', caption: 'Instagram — No friction. No delay.' },
      { src: '/projects/linky/card-holder.jpg', caption: 'Product mockup — felt card holder' },
      { src: '/projects/linky/connectd-card.jpg', caption: 'Card design — front & back' },
      { src: '/projects/linky/standing-meet.jpg', caption: 'Roll-up banner — Meet Linky' },
      { src: '/projects/linky/standing-app.jpg', caption: 'Roll-up banner — Get started' },
      { src: '/projects/linky/flag.jpg', caption: 'Feather flag' },
    ],
  },
  {
    title: 'Campus Performance Monitoring',
    category: 'System Design',
    image: '/portalakad.png',
    description: 'Modeled the architecture of the campus portal with complete DFD, ERD, and UML Class Diagrams as a final course project.',
    link: 'https://portalakad.my.id/',
    skills: ['System Design', 'UML', 'Database'],
  },
  {
    title: 'Multimedia Reel',
    category: 'Video Content',
    image: '/multmedcontent.png',
    description: 'Produced and edited a dynamic, engaging multimedia video reel tailored for social media.',
    link: 'https://www.instagram.com/reel/DMt4WnxzJRI/?igsh=bnY3OHVseGN3d2hi',
    skills: ['Video Editing', 'Multimedia'],
  },
]
