import { Suspense, useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import HeroScene from '../scenes/HeroScene.jsx'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%'

function ScrambleText({ text, trigger, delay = 0 }) {
  const [display, setDisplay] = useState('')
  const iterRef = useRef(0)

  useEffect(() => {
    if (!trigger) return
    let frame = 0
    const target = text
    const interval = setInterval(() => {
      setDisplay(
        target.split('').map((char, i) => {
          if (char === ' ') return ' '
          if (i < Math.floor(frame / 2)) return char
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        }).join('')
      )
      frame++
      if (frame > target.length * 2) clearInterval(interval)
    }, 35)
    return () => clearInterval(interval)
  }, [trigger, text])

  return <>{display || text.replace(/[^ ]/g, '_')}</>
}

export default function Hero() {
  const [mouseX, setMouseX] = useState(0)
  const [mouseY, setMouseY] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      setMouseX((e.clientX / window.innerWidth - 0.5))
      setMouseY((e.clientY / window.innerHeight - 0.5))
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      {/* 3D Canvas Background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Suspense fallback={null}>
          <HeroScene mouseX={mouseX} mouseY={mouseY} />
        </Suspense>
      </div>

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(3,5,8,0.8) 100%)',
        zIndex: 1, pointerEvents: 'none'
      }} />

      {/* Left glow column */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 1,
        background: 'linear-gradient(to bottom, transparent, #00d4ff33, transparent)',
        zIndex: 2
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        padding: 'clamp(6rem, 10vw, 8rem) clamp(1.5rem, 6vw, 5rem)',
        maxWidth: '900px'
      }}>

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 4.1, duration: 0.7 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            marginBottom: '1.5rem'
          }}
        >
          <div style={{ width: 40, height: 1, background: '#00d4ff' }} />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.68rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#00d4ff'
          }}>
            FREELANCE SOFTWARE ENGINEER
          </span>
          <div style={{
            width: 6, height: 6, borderRadius: '50%',
            background: '#00ff9d',
            animation: 'pulse 2s infinite',
            boxShadow: '0 0 10px #00ff9d'
          }} />
        </motion.div>

        {/* Main Title */}
        <div style={{ overflow: 'hidden', marginBottom: '0.5rem' }}>
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ delay: 4.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3.5rem, 10vw, 8.5rem)',
              lineHeight: 0.92,
              letterSpacing: '0.02em',
              color: '#e2e8f8'
            }}
          >
            ENGINEERING
          </motion.h1>
        </div>

        <div style={{ overflow: 'hidden', marginBottom: '0.5rem' }}>
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ delay: 4.35, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3.5rem, 10vw, 8.5rem)',
              lineHeight: 0.92,
              letterSpacing: '0.02em',
              background: 'linear-gradient(135deg, #00d4ff, #40e8ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
            }}
          >
            SCALABLE
          </motion.h1>
        </div>

        <div style={{ overflow: 'hidden', marginBottom: '2rem' }}>
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ delay: 4.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3.5rem, 10vw, 8.5rem)',
              lineHeight: 0.92,
              letterSpacing: '0.02em',
              color: '#e2e8f8'
            }}
          >
            SYSTEMS
          </motion.h1>
        </div>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.7, duration: 0.8 }}
          style={{
            fontFamily: "'Oxanium', sans-serif",
            fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
            color: 'rgba(122, 138, 170, 0.9)',
            maxWidth: '500px',
            lineHeight: 1.7,
            marginBottom: '2.5rem'
          }}
        >
          Backend architecture · Microservices · React · React Native · DevOps
          <br />
          From API design to cloud deployment — end to end.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.9, duration: 0.8 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
        >
          <button
            className="btn-cta"
            onClick={() => scrollTo('#projects')}
            style={{ cursor: 'none', border: 'none' }}
          >
            View Projects
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
          <button
            className="btn-outline"
            onClick={() => scrollTo('#contact')}
            style={{ cursor: 'none', border: undefined }}
          >
            Hire Me
          </button>
          <a
            href="https://github.com/Balamurali03"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            GitHub
          </a>
        </motion.div>

        {/* Tech chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5.2 }}
          style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '3rem' }}
        >
          {['Java 21', 'Spring Boot', 'React.js', 'React Native', 'Docker', 'K8s', 'PostgreSQL', 'AWS'].map((tag, i) => (
            <span
              key={tag}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.62rem',
                letterSpacing: '0.1em',
                padding: '0.3rem 0.75rem',
                border: '1px solid rgba(0,212,255,0.15)',
                color: 'rgba(0,212,255,0.7)',
                background: 'rgba(0,212,255,0.04)'
              }}
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5.5 }}
        style={{
          position: 'absolute', bottom: '2.5rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          zIndex: 2
        }}
      >
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.55rem', letterSpacing: '0.3em',
          color: 'rgba(58, 68, 96, 0.8)', textTransform: 'uppercase'
        }}>
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, #00d4ff, transparent)' }}
        />
      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>
    </section>
  )
}
