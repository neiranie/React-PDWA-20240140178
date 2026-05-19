const socials = [
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
]

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-px bg-gradient-to-r from-transparent to-lavender-mist/40" />
          <span className="font-cinzel text-silver-veil/50 text-xs tracking-[0.3em] uppercase">Columbina</span>
          <div className="w-8 h-px bg-gradient-to-l from-transparent to-lavender-mist/40" />
        </div>

        <p className="font-raleway text-silver-veil/25 text-xs tracking-wider">
          © 2026 Columbina — React + Vite + Tailwind CSS
        </p>

        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="font-cinzel text-silver-veil/25 hover:text-lavender-mist/70 text-xs tracking-[0.15em] uppercase transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}