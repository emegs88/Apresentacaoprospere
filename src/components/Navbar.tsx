import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './Navbar.css'

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)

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
          />
        </div>
        <div className="navbar-menu">
          <a onClick={() => scrollToSection('quem-somos')}>Quem Somos</a>
          <a onClick={() => scrollToSection('resultados')}>Resultados</a>
          <a onClick={() => scrollToSection('impacto')}>Impacto</a>
          <a onClick={() => scrollToSection('prospere-na-midia')}>Na Mídia</a>
          <a onClick={() => scrollToSection('plano-carreira')}>Carreira</a>
          <a onClick={() => scrollToSection('ecossistema')}>Ecossistema</a>
          <a onClick={() => scrollToSection('prospere-vida')}>Prospere Vida</a>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
