import { useState } from 'react'

const skillCategories = [
  {
    label: 'Frontend',
    skills: [
      { name: 'HTML & CSS', level: 95 },
      { name: 'JavaScript', level: 88 },
      { name: 'React.js', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Vite', level: 80 },
    ],
  },
  {
    label: 'Design',
    skills: [
      { name: 'Figma', level: 75 },
      { name: 'UI / UX Principles', level: 78 },
      { name: 'Responsive Design', level: 92 },
      { name: 'CSS Animation', level: 82 },
      { name: 'Glassmorphism', level: 90 },
    ],
  },
  {
    label: 'Tools',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'VS Code', level: 92 },
      { name: 'npm / yarn', level: 80 },
      { name: 'REST API', level: 75 },
      { name: 'Chrome DevTools', level: 88 },
    ],
  },
]

const techStack = ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3', 'Figma', 'Git', 'Node.js', 'REST API']

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="divider-ornament mb-4">
          <span className="section-label">Arcana</span>
        </div>
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-rose-quartz/40 to-transparent mx-auto mb-6" />

        <h2 className="section-title text-4xl md:text-5xl text-silver-veil text-center mb-16">
          The Arts I <span className="text-gradient">command</span>
        </h2>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-3 justify-center mb-16">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="glass-violet rounded-sm px-4 py-1.5 font-raleway text-lavender-mist/70 text-xs tracking-widest uppercase border border-dusk-violet/15 hover:border-dusk-violet/35 transition-all"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Tab selector */}
        <div className="flex gap-1 mb-8 glass rounded-sm p-1 w-fit mx-auto">
          {skillCategories.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActiveTab(i)}
              className={`px-7 py-2.5 rounded-sm font-cinzel text-xs tracking-[0.18em] uppercase transition-all duration-400 ${
                activeTab === i
                  ? 'bg-gradient-to-r from-dusk-violet/60 to-rose-quartz/30 text-silver-veil shadow-lg'
                  : 'text-silver-veil/35 hover:text-lavender-mist/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skill bars */}
        <div className="glass rounded-2xl p-10 max-w-2xl mx-auto space-y-7">
          {skillCategories[activeTab].skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between items-center mb-3">
                <span className="font-cinzel text-silver-veil/80 text-sm tracking-wider">{skill.name}</span>
                <span className="font-raleway text-lavender-mist/60 text-xs">{skill.level}%</span>
              </div>
              <div className="h-px bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full relative overflow-hidden"
                  style={{
                    width: `${skill.level}%`,
                    background: 'linear-gradient(90deg, rgba(139,92,246,0.7), rgba(232,121,160,0.6))',
                  }}
                >
                  <div className="absolute inset-0 bg-white/10 animate-pulse-slow" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}