import React, { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './ResultadosComprovados.css'

interface CounterProps {
  end: number
  duration?: number
  prefix?: string
  suffix?: string
  decimals?: number
}

const Counter: React.FC<CounterProps> = ({ end, duration = 2, prefix = '', suffix = '', decimals = 0 }) => {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number | null = null
    const startValue = 0

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      
      const currentCount = startValue + (end - startValue) * progress
      setCount(currentCount)
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, end, duration])

  return (
    <span ref={ref}>
      {prefix}{count.toFixed(decimals)}{suffix}
    </span>
  )
}

const ResultadosComprovados: React.FC = () => {
  return (
    <section id="resultados" className="resultados-section">
      <div className="container">
        <motion.div
          className="resultados-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Resultados Comprovados</h2>
          
          <div className="resultados-grid">
            <motion.div
              className="resultado-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="resultado-icon">📈</div>
              <div className="resultado-value">
                1<span className="bem-text">Bem</span>+
              </div>
              <div className="resultado-label">créditos concedidos</div>
            </motion.div>
            
            <motion.div
              className="resultado-card highlight"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="resultado-icon">👥</div>
              <div className="resultado-value">
                <Counter end={1000} suffix="+" decimals={0} />
              </div>
              <div className="resultado-label">clientes satisfeitos</div>
            </motion.div>
            
            <motion.div
              className="resultado-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="resultado-icon">🎯</div>
              <div className="resultado-value">
                <Counter end={15} suffix="+" decimals={0} />
              </div>
              <div className="resultado-label">anos de experiência</div>
            </motion.div>
            
            <motion.div
              className="resultado-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="resultado-icon">✅</div>
              <div className="resultado-value">100%</div>
              <div className="resultado-label">comprometimento</div>
            </motion.div>
          </div>
          
          <motion.div
            className="resultados-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <p>
              Na Prospere, somos especialistas em construir e aumentar patrimônio de forma personalizada. 
              Conectamos pessoas a oportunidades reais de investimento, crédito e realização.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ResultadosComprovados
