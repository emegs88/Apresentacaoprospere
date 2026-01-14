import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => scrollToSection('hero')}>
          <img 
            src="/logos/Camada 3.png" 
            alt="Prospere Consórcios" 
            className="logo-image"
            loading="eager"
            width="250"
            height="60"
          />
        </div>
        <nav className="navbar-menu desktop-menu" role="navigation" aria-label="Menu principal">
          <a onClick={() => scrollToSection('quem-somos')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('quem-somos')}>Quem Somos</a>
          <a onClick={() => scrollToSection('resultados')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('resultados')}>Resultados</a>
          <a onClick={() => scrollToSection('impacto')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('impacto')}>Impacto</a>
          <a onClick={() => scrollToSection('prospere-na-midia')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('prospere-na-midia')}>Na Mídia</a>
          <a onClick={() => scrollToSection('por-que-ancora')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('por-que-ancora')}>Modelo Prospere</a>
          <a onClick={() => scrollToSection('plano-carreira')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('plano-carreira')}>Carreira</a>
          <a onClick={() => scrollToSection('ecossistema')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('ecossistema')}>Ecossistema</a>
          <a onClick={() => scrollToSection('prospere-experiencia')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('prospere-experiencia')}>Experiência</a>
          <a onClick={() => scrollToSection('prospere-tech')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('prospere-tech')}>Tecnologia</a>
          <a onClick={() => scrollToSection('prospere-vida')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('prospere-vida')}>Prospere Vida</a>
        </nav>
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            role="navigation"
            aria-label="Menu mobile"
          >
            <a onClick={() => scrollToSection('quem-somos')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('quem-somos')}>Quem Somos</a>
            <a onClick={() => scrollToSection('resultados')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('resultados')}>Resultados</a>
            <a onClick={() => scrollToSection('impacto')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('impacto')}>Impacto</a>
            <a onClick={() => scrollToSection('prospere-na-midia')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('prospere-na-midia')}>Na Mídia</a>
            <a onClick={() => scrollToSection('por-que-ancora')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('por-que-ancora')}>Modelo Prospere</a>
            <a onClick={() => scrollToSection('plano-carreira')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('plano-carreira')}>Carreira</a>
            <a onClick={() => scrollToSection('ecossistema')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('ecossistema')}>Ecossistema</a>
            <a onClick={() => scrollToSection('prospere-experiencia')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('prospere-experiencia')}>Experiência</a>
            <a onClick={() => scrollToSection('prospere-tech')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('prospere-tech')}>Tecnologia</a>
            <a onClick={() => scrollToSection('prospere-vida')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToSection('prospere-vida')}>Prospere Vida</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
