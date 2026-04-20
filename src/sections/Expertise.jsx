import { useState } from 'react'
import { motion } from 'framer-motion'
import { CinematicTitle, SlideReveal, StaggerContainer, StaggerItem } from '../components/AnimatedText.jsx'

const SKILLS = [
  {
    id: 'java',
    icon: '☕',
    title: 'Java & Spring Boot',
    status: 'ACTIVE',
    desc: 'Production-grade Spring Boot 3.x applications with advanced security, caching, async processing, and clean layered architecture.',
    tags: ['Java 21', 'Spring Boot 3', 'Spring Security', 'AOP', 'JPA'],
    color: '#f89820'
  },
  {
    id: 'micro',
    icon: '🔗',
    title: 'Microservices',
    status: 'ACTIVE',
    desc: 'Distributed service design with API gateway patterns, event-driven communication, circuit breakers, and resilience engineering.',
    tags: ['Service Mesh', 'API Gateway', 'Event-Driven', 'Circuit Breaker'],
    color: '#00d4ff'
  },
  {
    id: 'react',
    icon: '⚛',
    title: 'React.js',
    status: 'ACTIVE',
    desc: 'Modern React 18 with hooks, Redux, TypeScript, performance optimization, and component libraries.',
    tags: ['React 18', 'Redux', 'TypeScript', 'Next.js'],
    color: '#61dafb'
  },
  {
    id: 'native',
    icon: '📱',
    title: 'React Native',
    status: 'ACTIVE',
    desc: 'Cross-platform iOS and Android apps with native performance, offline support, push notifications, and smooth UX.',
    tags: ['React Native', 'Expo', 'Navigation', 'Native APIs'],
    color: '#61dafb'
  },
  {
    id: 'devops',
    icon: '🚀',
    title: 'DevOps & CI/CD',
    status: 'ACTIVE',
    desc: 'End-to-end automation pipelines, Docker containerization, Kubernetes orchestration, and cloud infrastructure that deploys reliably.',
    tags: ['Docker', 'Kubernetes', 'GitHub Actions', 'AWS'],
    color: '#00ff9d'
  },
  {
    id: 'db',
    icon: '🗄',
    title: 'Databases',
    status: 'ACTIVE',
    desc: 'Schema design, query optimization, index tuning for PostgreSQL, MySQL, MongoDB, Redis, and DynamoDB at scale.',
    tags: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'DynamoDB'],
    color: '#c9a84c'
  },
  {
    id: 'api',
    icon: '🔌',
    title: 'API Design',
    status: 'ACTIVE',
    desc: 'REST API design with versioning, pagination, error handling, authentication, and full OpenAPI/Swagger documentation.',
    tags: ['REST', 'OpenAPI', 'JWT', 'OAuth2'],
    color: '#a855f7'
  },
  {
    id: 'cloud',
    icon: '☁',
    title: 'Cloud & Infrastructure',
    status: 'ACTIVE',
    desc: 'Infrastructure as code, auto-scaling, managed services, and secure cloud architectures on AWS, GCP, and Azure.',
    tags: ['AWS', 'GCP', 'Terraform', 'EKS', 'IAM'],
    color: '#ff6b35'
  }
]

function SkillCard({ skill, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      variants={{
        hidden: { y: 30, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
      }}
      whileHover={{ y: -4 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        background: hovered ? `rgba(${skill.color === '#00d4ff' ? '0,212,255' : '255,255,255'},0.04)` : 'rgba(255,255,255,0.02)',
        border: `1px solid ${hovered ? skill.color + '40' : 'rgba(255,255,255,0.06)'}`,
        padding: '1.5rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'none',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {/* Active indicator */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: `linear-gradient(90deg, ${skill.color}66, transparent)`,
        opacity: hovered ? 1 : 0.3,
        transition: 'opacity 0.3s'
      }} />

      {/* Status dot */}
      <div style={{
        position: 'absolute', top: '1rem', right: '1rem',
        display: 'flex', alignItems: 'center', gap: '0.4rem'
      }}>
        <div style={{
          width: 5, height: 5, borderRadius: '50%',
          background: skill.color,
          boxShadow: `0 0 8px ${skill.color}`,
          animation: 'pulse 2s infinite'
        }} />
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.55rem',
          letterSpacing: '0.12em',
          color: skill.color,
          opacity: 0.7
        }}>
          {skill.status}
        </span>
      </div>

      {/* Icon */}
      <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>{skill.icon}</div>

      {/* Title */}
      <div style={{
        fontFamily: "'Oxanium', sans-serif",
        fontWeight: 700,
        fontSize: '0.95rem',
        marginBottom: '0.5rem',
        color: hovered ? '#e2e8f8' : 'rgba(226,232,248,0.8)'
      }}>
        {skill.title}
      </div>

      {/* Desc */}
      <p style={{
        fontFamily: "'Oxanium', sans-serif",
        fontSize: '0.78rem',
        color: 'rgba(122, 138, 170, 0.8)',
        lineHeight: 1.65,
        marginBottom: '1rem'
      }}>
        {skill.desc}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
        {skill.tags.map(tag => (
          <span key={tag} style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.58rem',
            letterSpacing: '0.06em',
            padding: '0.18rem 0.5rem',
            background: `${skill.color}10`,
            border: `1px solid ${skill.color}25`,
            color: skill.color,
            opacity: 0.8
          }}>
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Expertise() {
  return (
    <section
      id="expertise"
      style={{
        padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 6vw, 5rem)',
        background: 'rgba(0,0,0,0.3)',
        position: 'relative'
      }}
    >
      {/* Top line */}
      <div className="chrome-line" style={{ marginBottom: '0' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', paddingTop: '3rem' }}>
        <SlideReveal delay={0}>
          <div className="section-eyebrow">
            <span className="label-mono" style={{ color: '#00d4ff', letterSpacing: '0.25em' }}>
              CHAPTER 02 — SYSTEMS
            </span>
          </div>
        </SlideReveal>

        <div style={{ marginBottom: '2.5rem' }}>
          <CinematicTitle
            text="Systems"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95,
              color: 'rgba(226,232,248,0.35)'
            }}
            delay={0.1}
          />
          <CinematicTitle
            text="Activating"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95
            }}
            delay={0.2}
          />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } }
          }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
            gap: '1px',
            background: 'rgba(255,255,255,0.04)'
          }}
        >
          {SKILLS.map((skill, i) => (
            <SkillCard key={skill.id} skill={skill} index={i} />
          ))}
        </motion.div>
      </div>

      <div className="chrome-line" style={{ marginTop: '3rem' }} />

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  )
}
