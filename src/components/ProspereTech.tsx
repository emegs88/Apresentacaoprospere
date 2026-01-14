import React from 'react'
import { motion } from 'framer-motion'
import './ProspereTech.css'

const ProspereTech: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const problemas = [
    'Simulações rasas',
    'Falta de visão patrimonial',
    'Controle manual de cotas contempladas',
    'Pouca transparência para o cliente',
    'Baixo uso de dados',
    'Ausência de histórico financeiro integrado'
  ]

  const solucoes = [
    { icon: '🧮', title: 'Simulador financeiro avançado' },
    { icon: '📊', title: 'Dashboard patrimonial do cliente' },
    { icon: '🏪', title: 'Plataforma de venda de cotas contempladas' },
    { icon: '⚙️', title: 'Painel administrativo e de auditoria' },
    { icon: '📜', title: 'Histórico de transações' },
    { icon: '📈', title: 'Indicadores de ROI, lucro e evolução patrimonial' }
  ]

  const simuladorFeatures = [
    'Comparativo: total pago x crédito final',
    'Simulação com INCC',
    'Simulação de venda de cotas',
    'Cálculo automático de ROI',
    'Ganho de capital',
    'Lucro líquido',
    'Tempo de imobilização',
    'Projeção patrimonial',
    'Cenários futuros',
    'Histórico de simulações'
  ]

  const cotasWorkflow = [
    'Cadastro de cotas',
    'Validação de dados',
    'Acompanhamento de status',
    'Registro de compradores e vendedores',
    'Funil de venda estruturado',
    'Controle de etapas',
    'Log de auditoria',
    'Rastreamento financeiro',
    'Marketplace interno'
  ]

  const portalFeatures = [
    'Minhas cotas',
    'Patrimônio acumulado',
    'Histórico de contemplações',
    'Evolução do crédito',
    'Vendas realizadas',
    'Simulações futuras',
    'Gráficos financeiros',
    'Documentos',
    'Central de indicações',
    'Prospere Vida'
  ]

  const adminFeatures = [
    'Gestão de cartas',
    'Controle de vendas',
    'Workflow de transações',
    'Logs de auditoria',
    'Status financeiros',
    'Gestão de compradores e vendedores',
    'Indicadores de volume',
    'Performance por vendedor',
    'Controle de compliance',
    'Base de dados estruturada'
  ]

  const beneficios = [
    { icon: '🚀', title: 'Escala real', desc: 'Automação de processos, menos dependência operacional, mais volume' },
    { icon: '💎', title: 'Retenção de clientes', desc: 'Cliente conectado ao portal, histórico e patrimônio' },
    { icon: '⭐', title: 'Valorização da administradora', desc: 'Mais transparência e melhor qualidade de cliente' },
    { icon: '🛡️', title: 'Redução de riscos', desc: 'Logs, etapas, validações e controle de documentos' },
    { icon: '💼', title: 'Criação de ativos digitais', desc: 'Base de clientes, dados patrimoniais e tecnologia proprietária' },
    { icon: '🎯', title: 'Diferencial competitivo', desc: 'A Prospere deixa de ser "vendedor" e se torna plataforma' }
  ]

  return (
    <section id="prospere-tech" className="prospere-tech-section">
      <div className="container">
        <motion.div
          className="prospere-tech-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Hero */}
          <motion.div
            className="tech-hero"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">Tecnologia Prospere</h2>
            <div className="tech-hero-image-container">
              <img
                src="/tech/hero/hero.jpg"
                alt="Tecnologia Prospere - Ecossistema digital"
                className="tech-hero-image"
                loading="eager"
              />
            </div>
            <h3 className="tech-hero-title">
              O primeiro ecossistema digital focado em <strong>simulação real, venda estruturada e acumulação patrimonial</strong> via consórcio.
            </h3>
            <p className="tech-hero-subtitle">Não é um simulador. É uma <strong>plataforma de decisão financeira</strong>.</p>
            <div className="tech-hero-buttons">
              <button className="btn btn-primary" onClick={() => scrollToSection('tecnologia')}>
                Ver Portal do Cliente
              </button>
              <button className="btn btn-secondary" onClick={() => scrollToSection('por-que-ancora')}>
                Tecnologia para Administradoras
              </button>
            </div>
          </motion.div>

          {/* Problema do Mercado */}
          <motion.div
            className="tech-section-card problema-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <div className="section-number">1</div>
              <h3 className="section-card-title">O Problema do Mercado</h3>
            </div>
            <div className="section-image-container">
              <img
                src="/tech/problema/problema.jpg"
                alt="Problemas do mercado de consórcio"
                className="section-image"
                loading="lazy"
              />
            </div>
            <p className="section-description">
              O mercado de consórcio hoje sofre com:
            </p>
            <div className="problemas-grid">
              {problemas.map((problema, index) => (
                <motion.div
                  key={index}
                  className="problema-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <span className="problema-icon">❌</span>
                  <span>{problema}</span>
                </motion.div>
              ))}
            </div>
            <div className="resultado-box">
              <p><strong>Resultado:</strong> Clientes sem visão de longo prazo, baixa recompra, dependência de vendedores e dificuldade de escala.</p>
            </div>
          </motion.div>

          {/* Solução Prospere */}
          <motion.div
            className="tech-section-card solucao-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <div className="section-number">2</div>
              <h3 className="section-card-title">A Solução Prospere</h3>
            </div>
            <div className="section-image-container">
              <img
                src="/tech/solucao/ecossistema.jpg"
                alt="Ecossistema tecnológico Prospere"
                className="section-image"
                loading="lazy"
              />
            </div>
            <p className="section-description">
              A Prospere está implantando um <strong>ecossistema tecnológico próprio</strong>, que conecta:
            </p>
            <div className="solucoes-grid">
              {solucoes.map((solucao, index) => (
                <motion.div
                  key={index}
                  className="solucao-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="solucao-icon">{solucao.icon}</div>
                  <div className="solucao-title">{solucao.title}</div>
                </motion.div>
              ))}
            </div>
            <p className="solucao-conclusion">Tudo integrado em um único ambiente.</p>
          </motion.div>

          {/* Simulador */}
          <motion.div
            className="tech-section-card simulador-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <div className="section-number">3</div>
              <h3 className="section-card-title">Simulador Prospere — O Coração do Sistema</h3>
            </div>
            <div className="section-image-container">
              <img
                src="/tech/simulador/dashboard.jpg"
                alt="Simulador financeiro avançado Prospere"
                className="section-image"
                loading="lazy"
              />
            </div>
            <p className="section-description">
              O simulador da Prospere vai além da parcela. Ele entrega:
            </p>
            <div className="features-list">
              {simuladorFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="feature-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <span className="check-icon">✔️</span>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
            <div className="conclusion-box">
              <p>👉 O cliente deixa de "comprar consórcio" e passa a <strong>analisar estratégia patrimonial</strong>.</p>
            </div>
          </motion.div>

          {/* Plataforma de Cotas */}
          <motion.div
            className="tech-section-card cotas-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <div className="section-number">4</div>
              <h3 className="section-card-title">Plataforma de Cotas Contempladas</h3>
            </div>
            <div className="section-image-container">
              <img
                src="/tech/cotas/cotas.jpg"
                alt="Plataforma de venda de cotas contempladas"
                className="section-image"
                loading="lazy"
              />
            </div>
            <p className="section-description">
              Ambiente exclusivo para:
            </p>
            <div className="cotas-workflow">
              {cotasWorkflow.map((item, index) => (
                <motion.div
                  key={index}
                  className="workflow-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <div className="workflow-number">{index + 1}</div>
                  <div className="workflow-text">{item}</div>
                </motion.div>
              ))}
            </div>
            <div className="workflow-stages">
              <div className="stage">Vendida</div>
              <div className="arrow">→</div>
              <div className="stage">Contato</div>
              <div className="arrow">→</div>
              <div className="stage">Pagamento</div>
              <div className="arrow">→</div>
              <div className="stage">Transferência</div>
              <div className="arrow">→</div>
              <div className="stage">Concluído</div>
            </div>
            <div className="conclusion-box">
              <p>👉 Profissionaliza, dá escala e gera confiança.</p>
            </div>
          </motion.div>

          {/* Portal do Cliente */}
          <motion.div
            className="tech-section-card portal-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <div className="section-number">5</div>
              <h3 className="section-card-title">Portal do Cliente — Visão de Patrimônio</h3>
            </div>
            <div className="section-image-container">
              <img
                src="/tech/portal/patrimonio.jpg"
                alt="Portal do cliente - Dashboard de patrimônio"
                className="section-image"
                loading="lazy"
              />
            </div>
            <p className="section-description">
              Área exclusiva onde o cliente visualiza:
            </p>
            <div className="portal-grid">
              {portalFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="portal-item"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <span className="portal-icon">📱</span>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
            <div className="conclusion-box">
              <p>👉 O cliente passa a ter uma <strong>plataforma de patrimônio</strong>, não apenas um boleto.</p>
            </div>
          </motion.div>

          {/* Painel Admin */}
          <motion.div
            className="tech-section-card admin-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <div className="section-number">6</div>
              <h3 className="section-card-title">Painel Administrativo</h3>
            </div>
            <div className="section-image-container">
              <img
                src="/tech/admin/indicadores.jpg"
                alt="Painel administrativo Prospere"
                className="section-image"
                loading="lazy"
              />
            </div>
            <p className="section-description">
              Painel interno da Prospere com:
            </p>
            <div className="admin-grid">
              {adminFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="admin-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <span className="admin-icon">⚙️</span>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
            <div className="conclusion-box">
              <p>👉 Isso transforma a Prospere em uma <strong>empresa orientada por dados</strong>.</p>
            </div>
          </motion.div>

          {/* Benefícios */}
          <motion.div
            className="tech-section-card beneficios-section highlight"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <div className="section-number">7</div>
              <h3 className="section-card-title">Por que uma Integração Exclusiva?</h3>
            </div>
            <div className="section-image-container">
              <img
                src="/tech/beneficios/beneficios.jpg"
                alt="Benefícios da tecnologia Prospere"
                className="section-image"
                loading="lazy"
              />
            </div>
            <div className="beneficios-grid">
              {beneficios.map((beneficio, index) => (
                <motion.div
                  key={index}
                  className="beneficio-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="beneficio-icon">{beneficio.icon}</div>
                  <div className="beneficio-title">{beneficio.title}</div>
                  <div className="beneficio-desc">{beneficio.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visão de Futuro */}
          <motion.div
            className="tech-section-card visao-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <div className="section-number">8</div>
              <h3 className="section-card-title">Visão de Futuro</h3>
            </div>
            <div className="section-image-container">
              <img
                src="/tech/visao/ecossistema-futuro.jpg"
                alt="Visão de futuro da tecnologia Prospere"
                className="section-image"
                loading="lazy"
              />
            </div>
            <p className="section-description">
              A tecnologia Prospere nasce para ser:
            </p>
            <div className="visao-list">
              <div className="visao-item">👉 A maior plataforma de simulação patrimonial via consórcio</div>
              <div className="visao-item">👉 Um marketplace estruturado de contempladas</div>
              <div className="visao-item">👉 Um hub de representantes</div>
              <div className="visao-item">👉 Uma base de dados patrimonial</div>
              <div className="visao-item">👉 Um sistema de análise de crédito e perfil</div>
              <div className="visao-item">👉 Um ecossistema financeiro completo</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProspereTech
