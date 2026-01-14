import React from 'react'
import { motion } from 'framer-motion'
import './EcossistemaIndicacoes.css'

const EcossistemaIndicacoes: React.FC = () => {
  const elementos = [
    { id: 1, label: 'Eventos', icon: '🎯' },
    { id: 2, label: 'Pessoas', icon: '👥' },
    { id: 3, label: 'Indicações', icon: '🤝' },
    { id: 4, label: 'Consórcios', icon: '💰' },
    { id: 5, label: 'Patrimônio', icon: '📈' },
    { id: 6, label: 'Prospere', icon: '🚀' }
  ]

  const beneficios = [
    'Comunidade',
    'Autoridade',
    'Relacionamento',
    'Indicações qualificadas',
    'Novos investidores',
    'Crescimento orgânico do ecossistema patrimonial'
  ]

  const ecosystemPilares = [
    {
      id: 1,
      title: 'Prospere Consórcios',
      description: 'Núcleo do projeto. Fechamento de negócios, captação de investidores e grandes cotas.',
      icon: '💰'
    },
    {
      id: 2,
      title: 'Prospere Imóveis',
      description: 'Captação de imóveis premium, parcerias estratégicas e lançamentos exclusivos.',
      icon: '🏠'
    },
    {
      id: 3,
      title: 'Prospere Esportes',
      description: 'Ativação de marca, network com atletas e oportunidades de patrocínio esportivo.',
      icon: '⚽'
    }
  ]

  return (
    <section id="ecossistema" className="ecossistema-section">
      <div className="container">
        <motion.div
          className="ecossistema-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Ecossistema de Indicações</h2>
          
          <div className="ecossistema-explanation">
            <p className="explanation-text">
              Os eventos, esportes e projetos geram:
            </p>
          </div>
          
          <div className="beneficios-grid">
            {beneficios.map((beneficio, index) => (
              <motion.div
                key={index}
                className="beneficio-item"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="beneficio-check">✔️</div>
                <p>{beneficio}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="ecossistema-flow">
            <div className="flow-container">
              {elementos.map((elemento, index) => (
                <React.Fragment key={elemento.id}>
                  <motion.div
                    className="flow-element"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                  >
                    <div className="flow-icon">{elemento.icon}</div>
                    <div className="flow-label">{elemento.label}</div>
                  </motion.div>
                  {index < elementos.length - 1 && (
                    <motion.div
                      className="flow-arrow"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
                    >
                      →
                    </motion.div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Prospere Ecosystem */}
          <motion.div
            className="ecosystem-pilares"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="pilares-title">Prospere Ecosystem</h3>
            <div className="pilares-grid">
              {ecosystemPilares.map((pilar, index) => (
                <motion.div
                  key={pilar.id}
                  className="pilar-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="pilar-icon">{pilar.icon}</div>
                  <h4 className="pilar-title">{pilar.title}</h4>
                  <p className="pilar-description">{pilar.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default EcossistemaIndicacoes
