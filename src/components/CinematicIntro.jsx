import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CinematicIntro({ onComplete }) {
  const [phase, setPhase] = useState(0) // 0=logo, 1=tagline, 2=exit

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1200)
    const t2 = setTimeout(() => setPhase(2), 2800)
    const t3 = setTimeout(() => onComplete?.(), 3800)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onComplete])

  return (
    <AnimatePresence>
      {phase < 2 && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed', inset: 0,
            background: '#030508',
            zIndex: 99999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
          }}
        >
          {/* Horizontal scan lines effect */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              top: '50%', left: 0, right: 0,
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #00d4ff, transparent)',
              transformOrigin: 'left'
            }}
          />

          {/* Corner brackets */}
          {[
            { top: 40, left: 40, rotate: '0deg' },
            { top: 40, right: 40, rotate: '90deg' },
            { bottom: 40, right: 40, rotate: '180deg' },
            { bottom: 40, left: 40, rotate: '270deg' },
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.4, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
              style={{
                position: 'absolute', ...pos,
                width: 30, height: 30,
                borderTop: '1px solid #00d4ff',
                borderLeft: '1px solid #00d4ff',
                transform: `rotate(${pos.rotate})`
              }}
            />
          ))}

          {/* Logo */}
          <div style={{ textAlign: 'center', position: 'relative' }}>
            <motion.div
              initial={{ opacity: 0, y: 20, letterSpacing: '0.8em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.12em' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(3rem, 10vw, 7rem)',
                color: '#e2e8f8',
                lineHeight: 1
              }}
            >
              BALAMURALI<span style={{ color: '#00d4ff' }}>.</span>R
            </motion.div>

            <AnimatePresence>
              {phase >= 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.7rem',
                    letterSpacing: '0.4em',
                    textTransform: 'uppercase',
                    color: '#00d4ff',
                    marginTop: '1rem'
                  }}
                >
                  COSMO CODER · FULL-STACK ENGINEER
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Loading bar */}
          <motion.div
            style={{
              position: 'absolute', bottom: 60,
              width: '200px', height: '1px',
              background: 'rgba(255,255,255,0.1)',
            }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.5, ease: 'linear' }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #00d4ff, #c9a84c)',
                transformOrigin: 'left'
              }}
            />
          </motion.div>

          {/* System text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 0.8 }}
            style={{
              position: 'absolute', bottom: 80,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.6rem',
              color: '#3a4460',
              letterSpacing: '0.15em'
            }}
          >
            INITIALIZING SYSTEM...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
