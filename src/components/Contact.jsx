import { useState } from 'react'

const contactInfo = [
  { label: 'Scroll', value: 'columbina@pale-theatre.vn', href: '#', desc: 'Dispatch a sealed letter' },
  { label: 'Whisper', value: 'The Pale Theatre — Snezhnaya', href: '#', desc: 'Send word through the fog' },
  { label: 'Grimoire', value: 'fatui.harbingers/columbina', href: '#', desc: 'Browse the bound codex' },
  { label: 'Codex', value: 'theatre.columbina', href: '#', desc: 'Inspect the open archive' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.name && form.email && form.message) {
      setSent(true)
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setSent(false), 4000)
    }
  }

  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="divider-ornament mb-4">
          <span className="section-label">Covenant</span>
        </div>
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#e879a0]/35 to-transparent mx-auto mb-8" />

        <h2 className="section-title text-4xl md:text-5xl text-[#ede6f7] text-center mb-4">
          Seal a <span className="text-gradient">Contract</span>
        </h2>
        <p className="font-cormorant text-[#c4b8d8] text-xl text-center mb-16 max-w-xl mx-auto">
          Bearing a vision that demands a precise hand? Inscribe your intent upon the scroll,
          and the strings shall stir before the next curtain rises.
        </p>

        <div className="grid lg:grid-cols-2 gap-14">
          {/* Form */}
          <div className="glass rounded-2xl p-10">
            <h3 className="font-cinzel font-semibold text-[#f0d0d8] text-lg mb-8 tracking-wider">Inscribe Your Scroll</h3>

            {sent && (
              <div className="glass-violet border border-[#8b5cf6]/28 rounded-xl p-4 mb-7 flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                <span className="font-cormorant text-[#c9b8e8] text-base">Your scroll has been received. A reply shall follow.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                { name: 'name', label: 'Your Name', placeholder: 'Enter your name', type: 'text' },
                { name: 'email', label: 'Your Email', placeholder: 'your@email.com', type: 'email' },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block font-raleway text-[#9d8fba] text-xs tracking-[0.2em] uppercase mb-2">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required
                    className="w-full glass rounded-xl px-5 py-3 font-cormorant text-[#ddd0f0] text-base placeholder-[#5a5070] border border-white/5 focus:border-[#8b5cf6]/38 focus:outline-none focus:ring-1 focus:ring-[#8b5cf6]/18 transition-all bg-transparent"
                  />
                </div>
              ))}
              <div>
                <label className="block font-raleway text-[#9d8fba] text-xs tracking-[0.2em] uppercase mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Speak your intent..."
                  required
                  className="w-full glass rounded-xl px-5 py-3 font-cormorant text-[#ddd0f0] text-base placeholder-[#5a5070] border border-white/5 focus:border-[#8b5cf6]/38 focus:outline-none focus:ring-1 focus:ring-[#8b5cf6]/18 transition-all resize-none bg-transparent"
                />
              </div>
              <button type="submit" className="btn-primary w-full text-center">
                Dispatch Scroll
              </button>
            </form>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-cinzel font-semibold text-[#f0d0d8] text-lg mb-8 tracking-wider">Channels of Reach</h3>
            <div className="space-y-3">
              {contactInfo.map((info) => (
                <a key={info.label} href={info.href} className="glass glass-hover rounded-2xl p-5 flex items-center gap-5 block">
                  <div className="w-12 h-12 glass-violet rounded-xl flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#8b5cf6]/70 shadow-[0_0_8px_rgba(139,92,246,0.7)]" />
                  </div>
                  <div className="flex-1">
                    <div className="font-raleway text-[#9d8fba] text-xs tracking-widest uppercase mb-0.5">{info.label}</div>
                    <div className="font-cinzel text-[#ddd0f0] text-sm">{info.value}</div>
                    <div className="font-cormorant italic text-[#8a7fa0] text-sm">{info.desc}</div>
                  </div>
                  <svg className="w-3.5 h-3.5 text-[#6a5f80]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </div>

            <div className="glass-violet rounded-2xl p-7 border border-[#8b5cf6]/14 mt-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-[#8b5cf6] animate-pulse shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
                <span className="font-cinzel text-[#ddd0f0] text-sm tracking-wider">The Stage Awaits New Acts</span>
              </div>
              <p className="font-cormorant text-[#b8acd0] text-base leading-relaxed">
                The theatre is open — accepting new commissions, sacred collaborations,
                and full-time engagements. Every scroll is read before the stage grows dark.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}