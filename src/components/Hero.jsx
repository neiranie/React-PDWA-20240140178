export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-24 pb-16 px-6">
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(212,191,234,1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(212,191,234,1) 1px, transparent 1px)`,
          backgroundSize: '100px 100px',
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/[0.03] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full border border-white/[0.02] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Left */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#c9b8e8]/40" />
              <span className="section-label opacity-80">Harbinger — Master of Strings</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#c9b8e8]/40" />
            </div>

            <h1 className="font-cinzel font-black text-5xl md:text-7xl text-[#ede6f7] mb-3 leading-tight tracking-wide">
              Columbina
            </h1>
            <h2 className="font-cormorant italic text-2xl md:text-3xl text-gradient mb-8 font-light">
              "The Damselette of the Fatui"
            </h2>
            <p className="font-cormorant text-[#c4b8d8] text-xl leading-relaxed max-w-xl mb-10 mx-auto lg:mx-0">
              A puppeteer of elegant interfaces and boundless digital theatres.
              Each interaction a performance, each transition a breath held — then released.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a href="#projects" className="btn-primary">View My Work</a>
              <a href="#contact" className="btn-outline">Open Contract</a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 mt-14 justify-center lg:justify-start">
              {[
                { number: 'III+', label: 'Acts Performed' },
                { number: 'XX+', label: 'Stages Erected' },
                { number: 'XV+', label: 'Patrons Bound' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="font-cinzel font-bold text-2xl text-gradient-violet">{stat.number}</div>
                  <div className="font-raleway text-[#9d8fba] text-xs tracking-widest uppercase mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Portrait */}
          <div className="flex-shrink-0 relative">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-800/30 to-rose-800/20 blur-3xl animate-pulse-slow" />
              <div className="relative glass rounded-full w-full h-full flex items-center justify-center border border-[#c9b8e8]/10 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-purple-950/60 via-violet-900/30 to-rose-950/40 flex items-center justify-center">
                  <svg viewBox="0 0 200 220" className="w-44 h-44 opacity-60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="100" cy="72" rx="32" ry="36" fill="rgba(212,191,234,0.3)" />
                    <path d="M40 200 Q100 140 160 200" fill="rgba(139,92,246,0.25)" />
                    <path d="M60 200 Q100 150 140 200" fill="rgba(212,191,234,0.18)" />
                    <circle cx="100" cy="72" r="36" stroke="rgba(240,214,214,0.12)" strokeWidth="1" />
                  </svg>
                </div>
              </div>
              <div className="absolute -top-2 -right-4 glass-violet rounded-lg px-3 py-2 animate-float">
                <span className="font-cinzel text-[#d4bfea] text-xs tracking-wider">React</span>
              </div>
              <div className="absolute -bottom-2 -left-4 glass-rose rounded-lg px-3 py-2 animate-float-delay">
                <span className="font-cinzel text-[#f0c8d8] text-xs tracking-wider">Tailwind</span>
              </div>
              <div className="absolute top-1/2 -right-10 glass-violet rounded-lg px-3 py-2 animate-float-delay2">
                <span className="font-cinzel text-[#d4bfea] text-xs tracking-wider">Vite</span>
              </div>
              <div className="absolute inset-0 rounded-full border border-dashed border-[#c9b8e8]/8 animate-spin" style={{ animationDuration: '40s' }} />
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-20">
          <a href="#about" className="flex flex-col items-center gap-3 text-[#7a6e8a] hover:text-[#c9b8e8] transition-colors">
            <span className="font-cinzel text-xs tracking-[0.3em] uppercase">Descend</span>
            <div className="w-px h-10 bg-gradient-to-b from-[#c9b8e8]/35 to-transparent" />
          </a>
        </div>
      </div>
    </section>
  )
}