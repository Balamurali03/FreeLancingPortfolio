import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.05)',
      padding: '2.5rem clamp(1.5rem, 6vw, 5rem)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, #00d4ff33, #c9a84c33, transparent)',
          transformOrigin: 'left'
        }}
      />

      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '1.3rem',
            letterSpacing: '0.08em',
            marginBottom: '0.25rem'
          }}>
            BALAMURALI R <span style={{ color: '#00d4ff' }}>·</span> COSMOCODER
          </div>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.6rem',
            color: '#3a4460',
            letterSpacing: '0.12em'
          }}>
            © 2025 APACHE 2.0 LICENSE · BENGALURU, INDIA
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          {[
            { label: 'GitHub', href: 'https://github.com/Balamurali03' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/balamurali-r-69b5aa23b/' },
            { label: 'Maven Central', href: 'https://central.sonatype.com/namespace/io.github.balamurali03' },
            { label: 'Email', href: 'mailto:balamurali.rengan@gmail.com' },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.62rem',
                letterSpacing: '0.15em',
                color: '#3a4460',
                textDecoration: 'none',
                textTransform: 'uppercase',
                transition: 'color 0.2s',
                cursor: 'none'
              }}
              onMouseEnter={e => e.target.style.color = '#00d4ff'}
              onMouseLeave={e => e.target.style.color = '#3a4460'}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
