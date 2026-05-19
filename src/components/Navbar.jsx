import { useState } from 'react'

const navLinks = [
  { label: 'Prelude', href: '#home' },
  { label: 'Chronicle', href: '#about' },
  { label: 'Arcana', href: '#skills' },
  { label: 'Verses', href: '#projects' },
  { label: 'Covenant', href: '#contact' },
]

export default function Navbar({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'glass border-b border-white/5 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-8 h-px bg-gradient-to-r from-transparent via-lavender-mist/60 to-transparent" />
          <span className="font-cinzel font-semibold text-silver-veil text-sm tracking-[0.25em] uppercase">
            Columbina
          </span>
          <div className="w-8 h-px bg-gradient-to-r from-transparent via-lavender-mist/60 to-transparent" />
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-silver-veil/50 hover:text-pale-rose font-cinzel text-xs tracking-[0.2em] uppercase transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-lavender-mist to-rose-quartz group-hover:w-full transition-all duration-500" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#contact" className="hidden md:block btn-outline text-xs py-2 px-5">
          Summon Me
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-5 h-px bg-lavender-mist/70 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <span className={`w-5 h-px bg-lavender-mist/70 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-px bg-lavender-mist/70 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-white/5 px-6 py-6 mt-2">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-silver-veil/60 hover:text-pale-rose font-cinzel text-xs tracking-[0.2em] uppercase transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="btn-primary text-xs py-2 px-5 inline-block mt-2">
                Summon Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}