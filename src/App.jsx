import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-mesh">
      {/* Floating orbs background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl animate-float" />
        <div className="absolute top-2/3 right-1/4 w-72 h-72 rounded-full bg-indigo-500/10 blur-3xl animate-float-delay" />
        <div className="absolute top-1/2 left-2/3 w-64 h-64 rounded-full bg-cyan-500/8 blur-3xl animate-float-delay2" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full bg-blue-700/8 blur-3xl animate-float" />
      </div>

      <div className="relative z-10">
        <Navbar scrolled={scrolled} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App