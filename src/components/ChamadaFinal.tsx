import React from 'react'
import { motion } from 'framer-motion'
import './ChamadaFinal.css'

const ChamadaFinal: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="chamada-final" className="chamada-final-section">
      <div className="container">
        <motion.div
          className="chamada-final-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="chamada-title"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Prospere Consórcios é para quem quer mais do que comprar uma cota.
          </motion.h2>
          
          <motion.p
            className="chamada-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            É para quem quer construir patrimônio, rede, visão e legado.
          </motion.p>
          
          <motion.div
            className="chamada-buttons"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button
              className="btn btn-primary"
              onClick={() => scrollToSection('resultados')}
              aria-label="Quero ser cliente"
            >
              Quero ser cliente
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => scrollToSection('ecossistema')}
              aria-label="Quero ser parceiro"
            >
              Quero ser parceiro
            </button>
            <button
              className="btn btn-outline"
              onClick={() => scrollToSection('resultados')}
              aria-label="Quero investir"
            >
              Quero investir
            </button>
            <button
              className="btn btn-outline"
              onClick={() => scrollToSection('impacto')}
              aria-label="Conhecer projetos"
            >
              Conhecer projetos
            </button>
          </motion.div>
        </motion.div>
      </div>
      
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <img 
                src="/logos/Camada 3.png" 
                alt="Prospere Consórcios" 
                className="footer-logo-image"
                loading="lazy"
                width="250"
                height="60"
              />
            </div>
            <div className="footer-text">
              <p>Representante especializada em consórcios</p>
              <p>Transformando parcelas em patrimônio</p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}

export default ChamadaFinal
