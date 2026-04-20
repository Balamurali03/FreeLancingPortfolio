import { motion } from 'framer-motion'
import { CinematicTitle, SlideReveal, StaggerContainer, StaggerItem } from '../components/AnimatedText.jsx'

const STATS = [
  { num: '2+', label: 'Maven Central Libraries' },
  { num: '5+', label: 'Years Engineering' },
  { num: '10+', label: 'Technologies Mastered' },
  { num: '∞', label: 'Commitment to Quality' },
]

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 6vw, 5rem)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background accent */}
      <div style={{
        position: 'absolute', right: 0, top: '10%',
        width: '40%', height: '80%',
        background: 'radial-gradient(ellipse at right, rgba(0,212,255,0.03), transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Eyebrow */}
        <SlideReveal delay={0}>
          <div className="section-eyebrow">
            <span className="label-mono" style={{ color: '#00d4ff', letterSpacing: '0.25em' }}>
              CHAPTER 01 — IDENTITY
            </span>
          </div>
        </SlideReveal>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 500px), 1fr))',
          gap: '5rem',
          alignItems: 'center'
        }}>
          {/* Left: Text */}
          <div>
            <div style={{ marginBottom: '2rem' }}>
              <CinematicTitle
                text="Architect of"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                  letterSpacing: '0.04em',
                  lineHeight: 0.95,
                  color: 'rgba(226,232,248,0.4)'
                }}
                delay={0.1}
              />
              <CinematicTitle
                text="Production Systems"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                  letterSpacing: '0.04em',
                  lineHeight: 0.95
                }}
                delay={0.2}
              />
            </div>

            <SlideReveal delay={0.3}>
              <p style={{
                fontFamily: "'Oxanium', sans-serif",
                fontSize: '0.95rem',
                color: 'rgba(122, 138, 170, 0.9)',
                lineHeight: 1.8,
                marginBottom: '1.25rem'
              }}>
                I'm <span style={{ color: '#e2e8f8', fontWeight: 600 }}>Balamurali R</span>, a freelance software engineer from Bengaluru building end-to-end systems that scale. My engineering philosophy starts with architecture — understanding the problem domain before writing a single line of code.
              </p>
            </SlideReveal>

            <SlideReveal delay={0.4}>
              <p style={{
                fontFamily: "'Oxanium', sans-serif",
                fontSize: '0.95rem',
                color: 'rgba(122, 138, 170, 0.9)',
                lineHeight: 1.8,
                marginBottom: '1.25rem'
              }}>
                Author of <span style={{ color: '#00d4ff' }}>AuthSentinel</span> and <span style={{ color: '#00d4ff' }}>aws-dynamodb-auto-table</span> — both live on <span style={{ color: '#c9a84c' }}>Maven Central</span>. I build developer-first tools and production-grade backends that teams ship confidently.
              </p>
            </SlideReveal>

            <SlideReveal delay={0.5}>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
                <a
                  href="https://github.com/Balamurali03"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/balamurali-r-69b5aa23b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  LinkedIn ↗
                </a>
              </div>
            </SlideReveal>
          </div>

          {/* Right: Stats card */}
          <div>
            <SlideReveal delay={0.2} direction="left">
              <div
                className="glass"
                style={{
                  padding: '2.5rem',
                  borderRadius: 0,
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Top accent line */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 1,
                  background: 'linear-gradient(90deg, #00d4ff, transparent)'
                }} />

                {/* Avatar */}
                <div style={{
                  width: 72, height: 72,
                  border: '1px solid rgba(0,212,255,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.5rem',
                  background: 'rgba(0,212,255,0.05)',
                  position: 'relative'
                }}>
                  <span style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '1.8rem',
                    color: '#00d4ff',
                    letterSpacing: '0.05em'
                  }}>BR</span>
                  <div style={{
                    position: 'absolute', bottom: -8, right: -8,
                    width: 16, height: 16,
                    background: '#00ff9d',
                    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)'
                  }} />
                </div>

                <div style={{
                  fontFamily: "'Oxanium', sans-serif",
                  fontWeight: 700, fontSize: '1.05rem',
                  marginBottom: '0.25rem'
                }}>
                  Balamurali R
                </div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.68rem',
                  color: '#7a8aaa',
                  letterSpacing: '0.1em',
                  marginBottom: '2rem'
                }}>
                  FULL-STACK & BACKEND ENGINEER · BENGALURU, INDIA
                </div>

                {/* Divider */}
                <div style={{
                  height: 1,
                  background: 'rgba(255,255,255,0.06)',
                  marginBottom: '2rem'
                }} />

                {/* Stats */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1.5rem'
                }}>
                  {STATS.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <div style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: '2.5rem',
                        background: 'linear-gradient(135deg, #00d4ff, #40e8ff)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        lineHeight: 1
                      }}>
                        {stat.num}
                      </div>
                      <div style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.62rem',
                        color: '#3a4460',
                        letterSpacing: '0.08em',
                        marginTop: '0.25rem'
                      }}>
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom accent */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, height: 1,
                  background: 'linear-gradient(90deg, transparent, #c9a84c)'
                }} />
              </div>
            </SlideReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
