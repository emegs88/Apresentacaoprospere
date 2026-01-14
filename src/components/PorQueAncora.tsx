import React from 'react'
import { motion } from 'framer-motion'
import './PorQueAncora.css'

const PorQueAncora: React.FC = () => {
  const beneficios = [
    {
      id: 1,
      title: 'Comunidade ativa',
      icon: '👥'
    },
    {
      id: 2,
      title: 'Autoridade regional e esportiva',
      icon: '🏆'
    },
    {
      id: 3,
      title: 'Eventos proprietários',
      icon: '🎯'
    },
    {
      id: 4,
      title: 'Captação orgânica contínua',
      icon: '📈'
    },
    {
      id: 5,
      title: 'Relacionamento de longo prazo',
      icon: '🤝'
    },
    {
      id: 6,
      title: 'Educação financeira aplicada',
      icon: '📚'
    },
    {
      id: 7,
      title: 'Estratégias de investimento via consórcio',
      icon: '💡'
    }
  ]

  const resultados = [
    {
      id: 1,
      value: 'R$ 400',
      label: 'milhões em consórcios em 2024',
      icon: '💰'
    },
    {
      id: 2,
      value: '+R$ 250',
      label: 'milhões em 2025 (em expansão)',
      icon: '🚀'
    },
    {
      id: 3,
      value: '+3.000',
      label: 'pessoas em eventos proprietários',
      icon: '🎉'
    }
  ]

  const vantagens = [
    {
      id: 1,
      title: 'Um parceiro que gera mercado, não só pedidos',
      icon: '🎯'
    },
    {
      id: 2,
      title: 'Um hub regional de crescimento',
      icon: '🌐'
    },
    {
      id: 3,
      title: 'Uma máquina de relacionamento',
      icon: '⚙️'
    },
    {
      id: 4,
      title: 'Um laboratório de novos modelos de venda',
      icon: '🔬'
    },
    {
      id: 5,
      title: 'Um ecossistema replicável em outras cidades',
      icon: '🏙️'
    },
    {
      id: 6,
      title: 'Uma vitrine viva da marca da administradora',
      icon: '✨'
    }
  ]

  return (
    <section id="por-que-ancora" className="por-que-ancora-section">
      <div className="container">
        <motion.div
          className="por-que-ancora-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Por que a Âncora deve apostar no modelo Prospere</h2>
          
          <motion.div
            className="midia-recognition-box"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="recognition-title">Um modelo validado por resultados e reconhecido pela mídia</h3>
            <p className="recognition-text">
              A Prospere Consórcios <strong>não é apenas uma representante — é uma referência de mercado</strong>, com destaque nacional por sua forma inovadora de promover consórcio como instrumento de acumulação de patrimônio e desenvolvimento regional.
            </p>
            <p className="recognition-text">
              Essa visão já ganhou repercussão em veículos de grande audiência, como o portal <strong>Terra</strong>, destacando:
            </p>
            <div className="recognition-items">
              <div className="recognition-item">✅ <strong>Inovação</strong> no uso do consórcio como ferramenta de crescimento econômico</div>
              <div className="recognition-item">✅ <strong>Conexão</strong> entre consórcio, comunidade, esportes, eventos e impacto social</div>
              <div className="recognition-item">✅ <strong>Liderança</strong> que transforma padrões tradicionais de mercado</div>
            </div>
            <p className="recognition-conclusion">
              Esse reconhecimento público reforça a credibilidade da Prospere e mostra que <strong>nosso modelo não é só eficiente — é relevante para o mercado, para os clientes e para o ecossistema financeiro do Brasil.</strong>
            </p>
          </motion.div>
          
          <div className="intro-box">
            <p className="intro-text">
              A Prospere Consórcios é uma representante especializada que vai além da venda de cotas.
              Criamos um <strong>modelo próprio de crescimento</strong>, onde consórcio deixa de ser apenas produto 
              e passa a ser <strong>estratégia de construção patrimonial, comunidade e relacionamento contínuo.</strong>
            </p>
            <p className="intro-highlight">
              Apostar no modelo da Prospere é apostar em <strong>escala, posicionamento e recorrência.</strong>
            </p>
          </div>

          <div className="secoes-grid">
            <motion.div
              className="secao-card"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="secao-header">
                <div className="secao-number">1</div>
                <h3 className="secao-title">A Prospere entrega o que a administradora não consegue sozinha</h3>
              </div>
              <div className="secao-content">
                <p className="secao-description">
                  Administradoras são especialistas em <strong>estrutura, compliance, produto e gestão de grupos.</strong>
                  A Prospere é especialista em <strong>mercado, pessoas, eventos, marca, conversão e retenção.</strong>
                </p>
                <p className="secao-subtitle">Nós entregamos para a Âncora:</p>
                <div className="beneficios-grid">
                  {beneficios.map((beneficio, index) => (
                    <motion.div
                      key={beneficio.id}
                      className="beneficio-item"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <div className="beneficio-icon">{beneficio.icon}</div>
                      <div className="beneficio-text">{beneficio.title}</div>
                    </motion.div>
                  ))}
                </div>
                <p className="secao-resultado">
                  👉 Isso reduz custo de aquisição, aumenta ticket médio e eleva a qualidade do cliente.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="secao-card"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="secao-header">
                <div className="secao-number">2</div>
                <h3 className="secao-title">A Prospere transforma marketing em máquina de vendas</h3>
              </div>
              <div className="secao-content">
                <p className="secao-description">
                  Enquanto o mercado compra mídia, a Prospere constrói <strong>ecossistemas.</strong>
                </p>
                <div className="resultados-box">
                  <p className="resultados-title">Nossos projetos geram:</p>
                  <div className="resultados-list">
                    {resultados.map((resultado, index) => (
                      <motion.div
                        key={resultado.id}
                        className="resultado-item"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.15 }}
                      >
                        <div className="resultado-icon">{resultado.icon}</div>
                        <div className="resultado-content">
                          <div className="resultado-value">{resultado.value}</div>
                          <div className="resultado-label">{resultado.label}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="impacto-box">
                  <p>📌 Isso cria um funil que não depende só de tráfego pago.</p>
                  <p>📌 Cria base, recorrência e fidelização.</p>
                </div>
                <div className="vantagens-ancora">
                  <p className="vantagens-title">Para a Âncora, isso significa:</p>
                  <ul>
                    <li>➡️ Mais grupos cheios</li>
                    <li>➡️ Menos evasão</li>
                    <li>➡️ Clientes com visão de longo prazo</li>
                    <li>➡️ Crescimento sustentável</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="secao-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="secao-header">
                <div className="secao-number">3</div>
                <h3 className="secao-title">A Prospere cria clientes de patrimônio, não compradores de cota</h3>
              </div>
              <div className="secao-content">
                <p className="secao-description">
                  O modelo da Prospere posiciona o consórcio como:
                </p>
                <div className="posicionamento-grid">
                  <div className="posicionamento-item">✔️ Ferramenta de investimento</div>
                  <div className="posicionamento-item">✔️ Estratégia de alavancagem</div>
                  <div className="posicionamento-item">✔️ Planejamento patrimonial</div>
                  <div className="posicionamento-item">✔️ Formação de carteira</div>
                  <div className="posicionamento-item">✔️ Construção de legado</div>
                </div>
                <div className="geracao-box">
                  <p className="geracao-title">Isso gera para a administradora:</p>
                  <ul>
                    <li>• Clientes mais educados</li>
                    <li>• Menos cancelamentos</li>
                    <li>• Mais recompra</li>
                    <li>• Maior volume por CPF/CNPJ</li>
                    <li>• Crescimento em profundidade, não só em volume</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="secao-card"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="secao-header">
                <div className="secao-number">4</div>
                <h3 className="secao-title">Ecossistema de indicação e rede</h3>
              </div>
              <div className="secao-content">
                <p className="secao-description">
                  A Prospere construiu um modelo onde:
                </p>
                <div className="ecossistema-flow">
                  <div className="flow-item">Eventos</div>
                  <div className="flow-arrow">→</div>
                  <div className="flow-item">Esporte</div>
                  <div className="flow-arrow">→</div>
                  <div className="flow-item">Comunidade</div>
                  <div className="flow-arrow">→</div>
                  <div className="flow-item">Relacionamentos</div>
                  <div className="flow-arrow">→</div>
                  <div className="flow-item">Indicações</div>
                  <div className="flow-arrow">→</div>
                  <div className="flow-item">Consórcios</div>
                  <div className="flow-arrow">→</div>
                  <div className="flow-item">Patrimônio</div>
                </div>
                <div className="multiplicador-box">
                  <p>👉 Cada cliente vira um <strong>multiplicador.</strong></p>
                  <p>👉 Cada projeto vira um <strong>canal de vendas.</strong></p>
                </div>
                <div className="interesse-ancora">
                  <p className="interesse-title">Isso interessa diretamente à Âncora porque:</p>
                  <ul>
                    <li>✔️ Aumenta escala sem inflar custo comercial</li>
                    <li>✔️ Cria distribuição descentralizada</li>
                    <li>✔️ Forma novos representantes e líderes</li>
                    <li>✔️ Abre mercados regionais</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="secao-card"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="secao-header">
                <div className="secao-number">5</div>
                <h3 className="secao-title">Tecnologia que agrega valor à administradora</h3>
              </div>
              <div className="secao-content">
                <p className="secao-description">
                  Estamos desenvolvendo:
                </p>
                <div className="tecnologia-list">
                  <div className="tecnologia-item">• Portal exclusivo do cliente</div>
                  <div className="tecnologia-item">• Visualização de patrimônio</div>
                  <div className="tecnologia-item">• Simulações avançadas</div>
                  <div className="tecnologia-item">• Histórico de cotas</div>
                  <div className="tecnologia-item">• Ambiente de recompra e indicação</div>
                  <div className="tecnologia-item">• Organização de base patrimonial</div>
                </div>
                <div className="tecnologia-beneficios">
                  <p>Isso:</p>
                  <ul>
                    <li>✔️ Profissionaliza a jornada</li>
                    <li>✔️ Reduz atrito operacional</li>
                    <li>✔️ Aumenta retenção</li>
                    <li>✔️ Valoriza a administradora parceira</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="secao-card highlight"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <div className="secao-header">
                <div className="secao-number">6</div>
                <h3 className="secao-title">Prova de execução</h3>
              </div>
              <div className="secao-content">
                <p className="secao-description">
                  O modelo já gerou:
                </p>
                <div className="prova-grid">
                  <div className="prova-item">
                    <div className="prova-icon">💰</div>
                    <div className="prova-value">R$ 400 milhões</div>
                    <div className="prova-label">em consórcios em 2024</div>
                  </div>
                  <div className="prova-item">
                    <div className="prova-icon">🚀</div>
                    <div className="prova-value">+R$ 250 milhões</div>
                    <div className="prova-label">em 2025 (em expansão)</div>
                  </div>
                  <div className="prova-item">
                    <div className="prova-icon">🎉</div>
                    <div className="prova-value">+3.000 pessoas</div>
                    <div className="prova-label">em eventos proprietários</div>
                  </div>
                </div>
                <p className="prova-message">
                  👉 Não é promessa. É modelo validado.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="secao-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <div className="secao-header">
                <div className="secao-number">7</div>
                <h3 className="secao-title">O que a Âncora ganha ao apostar na Prospere</h3>
              </div>
              <div className="secao-content">
                <div className="vantagens-grid">
                  {vantagens.map((vantagem, index) => (
                    <motion.div
                      key={vantagem.id}
                      className="vantagem-card"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <div className="vantagem-icon">{vantagem.icon}</div>
                      <div className="vantagem-text">{vantagem.title}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="secao-card vision"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              <div className="secao-header">
                <div className="secao-number">8</div>
                <h3 className="secao-title">Visão de futuro</h3>
              </div>
              <div className="secao-content">
                <p className="secao-description">
                  A Prospere quer ser:
                </p>
                <div className="visao-list">
                  <div className="visao-item">👉 O maior ecossistema de representantes de consórcio do Brasil</div>
                  <div className="visao-item">👉 Um polo de formação de clientes patrimoniais</div>
                  <div className="visao-item">👉 Uma plataforma de geração contínua de negócios para administradoras parceiras</div>
                </div>
                <div className="visao-quote">
                  <p className="quote-text">
                    "A Âncora não teria apenas um representante.
                    Teria um <strong>parceiro estratégico de crescimento.</strong>"
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PorQueAncora
