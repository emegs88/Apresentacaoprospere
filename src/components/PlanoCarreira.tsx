import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './PlanoCarreira.css'

const PlanoCarreira: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0)

  const tiposVenda = [
    {
      id: 'a',
      title: 'Venda do Consultor Prospere PJ',
      icon: '👤',
      comissaoTotal: '5%',
      distribuicao: [
        { role: 'Consultor', porcentagem: '2,5%', icon: '💼', color: 'verde' },
        { role: 'Gestor', porcentagem: '0,5%', icon: '👔', color: 'azul' },
        { role: 'Master / Loja', porcentagem: '1,0%', icon: '🏢', color: 'roxo' },
        { role: 'Prospere', porcentagem: '1,0%', icon: '🚀', color: 'vermelho' }
      ]
    },
    {
      id: 'b',
      title: 'Venda Própria do Gestor',
      icon: '👔',
      comissaoTotal: '5%',
      distribuicao: [
        { role: 'Gestor', porcentagem: '3,0%', icon: '👔', color: 'azul' },
        { role: 'Master / Loja', porcentagem: '1,0%', icon: '🏢', color: 'roxo' },
        { role: 'Prospere', porcentagem: '1,0%', icon: '🚀', color: 'vermelho' }
      ]
    },
    {
      id: 'c',
      title: 'Venda Própria do Master / Loja',
      icon: '🏢',
      comissaoTotal: '5%',
      distribuicao: [
        { role: 'Master / Loja', porcentagem: '4,0%', icon: '🏢', color: 'roxo' },
        { role: 'Prospere', porcentagem: '1,0%', icon: '🚀', color: 'vermelho' }
      ]
    },
    {
      id: 'd',
      title: 'Venda Direta Prospere',
      icon: '🚀',
      comissaoTotal: '5%',
      distribuicao: [
        { role: 'Prospere', porcentagem: '5,0%', icon: '🚀', color: 'vermelho' }
      ]
    }
  ]

  return (
    <section id="plano-carreira" className="plano-carreira-section">
      <div className="container">
        <motion.div
          className="plano-carreira-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Plano de Carreira e Comissionamento</h2>
          
          <div className="comissao-intro">
            <p className="intro-text">
              A comissão total praticada é de <strong>5%</strong> sobre o valor do crédito, 
              distribuída de acordo com o tipo de venda e nível hierárquico.
            </p>
          </div>

          <div className="tabs-container">
            <div className="tabs">
              {tiposVenda.map((tipo, index) => (
                <button
                  key={tipo.id}
                  className={`tab ${activeTab === index ? 'active' : ''}`}
                  onClick={() => setActiveTab(index)}
                >
                  <span className="tab-icon">{tipo.icon}</span>
                  <span className="tab-title">{tipo.title}</span>
                </button>
              ))}
            </div>

            <div className="tab-content">
              {tiposVenda.map((tipo, index) => (
                <motion.div
                  key={tipo.id}
                  className={`venda-card ${activeTab === index ? 'active' : ''}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: activeTab === index ? 1 : 0, x: activeTab === index ? 0 : 50 }}
                  transition={{ duration: 0.3 }}
                  style={{ display: activeTab === index ? 'block' : 'none' }}
                >
                  <div className="venda-header">
                    <div className="venda-icon">{tipo.icon}</div>
                    <h3 className="venda-title">{tipo.title}</h3>
                    <div className="comissao-total">
                      <span className="comissao-label">Comissão Total:</span>
                      <span className="comissao-value">{tipo.comissaoTotal}</span>
                    </div>
                  </div>

                  <div className="distribuicao-grid">
                    {tipo.distribuicao.map((item, itemIndex) => (
                      <motion.div
                        key={itemIndex}
                        className={`distribuicao-card ${item.color}`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: activeTab === index ? 1 : 0, y: activeTab === index ? 0 : 30 }}
                        transition={{ duration: 0.5, delay: itemIndex * 0.1 }}
                      >
                        <div className="avatar-container">
                          <div className="avatar-icon">{item.icon}</div>
                        </div>
                        <div className="distribuicao-role">{item.role}</div>
                        <div className="distribuicao-porcentagem">{item.porcentagem}</div>
                        <div className="distribuicao-bar">
                          <motion.div
                            className="distribuicao-bar-fill"
                            initial={{ width: 0 }}
                            animate={{ width: activeTab === index ? `${parseFloat(item.porcentagem.replace(',', '.')) * 20}%` : 0 }}
                            transition={{ duration: 0.8, delay: itemIndex * 0.1 + 0.3 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PlanoCarreira
