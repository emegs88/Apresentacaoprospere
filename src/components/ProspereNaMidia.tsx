import React from 'react'
import { motion } from 'framer-motion'
import './ProspereNaMidia.css'

const ProspereNaMidia: React.FC = () => {
  const patrocinios = [
    {
      id: 1,
      title: 'Pouso Alegre FC',
      icon: '⚽',
      description: 'Patrocínio Master do Pouso Alegre FC',
      items: [
        'Prospere estampada como patrocinadora master',
        'Exposição de marca em jogos e eventos',
        'Forte impacto regional'
      ]
    },
    {
      id: 2,
      title: 'Guarani sub-20',
      icon: '🏆',
      description: 'Patrocínio do Guarani sub-20',
      items: [
        'Apoio ao desenvolvimento do futebol de base',
        'Investimento no futuro do esporte',
        'Formação de novos talentos'
      ]
    }
  ]

  const midias = [
    {
      id: 1,
      title: 'GE.Globo',
      image: '/midia/ge-globo/ge-globo.jpg',
      alt: 'Prospere no GE.Globo'
    },
    {
      id: 2,
      title: 'CazéTV',
      image: '/midia/cazetv/cazetv.jpg',
      alt: 'Prospere no CazéTV'
    },
    {
      id: 3,
      title: 'SporTV',
      image: '/midia/sportv/sportv.jpg',
      alt: 'Prospere no SporTV'
    }
  ]

  return (
    <section id="prospere-na-midia" className="prospere-midia-section">
      <div className="container">
        <motion.div
          className="prospere-midia-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Prospere na Mídia</h2>
          
          <div className="midia-intro">
            <p className="intro-text">
              Nossos patrocínios esportivos geram impacto, visibilidade e conectam a marca Prospere 
              ao público através do esporte.
            </p>
          </div>
          
          <div className="patrocinios-grid">
            {patrocinios.map((patrocinio, index) => (
              <motion.div
                key={patrocinio.id}
                className="patrocinio-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="patrocinio-icon">{patrocinio.icon}</div>
                <h3 className="patrocinio-title">{patrocinio.title}</h3>
                <p className="patrocinio-description">{patrocinio.description}</p>
                {patrocinio.items.length > 0 && (
                  <ul className="patrocinio-items">
                    {patrocinio.items.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
          
          <div className="midias-grid">
            {midias.map((midia, index) => (
              <motion.div
                key={midia.id}
                className="midia-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.2 }}
              >
                <div className="midia-card-title">{midia.title}</div>
                <div className="midia-card-image">
                  <img
                    src={midia.image}
                    alt={midia.alt}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProspereNaMidia
