import React from 'react'
import { motion } from 'framer-motion'
import './TecnologiaPortal.css'

const TecnologiaPortal: React.FC = () => {
  const features = [
    { icon: '🔐', label: 'Login do cliente' },
    { icon: '📊', label: 'Visualização de cotas' },
    { icon: '📈', label: 'Evolução patrimonial' },
    { icon: '🔮', label: 'Simulações futuras' },
    { icon: '📉', label: 'Gráficos interativos' },
    { icon: '📁', label: 'Central de documentos' },
    { icon: '🤝', label: 'Área de indicações' }
  ]

  return (
    <section id="tecnologia" className="tecnologia-section">
      <div className="container">
        <motion.div
          className="tecnologia-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Tecnologia & Portal do Cliente</h2>
          
          <div className="tecnologia-intro">
            <h3 className="intro-title">Portal Prospere de Acúmulo Patrimonial</h3>
            <p className="intro-text">
              A Prospere está construindo uma nova experiência no consórcio: dados, 
              visão patrimonial e planejamento real.
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <div className="feature-label">{feature.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TecnologiaPortal
