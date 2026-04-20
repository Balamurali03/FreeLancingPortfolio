import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CinematicTitle, SlideReveal } from '../components/AnimatedText.jsx'

const PROJECTS = [
  {
    id: 'authsentinel',
    num: '01',
    name: 'AuthSentinel',
    tagline: 'Annotation-driven security for Spring Boot 3.x',
    type: 'OPEN SOURCE · MAVEN CENTRAL',
    desc: 'A plug-and-play Spring Boot security framework that eliminates JWT boilerplate across microservices. Drop in the dependency, annotate controllers with @PublicEndpoint, @SecuredEndpoint, or @RoleAllowed — done. No SecurityFilterChain, no repeated JWT logic.',
    architecture: [
      'Multi-module Maven: annotations → core → autoconfigure → starter',
      'Strategy pattern auth chain: JWT Bearer, API Gateway, X.509 mTLS',
      'AOP enforcement via @Around aspects — zero framework coupling',
      '@ConditionalOnMissingBean throughout — fully overrideable'
    ],
    challenges: [
      'JWT duplication across 10+ microservice deployments',
      'Secret key synchronization in gateway-trust architecture',
      'GPG-signed artifact publishing pipeline with Maven Central'
    ],
    results: [
      { num: '~80%', label: 'reduction in security boilerplate per service' },
      { num: '3', label: 'auth strategies (JWT, Gateway, X.509)' },
      { num: '30s', label: 'from dependency to secured APIs' }
    ],
    stack: ['Java 21', 'Spring Boot 3.2', 'Spring Security', 'AOP/AspectJ', 'jjwt 0.11.5', 'GitHub Actions', 'Maven Central'],
    github: 'https://github.com/Balamurali03/auth-sentinel',
    maven: 'https://central.sonatype.com/artifact/io.github.balamurali03/auth-sentinel-starter',
    color: '#00d4ff',
  },
  {
    id: 'dynamo',
    num: '02',
    name: 'DynamoDB Auto Table',
    tagline: 'Zero-config DynamoDB table creation for Spring Boot',
    type: 'OPEN SOURCE · MAVEN CENTRAL',
    desc: 'Spring Boot AutoConfiguration that creates DynamoDB tables at startup by reading AWS Enhanced Client annotations. Your entity is the single source of truth — no YAML, no duplicate schema, no environment drift between dev/QA/prod.',
    architecture: [
      'ClassPathScanningCandidateComponentProvider scans @DynamoEntity across base packages',
      'Schema extractor introspects getters + fields for partition keys, GSIs at runtime',
      'Non-destructive: idempotent creation, zero schema mutation, zero credential handling',
      'Delegates to AWS SDK Default Credential Provider Chain for IAM compatibility'
    ],
    challenges: [
      'Environment drift between DynamoDB Local, QA, and AWS production',
      'GSI discovery from Enhanced Client annotation metadata at runtime',
      'Supporting PAY_PER_REQUEST and PROVISIONED billing modes per entity'
    ],
    results: [
      { num: '0', label: 'lines of YAML required for table config' },
      { num: '5 min', label: 'from dependency to auto-created tables' },
      { num: '100%', label: 'schema fidelity across all environments' }
    ],
    stack: ['Java 17+', 'Spring Boot 3.2', 'AWS SDK v2', 'DynamoDB Enhanced', 'DynamoDB Local', 'IAM/EC2/ECS'],
    github: 'https://github.com/Balamurali03/aws-dynamodb-auto-table',
    maven: 'https://central.sonatype.com/artifact/io.github.balamurali03/aws-dynamodb-auto-table',
    color: '#c9a84c',
  }
]

function ProjectDetail({ project }) {
  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Header */}
      <div style={{
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        paddingBottom: '1.5rem',
        marginBottom: '1.5rem'
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.62rem',
          letterSpacing: '0.2em',
          color: project.color,
          marginBottom: '0.75rem'
        }}>
          {project.type}
        </div>
        <h3 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(1.8rem, 4vw, 3rem)',
          letterSpacing: '0.04em',
          lineHeight: 1,
          marginBottom: '0.75rem',
          color: '#e2e8f8'
        }}>
          {project.name}
        </h3>
        <p style={{
          fontFamily: "'Oxanium', sans-serif",
          fontSize: '0.88rem',
          color: 'rgba(122, 138, 170, 0.9)',
          lineHeight: 1.7,
        }}>
          {project.desc}
        </p>
      </div>

      {/* Two columns — stack on mobile */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
        gap: '1.5rem',
        marginBottom: '1.5rem'
      }}>
        {/* Architecture */}
        <div>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.62rem',
            letterSpacing: '0.2em',
            color: 'rgba(58,68,96,0.9)',
            marginBottom: '0.75rem'
          }}>
            ARCHITECTURE
          </div>
          {project.architecture.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.6rem' }}>
              <div style={{
                width: 1, flexShrink: 0, marginTop: '0.4rem',
                background: project.color, opacity: 0.5,
                alignSelf: 'stretch'
              }} />
              <span style={{
                fontFamily: "'Oxanium', sans-serif",
                fontSize: '0.78rem',
                color: 'rgba(122, 138, 170, 0.8)',
                lineHeight: 1.6
              }}>{item}</span>
            </div>
          ))}
        </div>

        {/* Challenges */}
        <div>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.62rem',
            letterSpacing: '0.2em',
            color: 'rgba(58,68,96,0.9)',
            marginBottom: '0.75rem'
          }}>
            CHALLENGES SOLVED
          </div>
          {project.challenges.map((item, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderLeft: `2px solid ${project.color}40`,
              padding: '0.6rem 0.75rem',
              marginBottom: '0.5rem'
            }}>
              <span style={{
                fontFamily: "'Oxanium', sans-serif",
                fontSize: '0.78rem',
                color: 'rgba(122, 138, 170, 0.8)',
                lineHeight: 1.5
              }}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Metrics — 3 cols on desktop, 1 col on mobile */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0.75rem',
        marginBottom: '1.5rem',
        padding: '1.25rem',
        background: `${project.color}06`,
        border: `1px solid ${project.color}20`
      }}>
        {project.results.map((r, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              color: project.color,
              letterSpacing: '0.04em'
            }}>
              {r.num}
            </div>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.56rem',
              color: 'rgba(122,138,170,0.7)',
              letterSpacing: '0.06em',
              marginTop: '0.2rem',
              lineHeight: 1.4
            }}>
              {r.label}
            </div>
          </div>
        ))}
      </div>

      {/* Stack */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
        {project.stack.map(tag => (
          <span key={tag} style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.6rem',
            padding: '0.2rem 0.6rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: 'rgba(122, 138, 170, 0.8)'
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          style={{ fontSize: '0.78rem' }}
        >
          ⬡ GitHub
        </a>
        <a
          href={project.maven}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.7rem 1.5rem',
            fontFamily: "'Oxanium', sans-serif",
            fontSize: '0.78rem',
            fontWeight: 500,
            letterSpacing: '0.08em',
            color: project.color,
            background: `${project.color}10`,
            border: `1px solid ${project.color}30`,
            textDecoration: 'none',
            cursor: 'none',
            clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))'
          }}
        >
          📦 Maven Central
        </a>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [active, setActive] = useState(0)

  return (
    <section
      id="projects"
      style={{
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 6vw, 5rem)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* BG accent */}
      <div style={{
        position: 'absolute', left: 0, top: '20%',
        width: '40%', height: '60%',
        background: 'radial-gradient(ellipse at left, rgba(201,168,76,0.03), transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SlideReveal delay={0}>
          <div className="section-eyebrow">
            <span className="label-mono" style={{ color: '#c9a84c', letterSpacing: '0.25em' }}>
              CHAPTER 03 — PROJECTS
            </span>
          </div>
        </SlideReveal>

        <div style={{ marginBottom: '2.5rem' }}>
          <CinematicTitle
            text="Featured"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95,
              color: 'rgba(226,232,248,0.35)'
            }}
            delay={0.1}
          />
          <CinematicTitle
            text="Case Studies"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95
            }}
            delay={0.2}
          />
        </div>

        {/* Maven Central badge */}
        <SlideReveal delay={0.3}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
            padding: '0.6rem 1.25rem',
            background: 'rgba(201,168,76,0.08)',
            border: '1px solid rgba(201,168,76,0.2)',
            marginBottom: '2.5rem'
          }}>
            <div style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#00ff9d',
              boxShadow: '0 0 8px #00ff9d',
              animation: 'pulse 2s infinite'
            }} />
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.68rem',
              letterSpacing: '0.15em',
              color: '#c9a84c'
            }}>
              BOTH LIBRARIES LIVE ON MAVEN CENTRAL
            </span>
          </div>
        </SlideReveal>

        {/* ── Mobile: tabs on top, detail below ── */}
        <div className="projects-mobile-tabs">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              style={{
                flex: 1,
                padding: '0.85rem 1rem',
                background: active === i ? `${p.color}12` : 'rgba(255,255,255,0.02)',
                border: 'none',
                borderBottom: `2px solid ${active === i ? p.color : 'rgba(255,255,255,0.08)'}`,
                color: active === i ? '#e2e8f8' : '#7a8aaa',
                fontFamily: "'Oxanium', sans-serif",
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.58rem',
                color: active === i ? p.color : 'rgba(58,68,96,0.7)',
                display: 'block',
                letterSpacing: '0.15em',
                marginBottom: '0.2rem'
              }}>PROJECT {p.num}</span>
              {p.name}
            </button>
          ))}
        </div>

        {/* ── Desktop: sidebar + detail ── */}
        <div className="projects-desktop-layout">
          {/* Left: project selector */}
          <SlideReveal delay={0.2}>
            <div style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
              {PROJECTS.map((p, i) => (
                <motion.div
                  key={p.id}
                  onClick={() => setActive(i)}
                  whileHover={{ x: active === i ? 0 : 4 }}
                  style={{
                    padding: '1.5rem 2rem',
                    borderLeft: `2px solid ${active === i ? p.color : 'rgba(255,255,255,0.08)'}`,
                    background: active === i ? `${p.color}08` : 'transparent',
                    cursor: 'none',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.6rem',
                    letterSpacing: '0.2em',
                    color: active === i ? p.color : 'rgba(58,68,96,0.8)',
                    marginBottom: '0.4rem'
                  }}>
                    PROJECT {p.num}
                  </div>
                  <div style={{
                    fontFamily: "'Oxanium', sans-serif",
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: active === i ? '#e2e8f8' : '#7a8aaa',
                    marginBottom: '0.25rem'
                  }}>
                    {p.name}
                  </div>
                  <div style={{
                    fontFamily: "'Oxanium', sans-serif",
                    fontSize: '0.78rem',
                    color: active === i ? 'rgba(122,138,170,0.8)' : 'rgba(58,68,96,0.8)'
                  }}>
                    {p.tagline}
                  </div>
                </motion.div>
              ))}
            </div>
          </SlideReveal>

          {/* Right: detail */}
          <SlideReveal delay={0.3}>
            <div
              className="glass"
              style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}
            >
              <AnimatePresence mode="wait">
                <ProjectDetail key={PROJECTS[active].id} project={PROJECTS[active]} />
              </AnimatePresence>
            </div>
          </SlideReveal>
        </div>

        {/* ── Mobile detail panel ── */}
        <div className="projects-mobile-detail">
          <div
            className="glass"
            style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}
          >
            <AnimatePresence mode="wait">
              <ProjectDetail key={PROJECTS[active].id + '-mobile'} project={PROJECTS[active]} />
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; } 50% { opacity: 0.4; }
        }

        /* Desktop: side-by-side */
        .projects-desktop-layout {
          display: grid;
          grid-template-columns: clamp(200px, 25%, 280px) 1fr;
          gap: 2.5rem;
          align-items: start;
        }
        .projects-mobile-tabs  { display: none; }
        .projects-mobile-detail { display: none; }

        /* Mobile: tabs + stacked detail */
        @media (max-width: 700px) {
          .projects-desktop-layout { display: none !important; }
          .projects-mobile-tabs {
            display: flex;
            margin-bottom: 0;
            border: 1px solid rgba(255,255,255,0.06);
            border-bottom: none;
          }
          .projects-mobile-detail { display: block; }
        }
      `}</style>
    </section>
  )
}
