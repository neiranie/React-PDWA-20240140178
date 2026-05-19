import { useState } from 'react'

const categories = ['All', 'Web App', 'Landing Page', 'Dashboard']

const projects = [
  {
    title: 'Celestial Bazaar',
    category: 'Web App',
    desc: 'An ethereal e-commerce realm featuring enchanted product displays, a conjured cart system, and a seamless checkout incantation.',
    tags: ['React', 'Tailwind', 'Context API'],
    color: 'from-violet-900/80 to-purple-950/80',
    accent: 'rgba(139,92,246,0.4)',
    link: '#',
  },
  {
    title: 'Nightward Landing',
    category: 'Landing Page',
    desc: 'A high-converting scroll through darkness — a SaaS gateway adorned with fluid animations, spectral pricing tiers, and testimonial glyphs.',
    tags: ['React', 'Vite', 'Framer Motion'],
    color: 'from-rose-950/80 to-pink-900/60',
    accent: 'rgba(232,121,160,0.4)',
    link: '#',
  },
  {
    title: 'Abyss Dashboard',
    category: 'Dashboard',
    desc: 'A command center cloaked in glass and shadow — charts, data altars, and dark-mode resonance woven into one cohesive interface.',
    tags: ['React', 'Recharts', 'Tailwind'],
    color: 'from-indigo-950/80 to-violet-900/60',
    accent: 'rgba(99,102,241,0.4)',
    link: '#',
  },
  {
    title: 'Veiled Portfolio',
    category: 'Web App',
    desc: 'A personal sanctuary of work — glassmorphic panels, animated sigils, and responsive chambers for every screen.',
    tags: ['React', 'Vite', 'Tailwind'],
    color: 'from-purple-950/80 to-fuchsia-950/60',
    accent: 'rgba(168,85,247,0.4)',
    link: '#',
  },
  {
    title: 'The Ember Table',
    category: 'Landing Page',
    desc: 'A restaurant page of quiet luxury — menu scrolls, reservation altars, and gallery crypts rendered in warm shadow.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    color: 'from-rose-950/80 to-purple-950/80',
    accent: 'rgba(232,121,160,0.3)',
    link: '#',
  },
  {
    title: 'Pact Tracker',
    category: 'Dashboard',
    desc: 'A Kanban sanctum for task governance — drag-and-drop fate assignment, status seals, and collaborative covenant tracking.',
    tags: ['React', 'DnD Kit', 'Zustand'],
    color: 'from-violet-950/80 to-indigo-950/80',
    accent: 'rgba(139,92,246,0.35)',
    link: '#',
  },
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = projects.filter(
    (p) => activeFilter === 'All' || p.category === activeFilter
  )

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="divider-ornament mb-4">
          <span className="section-label">Verses</span>
        </div>
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-rose-quartz/40 to-transparent mx-auto mb-8" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="section-title text-4xl md:text-5xl text-silver-veil">
            Crafted <span className="text-gradient">Realms</span>
          </h2>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-1.5 rounded-sm font-cinzel text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-dusk-violet/60 to-rose-quartz/30 text-silver-veil border border-dusk-violet/30'
                    : 'glass text-silver-veil/35 hover:text-lavender-mist/60 border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="glass glass-hover rounded-2xl overflow-hidden flex flex-col group"
            >
              {/* Banner */}
              <div className={`h-32 bg-gradient-to-br ${project.color} relative flex items-center justify-center`}
                style={{ boxShadow: `inset 0 0 60px ${project.accent}` }}
              >
                <div
                  className="w-16 h-16 rounded-full border border-white/10"
                  style={{ background: `radial-gradient(circle, ${project.accent}, transparent)` }}
                />
                <div className="absolute inset-0 bg-black/20" />
                <span className="absolute top-3 right-3 glass rounded-sm px-3 py-1 font-cinzel text-silver-veil/70 text-xs tracking-wider">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-cinzel font-semibold text-pale-rose text-base mb-3">{project.title}</h3>
                <p className="font-cormorant text-silver-veil/45 text-base leading-relaxed mb-5 flex-1">{project.desc}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-raleway text-lavender-mist/60 glass-violet rounded-sm px-2 py-1 tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="flex items-center gap-2 text-lavender-mist/60 hover:text-pale-rose font-cinzel text-xs tracking-[0.2em] uppercase transition-colors group"
                >
                  Enter Realm
                  <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}