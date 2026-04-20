import { motion } from 'framer-motion'
import { CinematicTitle, SlideReveal } from '../components/AnimatedText.jsx'

const STEPS = [
  { num: '01', phase: 'Discovery', desc: 'Requirements, constraints, goals, and technical feasibility.' },
  { num: '02', phase: 'Architecture', desc: 'System design decisions, service boundaries, and data models.' },
  { num: '03', phase: 'Build', desc: 'Clean, tested, documented code with regular progress updates.' },
  { num: '04', phase: 'Test', desc: 'Unit, integration, and end-to-end testing for reliability.' },
  { num: '05', phase: 'Deploy', desc: 'CI/CD pipeline, monitoring, go-live, and handoff docs.' },
  { num: '06', phase: 'Optimize', desc: 'Performance tuning, load testing, and post-delivery support.' },
]

export default function Process() {
  return (
    <section
      id="process"
      style={{
        padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 6vw, 5rem)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.02), transparent 60%)',
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SlideReveal>
          <div className="section-eyebrow">
            <span className="label-mono" style={{ color: '#00d4ff', letterSpacing: '0.25em' }}>
              CHAPTER 05 — PROCESS
            </span>
          </div>
        </SlideReveal>

        <div style={{ marginBottom: '2.5rem' }}>
          <CinematicTitle
            text="Mission"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95,
              color: 'rgba(226,232,248,0.35)'
            }}
            delay={0.1}
          />
          <CinematicTitle
            text="Timeline"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95
            }}
            delay={0.2}
          />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
          gap: '1px',
          background: 'rgba(255,255,255,0.04)',
          position: 'relative'
        }}>
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ background: 'rgba(0,212,255,0.04)' }}
              style={{
                padding: '1.75rem 1.5rem',
                background: 'var(--bg2)',
                cursor: 'none',
                position: 'relative'
              }}
            >
              {/* Step accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, #00d4ff${Math.floor((i + 1) * 40).toString(16)}, transparent)`,
              }} />

              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '2.5rem',
                color: 'rgba(0,212,255,0.1)',
                lineHeight: 1,
                marginBottom: '0.4rem'
              }}>
                {step.num}
              </div>

              <div style={{
                fontFamily: "'Oxanium', sans-serif",
                fontWeight: 700,
                fontSize: '0.95rem',
                marginBottom: '0.5rem'
              }}>
                {step.phase}
              </div>

              <div style={{
                fontFamily: "'Oxanium', sans-serif",
                fontSize: '0.78rem',
                color: 'rgba(122,138,170,0.8)',
                lineHeight: 1.6
              }}>
                {step.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
