import React from 'react'
import { motion } from 'framer-motion'
import './ImpactoEventosEsporte.css'

const ImpactoEventosEsporte: React.FC = () => {
  const eventos = [
    {
      id: 1,
      title: 'Esporte e Inclusão',
      icon: '⚽',
      items: [
        'Futebol, vôlei, basquete e atletismo',
        'Para todas as idades',
        'Transformando vidas através do esporte'
      ],
      color: 'vermelho'
    },
    {
      id: 2,
      title: 'Campanhas Solidárias',
      icon: '🎁',
      items: [
        'Natal solidário',
        'Arrecadação de alimentos',
        'Apoio a famílias em vulnerabilidade'
      ],
      color: 'vermelho'
    },
    {
      id: 3,
      title: 'Apoio Comunitário',
      icon: '🤝',
      items: [
        'Parcerias com instituições locais',
        'Projetos sustentáveis',
        'Fortalecendo comunidades'
      ],
      color: 'normal'
    },
    {
      id: 4,
      title: 'Movimento de Propósito',
      icon: '🌱',
      items: [
        'Conectando empresas e pessoas',
        'Acreditando que sucesso é deixar legado',
        'Prospere Vida em ação'
      ],
      color: 'normal'
    }
  ]

  return (
    <section id="impacto" className="impacto-section">
      <div className="container">
        <motion.div
          className="impacto-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Impacto, Eventos e Esporte</h2>
          
          <div className="impacto-timeline">
            {eventos.map((evento, index) => (
              <motion.div
                key={evento.id}
                className={`evento-card ${evento.color === 'vermelho' ? 'highlight' : ''}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="evento-icon">{evento.icon}</div>
                <h3 className="evento-title">{evento.title}</h3>
                {evento.items.length > 0 && (
                  <ul className="evento-items">
                    {evento.items.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="impacto-message"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <p className="message-text">
              Para a Prospere, esporte não é mídia. É ecossistema, relacionamento, autoridade e geração de oportunidades.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ImpactoEventosEsporte
