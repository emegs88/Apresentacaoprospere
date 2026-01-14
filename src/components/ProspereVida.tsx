import React from 'react'
import { motion } from 'framer-motion'
import './ProspereVida.css'

const ProspereVida: React.FC = () => {
  const acoes = [
    { icon: '⚽', title: 'Esporte e Inclusão', desc: 'Futebol, vôlei, basquete e atletismo para todas as idades' },
    { icon: '🎁', title: 'Campanhas Solidárias', desc: 'Natal solidário e arrecadação de alimentos' },
    { icon: '🤝', title: 'Apoio Comunitário', desc: 'Parcerias com instituições locais' },
    { icon: '🌱', title: 'Movimento de Propósito', desc: 'Conectando empresas e pessoas' }
  ]

  return (
    <section id="prospere-vida" className="prospere-vida-section">
      <div className="container">
        <motion.div
          className="prospere-vida-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Prospere Vida – Impacto Social</h2>
          
          <div className="prospere-vida-message">
            <p className="message-main">
              "A Prospere Vida é o amor em movimento. Acreditamos que cada gesto conta e que o verdadeiro sucesso é aquele que deixa um legado."
            </p>
            <p className="message-subtitle">
              Mais do que lucro, geramos impacto. Transformamos vidas através do esporte, cultura e ações solidárias.
            </p>
          </div>
          
          <div className="acoes-grid">
            {acoes.map((acao, index) => (
              <motion.div
                key={index}
                className="acao-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="acao-icon">{acao.icon}</div>
                <div className="acao-title">{acao.title}</div>
                {acao.desc && <div className="acao-desc">{acao.desc}</div>}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProspereVida
