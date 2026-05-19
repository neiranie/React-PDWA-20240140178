const timeline = [
  {
    year: 'Act I',
    title: 'The First String',
    desc: 'Discovered the foundational runes — HTML, CSS, and JavaScript — the primordial threads from which all interfaces are woven.',
  },
  {
    year: 'Act II',
    title: 'Pact with React',
    desc: 'Forged a covenant with React, breathing life into dynamic marionettes and mastering the sacred art of components.',
  },
  {
    year: 'Act III',
    title: 'First Commission',
    desc: 'Received the first scroll of patronage — an enchanted company stage built for a distant guild, sealed with the mark of mastery.',
  },
  {
    year: 'Act IV',
    title: 'The Design Rite',
    desc: 'Entered the sanctum of Figma and design doctrine, binding aesthetics to function in an unbreakable covenant of form.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="divider-ornament mb-4">
          <span className="section-label">Chronicle</span>
        </div>
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#e879a0]/35 to-transparent mx-auto mb-16" />

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div>
            <h2 className="section-title text-4xl md:text-5xl text-[#ede6f7] mb-8">
              A harbinger devoted to{' '}
              <span className="text-gradient">the art of strings</span>
            </h2>
            <div className="space-y-5 font-cormorant text-[#c4b8d8] text-lg leading-relaxed">
              <p>
                Like threads woven into a marionette, I bind logic and beauty into
                interfaces that move with grace. My craft dwells within the pale theatre —
                where each line of code is a string pulled with purpose, and every
                animation a whisper of intention.
              </p>
              <p>
                A screen is my theater, and those who visit are my audience.
                I do not merely build pages — I orchestrate performances,
                conducting responsive design and immersive motion into a single,
                seamless act that endures long after the curtain falls.
              </p>
            </div>

            {/* Info grid — lore entries */}
            <div className="grid grid-cols-2 gap-3 mt-10">
              {[
                { label: 'Alias', value: 'The Damselette', blur: false },
                { label: 'Cipher', value: 'VII — Tsaritsa', blur: true },
                { label: 'Order', value: 'Fatui Harbingers', blur: false },
                { label: 'Dominion', value: 'The Pale Theatre', blur: false },
              ].map((item) => (
                <div key={item.label} className="glass-violet rounded-xl p-4">
                  <div className="font-raleway text-[#9d8fba] text-xs tracking-widest uppercase mb-1">{item.label}</div>
                  <div className={`font-cinzel text-[#ddd0f0] text-sm ${item.blur ? 'blur-[3px] select-none hover:blur-0 transition-all duration-500' : ''}`}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-10">
              <a href="#contact" className="btn-primary">Initiate Contact</a>
              <a href="#" className="btn-outline flex items-center gap-2">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Obtain Tome
              </a>
            </div>
          </div>

          {/* Right — Timeline */}
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-[#8b5cf6]/45 via-[#c9b8e8]/15 to-transparent" />
            <div className="space-y-5">
              {timeline.map((item, i) => (
                <div key={i} className="relative pl-12 glass glass-hover rounded-2xl p-6">
                  <div className="absolute left-[1.1rem] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-[#c9b8e8]/50 bg-[#1a0f2e] shadow-[0_0_10px_rgba(139,92,246,0.55)]" />
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-cinzel text-xs text-[#9d8fba] tracking-widest">{item.year}</span>
                    <div className="w-4 h-px bg-[#c9b8e8]/25" />
                    <span className="font-cinzel font-semibold text-[#f0d0d8] text-sm">{item.title}</span>
                  </div>
                  <p className="font-cormorant text-[#b8acd0] text-base leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}