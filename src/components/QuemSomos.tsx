import React from 'react'
import { motion } from 'framer-motion'
import './QuemSomos.css'

const QuemSomos: React.FC = () => {
  return (
    <section id="quem-somos" className="quem-somos-section">
      <div className="container">
        <motion.div
          className="quem-somos-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Quem Somos</h2>
          
          <div className="quem-somos-highlight">
            <p className="highlight-text">
              Na Prospere, somos <strong>especialistas em construir e aumentar patrimônio</strong> de forma personalizada.
            </p>
            <p className="highlight-text">
              Conectamos pessoas a <strong>oportunidades reais de investimento, crédito e realização</strong>. 
              Oferecemos soluções completas através de <strong>consórcios, imobiliária e financiamento de imóveis</strong>.
            </p>
          </div>
          
          <div className="quem-somos-papel">
            <h3 className="papel-title">Nossos Serviços:</h3>
            <div className="papel-items">
              <motion.div
                className="papel-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="papel-icon">🏠</div>
                <p>Consórcios</p>
              </motion.div>
              
              <motion.div
                className="papel-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="papel-icon">🏘️</div>
                <p>Imobiliária</p>
              </motion.div>
              
              <motion.div
                className="papel-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="papel-icon">💰</div>
                <p>Financiamento de Imóveis</p>
              </motion.div>
              
              <motion.div
                className="papel-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="papel-icon">📊</div>
                <p>Consultoria Especializada</p>
              </motion.div>
              
              <motion.div
                className="papel-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="papel-icon">🌱</div>
                <p>Prospere Vida</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default QuemSomos
