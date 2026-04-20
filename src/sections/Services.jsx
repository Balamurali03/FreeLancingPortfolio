import { useState } from 'react'
import { motion } from 'framer-motion'
import { CinematicTitle, SlideReveal } from '../components/AnimatedText.jsx'

const SERVICES = [
  { num: '01', title: 'Backend API Development', desc: 'REST APIs with Java and Spring Boot — performance, security, OpenAPI documentation.' },
  { num: '02', title: 'Microservices Architecture', desc: 'Service decomposition, API gateway, event-driven communication, distributed tracing.' },
  { num: '03', title: 'Full-Stack Web Development', desc: 'Spring Boot backends + React.js frontends — database schema to browser.' },
  { num: '04', title: 'React Native Apps', desc: 'Cross-platform iOS/Android apps with native performance and smooth UX.' },
  { num: '05', title: 'DevOps & CI/CD Automation', desc: 'Docker, Kubernetes, GitHub Actions, cloud infrastructure on AWS/GCP/Azure.' },
  { num: '06', title: 'Database Architecture', desc: 'Schema design, query optimization, index tuning for PostgreSQL, MongoDB, Redis, DynamoDB.' },
  { num: '07', title: 'System Modernization', desc: 'Migrating legacy monoliths to microservices, Java version upgrades, cloud-native migration.' },
  { num: '08', title: 'OSS Library Development', desc: 'Developer-first tooling and framework extensions published to Maven Central.' },
]

export default function Services() {
  const [hovered, setHovered] = useState(null)

  return (
    <section
      id="services"
      style={{
        padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 6vw, 5rem)',
        background: 'rgba(0,0,0,0.2)',
        position: 'relative'
      }}
    >
      <div className="chrome-line" />

      <div style={{ maxWidth: 1200, margin: '0 auto', paddingTop: '3rem' }}>
        <SlideReveal>
          <div className="section-eyebrow">
            <span className="label-mono" style={{ color: '#00d4ff', letterSpacing: '0.25em' }}>
              CHAPTER 04 — SERVICES
            </span>
          </div>
        </SlideReveal>

        <div style={{ marginBottom: '2.5rem' }}>
          <CinematicTitle
            text="What I"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95,
              color: 'rgba(226,232,248,0.35)'
            }}
            delay={0.1}
          />
          <CinematicTitle
            text="Deliver"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95
            }}
            delay={0.2}
          />
        </div>

        <div>
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr auto',
                gap: '1.5rem',
                alignItems: 'center',
                padding: '1.25rem 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                cursor: 'none',
                transition: 'all 0.3s'
              }}
            >
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.7rem',
                letterSpacing: '0.12em',
                color: hovered === i ? '#00d4ff' : 'rgba(58,68,96,0.7)',
                transition: 'color 0.3s'
              }}>
                {service.num}
              </span>
              <div>
                <div style={{
                  fontFamily: "'Oxanium', sans-serif",
                  fontWeight: 700,
                  fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
                  color: hovered === i ? '#e2e8f8' : 'rgba(226,232,248,0.75)',
                  marginBottom: '0.2rem',
                  transition: 'color 0.3s'
                }}>
                  {service.title}
                </div>
                <div style={{
                  fontFamily: "'Oxanium', sans-serif",
                  fontSize: '0.8rem',
                  color: 'rgba(122, 138, 170, 0.7)',
                  lineHeight: 1.5
                }}>
                  {service.desc}
                </div>
              </div>
              <motion.div
                animate={{ x: hovered === i ? 0 : -8, opacity: hovered === i ? 1 : 0 }}
                transition={{ duration: 0.2 }}
                style={{ color: '#00d4ff', fontSize: '1.2rem' }}
              >
                →
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="chrome-line" style={{ marginTop: '3rem' }} />
    </section>
  )
}
