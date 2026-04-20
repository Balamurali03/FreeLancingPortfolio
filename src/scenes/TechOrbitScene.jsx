import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Html } from '@react-three/drei'
import * as THREE from 'three'

const TECH = [
  // Inner ring - fast
  { name: 'Java',       emoji: '☕', color: '#f89820', r: 2.8,  speed: 0.55, size: 0.28, startAngle: 0,    tilt: 0.1  },
  { name: 'Spring',     emoji: '🌱', color: '#6db33f', r: 2.8,  speed: 0.55, size: 0.24, startAngle: 3.14, tilt: 0.1  },
  // Second ring
  { name: 'React',      emoji: '⚛️', color: '#61dafb', r: 4.2,  speed: 0.38, size: 0.30, startAngle: 0.8,  tilt: 0.15 },
  { name: 'Docker',     emoji: '🐳', color: '#0db7ed', r: 4.2,  speed: 0.38, size: 0.22, startAngle: 4.0,  tilt: 0.15 },
  // Third ring
  { name: 'AWS',        emoji: '☁️', color: '#ff9900', r: 5.6,  speed: 0.27, size: 0.32, startAngle: 1.5,  tilt: 0.2  },
  { name: 'K8s',        emoji: '⎈',  color: '#326de6', r: 5.6,  speed: 0.27, size: 0.25, startAngle: 4.7,  tilt: 0.2  },
  // Fourth ring
  { name: 'Postgres',   emoji: '🐘', color: '#336791', r: 7.0,  speed: 0.18, size: 0.28, startAngle: 0.3,  tilt: 0.12 },
  { name: 'Redis',      emoji: '🔴', color: '#dc382d', r: 7.0,  speed: 0.18, size: 0.22, startAngle: 3.4,  tilt: 0.12 },
  { name: 'MongoDB',    emoji: '🍃', color: '#4db33d', r: 7.0,  speed: 0.18, size: 0.20, startAngle: 5.8,  tilt: 0.12 },
  // Outer ring
  { name: 'React Native', emoji: '📱', color: '#61dafb', r: 8.8, speed: 0.12, size: 0.26, startAngle: 2.0, tilt: 0.25 },
  { name: 'MySQL',      emoji: '🗄️', color: '#4479a1', r: 8.8,  speed: 0.12, size: 0.22, startAngle: 5.2,  tilt: 0.25 },
  { name: 'CI/CD',      emoji: '🔄', color: '#00d4ff', r: 8.8,  speed: 0.12, size: 0.20, startAngle: 0.6,  tilt: 0.25 },
]

const ORBIT_RINGS = [
  { r: 2.8,  tilt: 0.1  },
  { r: 4.2,  tilt: 0.15 },
  { r: 5.6,  tilt: 0.2  },
  { r: 7.0,  tilt: 0.12 },
  { r: 8.8,  tilt: 0.25 },
]

function OrbitRing({ r, tilt }) {
  const points = useMemo(() => {
    const pts = []
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(angle) * r, 0, Math.sin(angle) * r))
    }
    return pts
  }, [r])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    return geo
  }, [points])

  return (
    <group rotation={[tilt, 0, 0]}>
      <line geometry={geometry}>
        <lineBasicMaterial color="#0a2a3a" transparent opacity={0.5} />
      </line>
    </group>
  )
}

function Planet({ tech }) {
  const groupRef = useRef()
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime * tech.speed + tech.startAngle
    groupRef.current.position.x = Math.cos(t) * tech.r
    groupRef.current.position.z = Math.sin(t) * tech.r
    groupRef.current.position.y = Math.sin(t) * tech.r * Math.sin(tech.tilt)

    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01
      meshRef.current.rotation.x += 0.005
    }
  })

  const emissiveColor = new THREE.Color(tech.color)

  return (
    <group ref={groupRef}>
      {/* Sphere planet */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[tech.size, 16, 16]} />
        <meshStandardMaterial
          color={tech.color}
          emissive={emissiveColor}
          emissiveIntensity={hovered ? 0.8 : 0.35}
          metalness={0.4}
          roughness={0.5}
        />
      </mesh>

      {/* Glow halo */}
      <mesh scale={hovered ? 1.8 : 1.4}>
        <sphereGeometry args={[tech.size, 8, 8]} />
        <meshBasicMaterial color={tech.color} transparent opacity={hovered ? 0.12 : 0.06} side={THREE.BackSide} />
      </mesh>

      {/* Label via Html */}
      <Html
        center
        position={[0, tech.size + 0.35, 0]}
        style={{ pointerEvents: 'none' }}
        occlude={false}
      >
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1px',
          userSelect: 'none',
          transform: 'translateX(-50%)',
          whiteSpace: 'nowrap',
        }}>
          <div style={{ fontSize: '11px', lineHeight: 1 }}>{tech.emoji}</div>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '8px',
            letterSpacing: '0.08em',
            color: hovered ? '#ffffff' : tech.color,
            textShadow: `0 0 8px ${tech.color}`,
            opacity: hovered ? 1 : 0.85,
            fontWeight: 500,
          }}>
            {tech.name}
          </div>
        </div>
      </Html>
    </group>
  )
}

function Sun() {
  const meshRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y += 0.008
    meshRef.current.rotation.x += 0.003
    if (glowRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.05
      glowRef.current.scale.setScalar(pulse * 1.6)
    }
  })

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.2}
          metalness={0}
          roughness={0.2}
        />
      </mesh>
      {/* Outer glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.07} side={THREE.BackSide} />
      </mesh>
      {/* Inner glow ring */}
      <mesh scale={1.25}>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshBasicMaterial color="#40e8ff" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>
      {/* Center label */}
      <Html center position={[0, 1.1, 0]} style={{ pointerEvents: 'none' }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '9px',
          letterSpacing: '0.2em',
          color: '#00d4ff',
          textShadow: '0 0 12px #00d4ff',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          textAlign: 'center',
        }}>
          COSMO.CODER
        </div>
      </Html>
    </group>
  )
}

function AsteroidBelt() {
  const points = useMemo(() => {
    const positions = new Float32Array(300 * 3)
    for (let i = 0; i < 300; i++) {
      const angle = Math.random() * Math.PI * 2
      const r = 9.8 + (Math.random() - 0.5) * 0.8
      const y = (Math.random() - 0.5) * 0.3
      positions[i * 3]     = Math.cos(angle) * r
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = Math.sin(angle) * r
    }
    return positions
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={300} array={points} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#c9a84c" transparent opacity={0.4} sizeAttenuation />
    </points>
  )
}

export default function TechOrbitScene() {
  return (
    <Canvas
      camera={{ position: [0, 8, 16], fov: 48 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 0]} intensity={6} color="#00d4ff" decay={2} distance={25} />
      <pointLight position={[0, 10, 0]} intensity={2} color="#c9a84c" decay={2} distance={30} />

      <Stars radius={60} depth={30} count={800} factor={2} fade speed={0.15} />

      <Sun />

      {ORBIT_RINGS.map((ring, i) => (
        <OrbitRing key={i} r={ring.r} tilt={ring.tilt} />
      ))}

      {TECH.map((tech) => (
        <Planet key={tech.name} tech={tech} />
      ))}

      <AsteroidBelt />

      <fog attach="fog" args={['#030508', 18, 40]} />
    </Canvas>
  )
}
