import React from 'react'
import { motion } from 'framer-motion'
import './ProspereExperiencia.css'

const ProspereExperiencia: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const estatisticas = [
    {
      id: 1,
      value: 'R$ 45M',
      label: 'Negócios gerados',
      icon: '💼'
    },
    {
      id: 2,
      value: '128',
      label: 'Parceiros ativos',
      icon: '🤝'
    },
    {
      id: 3,
      value: '58',
      label: 'Eventos realizados',
      icon: '🎉'
    },
    {
      id: 4,
      value: 'R$ 12M',
      label: 'Volume de consórcio',
      icon: '💰'
    }
  ]

  const ecosystem = [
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

  const clubeBeneficios = [
    {
      id: 1,
      title: 'Camarote Prospere',
      description: 'Allianz Parque - Onde grandes negócios encontram grandes experiências',
      icon: '🎪',
      features: [
        'Setor: Leste | 3º andar',
        'Capacidade: 21 lugares',
        'Área: 39m²',
        'Experiências exclusivas em eventos premium'
      ]
    },
    {
      id: 2,
      title: 'Agenda 2026',
      description: 'Calendário completo de eventos e experiências exclusivas',
      icon: '📅',
      features: [
        'Eventos no Allianz Parque',
        'Rodeio Hortolândia',
        'Interlagos',
        'Neo Química Arena',
        'Mais eventos em breve'
      ]
    },
    {
      id: 3,
      title: 'Reservar Experiência',
      description: 'Acesso a eventos e experiências premium exclusivas para clientes e parceiros',
      icon: '🎫',
      features: [
        'Reservas antecipadas',
        'Pacotes premium',
        'Experiências personalizadas',
        'Acesso VIP a eventos'
      ]
    },
    {
      id: 4,
      title: 'Monetização',
      description: 'Plano de receita e simulador para parceiros e investidores',
      icon: '📊',
      features: [
        'Simulador de receita',
        'Business plan',
        'Visão executiva do projeto',
        'Oportunidades de investimento'
      ]
    },
    {
      id: 5,
      title: 'Network Premium',
      description: 'Conecte-se com outros parceiros e clientes em eventos exclusivos',
      icon: '🌐',
      features: [
        'Rede de contatos qualificados',
        'Eventos de networking',
        'Oportunidades de negócios',
        'Comunidade exclusiva'
      ]
    },
    {
      id: 6,
      title: 'Prospere Hub',
      description: 'Acesso exclusivo ao hub de serviços e oportunidades',
      icon: '🚀',
      features: [
        'Portal exclusivo',
        'Gestão de reservas',
        'Histórico de eventos',
        'Central de benefícios'
      ]
    }
  ]

  return (
    <section id="prospere-experiencia" className="prospere-experiencia-section">
      <div className="container">
        <motion.div
          className="prospere-experiencia-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Prospere Experiência</h2>
          
          <motion.div
            className="experiencia-hero"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="experiencia-hero-image-container">
              <img
                src="/experiencia/camarote-prospere.png"
                alt="Camarote Prospere - Allianz Parque"
                className="experiencia-hero-image"
                loading="eager"
              />
            </div>
            <h3 className="experiencia-hero-title">Camarote Prospere</h3>
            <p className="experiencia-hero-subtitle">Allianz Parque</p>
            <p className="experiencia-hero-description">
              Onde grandes negócios encontram grandes experiências.
            </p>
            <div className="experiencia-premium-badge">
              <div className="badge-icon">💼</div>
              <div className="badge-text">
                <span className="badge-title">Experiência Premium</span>
                <span className="badge-subtitle">Setor Leste | 3º andar | 39m²</span>
              </div>
            </div>
          </motion.div>

          {/* Estatísticas */}
          <motion.div
            className="estatisticas-grid"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {estatisticas.map((stat, index) => (
              <motion.div
                key={stat.id}
                className="estatistica-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="estatistica-icon">{stat.icon}</div>
                <div className="estatistica-value">{stat.value}</div>
                <div className="estatistica-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Prospere Ecosystem */}
          <motion.div
            className="ecosystem-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="ecosystem-title">Prospere Ecosystem</h3>
            <div className="ecosystem-grid">
              {ecosystem.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="ecosystem-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="ecosystem-icon">{item.icon}</div>
                  <h4 className="ecosystem-card-title">{item.title}</h4>
                  <p className="ecosystem-card-description">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Clube de Benefícios */}
          <motion.div
            className="clube-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="clube-title">Clube de Benefícios Prospere</h3>
            <p className="clube-subtitle">
              Acesso exclusivo a experiências premium, eventos e oportunidades de networking
            </p>
            <div className="clube-grid">
              {clubeBeneficios.map((beneficio, index) => (
                <motion.div
                  key={beneficio.id}
                  className="clube-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="clube-card-header">
                    <div className="clube-icon">{beneficio.icon}</div>
                    <h4 className="clube-card-title">{beneficio.title}</h4>
                  </div>
                  <p className="clube-card-description">{beneficio.description}</p>
                  <ul className="clube-features">
                    {beneficio.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>{feature}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            className="experiencia-cta"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="cta-content">
              <h4 className="cta-title">Quer fazer parte do Clube de Benefícios?</h4>
              <p className="cta-description">
                Acesse experiências exclusivas, eventos premium e oportunidades únicas de networking
              </p>
              <div className="cta-buttons">
                <a
                  href="https://prospereexperiencia.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Acessar Prospere Experiência
                </a>
                <button
                  className="btn btn-secondary"
                  onClick={() => scrollToSection('ecossistema')}
                >
                  Ver Ecossistema
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProspereExperiencia
