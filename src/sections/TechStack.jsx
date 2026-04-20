import { Suspense } from 'react'
import { motion } from 'framer-motion'
import { CinematicTitle, SlideReveal } from '../components/AnimatedText.jsx'
import TechOrbitScene from '../scenes/TechOrbitScene.jsx'

export default function TechStack() {
  return (
    <section
      id="stack"
      style={{
        padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 6vw, 5rem)',
        background: 'rgba(0,0,0,0.25)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="chrome-line" />

      <div style={{ maxWidth: 1200, margin: '0 auto', paddingTop: '3rem' }}>
        <SlideReveal>
          <div className="section-eyebrow">
            <span className="label-mono" style={{ color: '#00d4ff', letterSpacing: '0.25em' }}>
              CHAPTER 06 — ORBIT
            </span>
          </div>
        </SlideReveal>

        <div style={{ marginBottom: '1rem' }}>
          <CinematicTitle
            text="The"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95,
              color: 'rgba(226,232,248,0.35)'
            }}
            delay={0.1}
          />
          <CinematicTitle
            text="Stack"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95
            }}
            delay={0.2}
          />
        </div>

        {/* 3D orbit canvas */}
        <SlideReveal delay={0.3}>
          <div style={{
            height: 'clamp(380px, 55vh, 560px)',
            position: 'relative',
            border: '1px solid rgba(255,255,255,0.05)',
            background: 'rgba(0,0,0,0.4)'
          }}>
            <Suspense fallback={
              <div style={{
                height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem',
                color: 'rgba(58,68,96,0.8)', letterSpacing: '0.2em'
              }}>
                LOADING ORBIT SYSTEM...
              </div>
            }>
              <TechOrbitScene />
            </Suspense>

            {/* Corner labels */}
            <div style={{
              position: 'absolute', top: '1rem', left: '1rem',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.58rem', letterSpacing: '0.2em',
              color: 'rgba(58,68,96,0.6)'
            }}>
              TECH.ORBIT.SYSTEM
            </div>
            <div style={{
              position: 'absolute', bottom: '1rem', right: '1rem',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.58rem', letterSpacing: '0.2em',
              color: 'rgba(58,68,96,0.6)'
            }}>
              12 TECHNOLOGIES
            </div>
          </div>
        </SlideReveal>
      </div>

      <div className="chrome-line" style={{ marginTop: '3rem' }} />
    </section>
  )
}
