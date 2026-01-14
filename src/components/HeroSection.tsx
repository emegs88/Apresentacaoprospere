import React from 'react'
import { motion } from 'framer-motion'
import './HeroSection.css'

const HeroSection: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero-section">
      <div className="hero-background">
        <div className="hero-overlay"></div>
        <div className="hero-gradient"></div>
      </div>
      
      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="hero-logo-container"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img 
              src="/logos/Camada 3.png" 
              alt="Prospere Consórcios - Representante especializada em consórcios" 
              className="hero-logo"
              loading="eager"
              width="600"
              height="200"
            />
          </motion.div>
          
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Representante especializada em consórcios.
          </motion.p>
          
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            A forma inteligente de conquistar patrimônio sem juros e com planejamento. 
            Conectamos pessoas a oportunidades reais de investimento, crédito e realização.
          </motion.p>
          
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <button
              className="btn btn-primary"
              onClick={() => scrollToSection('ecossistema')}
              aria-label="Conheça nosso ecossistema"
            >
              Conheça nosso ecossistema
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => scrollToSection('resultados')}
              aria-label="Ver resultados"
            >
              Resultados
            </button>
            <button
              className="btn btn-outline"
              onClick={() => scrollToSection('impacto')}
              aria-label="Conhecer projetos"
            >
              Projetos
            </button>
            <button
              className="btn btn-outline"
              onClick={() => scrollToSection('prospere-vida')}
              aria-label="Conhecer Prospere Vida"
            >
              Prospere Vida
            </button>
          </motion.div>
        </motion.div>
      </div>
      
      <div className="hero-scroll-indicator">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ↓
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
