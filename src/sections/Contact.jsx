import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CinematicTitle, SlideReveal } from '../components/AnimatedText.jsx'

// EmailJS config — fill in your IDs
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // e.g. 'template_xyz456'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // e.g. 'user_XXXXXXXXXXXX'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' })

  // Dynamically load EmailJS SDK
  useEffect(() => {
    if (window.emailjs) return
    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js'
    script.async = true
    script.onload = () => window.emailjs.init(EMAILJS_PUBLIC_KEY)
    document.head.appendChild(script)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')

    try {
      // Make sure SDK is ready
      if (!window.emailjs) throw new Error('EmailJS not loaded')

      await window.emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:    form.name,
          from_email:   form.email,
          project_type: form.type || 'Not specified',
          message:      form.message,
          to_email:     'balamurali.rengan@gmail.com',
          reply_to:     form.email,
        }
      )

      setStatus('sent')
      setForm({ name: '', email: '', type: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '0.85rem 1rem',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: '#e2e8f8',
    fontFamily: "'Oxanium', sans-serif",
    fontSize: '0.9rem',
    outline: 'none',
    borderRadius: 0,
    cursor: 'none',
    transition: 'border-color 0.2s',
    appearance: 'none',
    WebkitAppearance: 'none',
  }

  const btnLabel = {
    idle:    'Send Inquiry →',
    sending: 'Sending...',
    sent:    '✓ Message Sent!',
    error:   '✕ Failed — Try Again',
  }

  const btnBg = {
    idle:    'linear-gradient(135deg, #00d4ff, #40e8ff)',
    sending: 'linear-gradient(135deg, #0095b3, #00b8cc)',
    sent:    'linear-gradient(135deg, #00ff9d, #00cc7a)',
    error:   'linear-gradient(135deg, #ff3d5a, #cc2040)',
  }

  return (
    <section
      id="contact"
      style={{
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 6vw, 5rem)',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      {/* Cinematic background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at bottom center, rgba(0,212,255,0.04) 0%, rgba(201,168,76,0.02) 40%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      {/* Horizontal beam */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, #00d4ff, #c9a84c, transparent)',
          transformOrigin: 'left'
        }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <SlideReveal>
          <div className="section-eyebrow">
            <span className="label-mono" style={{ color: '#00d4ff', letterSpacing: '0.25em' }}>
              FINAL SCENE — CONTACT
            </span>
          </div>
        </SlideReveal>

        <div style={{ marginBottom: '3rem' }}>
          <CinematicTitle
            text="Let's Build"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              lineHeight: 0.92,
              color: 'rgba(226,232,248,0.3)'
            }}
            delay={0.1}
          />
          <CinematicTitle
            text="Something"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              lineHeight: 0.92
            }}
            delay={0.2}
          />
          <CinematicTitle
            text="Remarkable"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              lineHeight: 0.92,
              background: 'linear-gradient(135deg, #00d4ff, #40e8ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
            delay={0.3}
          />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
          gap: '4rem',
          alignItems: 'start'
        }}>
          {/* Left: info */}
          <div>
            {/* Availability */}
            <SlideReveal delay={0.2}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.6rem 1.25rem',
                background: 'rgba(0,255,157,0.06)',
                border: '1px solid rgba(0,255,157,0.2)',
                marginBottom: '2.5rem'
              }}>
                <div style={{
                  width: 7, height: 7, borderRadius: '50%',
                  background: '#00ff9d',
                  boxShadow: '0 0 10px #00ff9d',
                  animation: 'pulse 2s infinite'
                }} />
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.68rem',
                  letterSpacing: '0.15em',
                  color: '#00ff9d'
                }}>
                  AVAILABLE FOR NEW PROJECTS
                </span>
              </div>
            </SlideReveal>

            <SlideReveal delay={0.3}>
              <p style={{
                fontFamily: "'Oxanium', sans-serif",
                fontSize: '0.95rem',
                color: 'rgba(122,138,170,0.9)',
                lineHeight: 1.8,
                marginBottom: '2.5rem',
                maxWidth: 420
              }}>
                Whether you need a microservices backend, a full-stack web app, a React Native mobile application, or a cloud DevOps setup — I'd love to hear about your project.
              </p>
            </SlideReveal>

            {/* Contact links */}
            <SlideReveal delay={0.4}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { icon: '✉', label: 'Email', value: 'balamurali.rengan@gmail.com', href: 'mailto:balamurali.rengan@gmail.com' },
                  { icon: '⬡', label: 'GitHub', value: 'github.com/Balamurali03', href: 'https://github.com/Balamurali03' },
                  { icon: '🔗', label: 'LinkedIn', value: 'linkedin.com/in/balamurali-r', href: 'https://www.linkedin.com/in/balamurali-r-69b5aa23b/' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center', gap: '1rem',
                      padding: '0.85rem 1rem',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      textDecoration: 'none',
                      transition: 'all 0.25s',
                      cursor: 'none',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'
                      e.currentTarget.style.background = 'rgba(0,212,255,0.04)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                      e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
                    }}
                  >
                    <span style={{ fontSize: '1.1rem', width: 28, textAlign: 'center' }}>{link.icon}</span>
                    <div>
                      <div style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.6rem',
                        color: '#3a4460',
                        letterSpacing: '0.15em',
                        marginBottom: '0.15rem'
                      }}>
                        {link.label}
                      </div>
                      <div style={{
                        fontFamily: "'Oxanium', sans-serif",
                        fontSize: '0.85rem',
                        color: 'rgba(122, 138, 170, 0.9)'
                      }}>
                        {link.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </SlideReveal>

            {/* Maven Central link */}
            <SlideReveal delay={0.5}>
              <div style={{
                marginTop: '2rem',
                padding: '1rem',
                background: 'rgba(201,168,76,0.05)',
                border: '1px solid rgba(201,168,76,0.15)'
              }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.6rem',
                  letterSpacing: '0.15em',
                  color: '#c9a84c',
                  marginBottom: '0.4rem'
                }}>
                  MAVEN CENTRAL
                </div>
                <a
                  href="https://central.sonatype.com/namespace/io.github.balamurali03"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "'Oxanium', sans-serif",
                    fontSize: '0.8rem',
                    color: 'rgba(201,168,76,0.8)',
                    textDecoration: 'none',
                    cursor: 'none'
                  }}
                >
                  central.sonatype.com/namespace/io.github.balamurali03 ↗
                </a>
              </div>
            </SlideReveal>
          </div>

          {/* Right: form */}
          <SlideReveal delay={0.3} direction="left">
            <form
              onSubmit={handleSubmit}
              style={{
                background: 'rgba(6,10,16,0.6)',
                border: '1px solid rgba(255,255,255,0.07)',
                backdropFilter: 'blur(20px)',
                padding: '2rem',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Top accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 1,
                background: 'linear-gradient(90deg, #00d4ff, #c9a84c, transparent)'
              }} />

              <div style={{
                fontFamily: "'Oxanium', sans-serif",
                fontWeight: 700, fontSize: '1rem',
                marginBottom: '0.25rem'
              }}>
                Send a Project Inquiry
              </div>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.62rem',
                color: '#3a4460',
                letterSpacing: '0.1em',
                marginBottom: '1.75rem'
              }}>
                RESPONSE WITHIN 24 HOURS
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.6rem', letterSpacing: '0.15em',
                    color: '#3a4460', marginBottom: '0.4rem'
                  }}>
                    NAME
                  </label>
                  <input
                    style={inputStyle}
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.6rem', letterSpacing: '0.15em',
                    color: '#3a4460', marginBottom: '0.4rem'
                  }}>
                    EMAIL
                  </label>
                  <input
                    style={inputStyle}
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.6rem', letterSpacing: '0.15em',
                    color: '#3a4460', marginBottom: '0.4rem'
                  }}>
                    PROJECT TYPE
                  </label>
                  <select
                    style={{ ...inputStyle, color: form.type ? '#e2e8f8' : '#3a4460' }}
                    value={form.type}
                    onChange={e => setForm({ ...form, type: e.target.value })}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  >
                    <option value="" disabled>Select a service...</option>
                    <option value="Backend API Development">Backend API Development</option>
                    <option value="Microservices Architecture">Microservices Architecture</option>
                    <option value="Full-Stack Web App">Full-Stack Web App</option>
                    <option value="React Native App">React Native App</option>
                    <option value="DevOps & Deployment">DevOps & Deployment</option>
                    <option value="Database Architecture">Database Architecture</option>
                    <option value="System Modernization">System Modernization</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.6rem', letterSpacing: '0.15em',
                    color: '#3a4460', marginBottom: '0.4rem'
                  }}>
                    MESSAGE
                  </label>
                  <textarea
                    style={{ ...inputStyle, minHeight: 120, resize: 'vertical' }}
                    placeholder="Tell me about your project, goals, and timeline..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-cta"
                  whileHover={{ scale: status === 'idle' ? 1.01 : 1 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    background: btnBg[status],
                    clipPath: 'none',
                    cursor: status === 'sending' ? 'wait' : 'none',
                    border: 'none',
                    opacity: status === 'sending' ? 0.7 : 1,
                    transition: 'background 0.3s, opacity 0.3s'
                  }}
                >
                  {status === 'sending' && (
                    <span style={{
                      display: 'inline-block',
                      width: 14, height: 14,
                      border: '2px solid rgba(0,0,0,0.3)',
                      borderTopColor: 'rgba(0,0,0,0.8)',
                      borderRadius: '50%',
                      animation: 'spin 0.7s linear infinite',
                      marginRight: '0.5rem'
                    }} />
                  )}
                  {btnLabel[status]}
                </motion.button>

                {status === 'error' && (
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.65rem',
                    color: '#ff3d5a',
                    letterSpacing: '0.05em',
                    textAlign: 'center',
                    marginTop: '-0.5rem'
                  }}>
                    Check your EmailJS credentials in Contact.jsx
                  </div>
                )}
              </div>
            </form>
          </SlideReveal>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.85); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        select option { background: #060a10; }
      `}</style>
    </section>
  )
}
