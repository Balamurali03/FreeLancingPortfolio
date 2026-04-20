import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, Stars } from '@react-three/drei'
import * as THREE from 'three'

const TECH = [
  { name: 'Java', color: '#f89820', r: 3.5, angle: 0, speed: 0.4, y: 0 },
  { name: 'Spring', color: '#6db33f', r: 3.5, angle: 1, speed: 0.4, y: 0.3 },
  { name: 'React', color: '#61dafb', r: 4.5, angle: 0.5, speed: 0.3, y: -0.2 },
  { name: 'Docker', color: '#0db7ed', r: 4.5, angle: 2, speed: 0.3, y: 0.5 },
  { name: 'K8s', color: '#326de6', r: 5.5, angle: 1.5, speed: 0.2, y: -0.4 },
  { name: 'Postgres', color: '#336791', r: 5.5, angle: 3, speed: 0.2, y: 0.2 },
  { name: 'Redis', color: '#dc382d', r: 6.2, angle: 0.8, speed: 0.15, y: 0.1 },
  { name: 'MongoDB', color: '#4db33d', r: 6.2, angle: 4, speed: 0.15, y: -0.3 },
  { name: 'AWS', color: '#ff9900', r: 3, angle: 3.5, speed: 0.5, y: 0.4 },
  { name: 'CI/CD', color: '#00d4ff', r: 4, angle: 2.5, speed: 0.35, y: -0.1 },
  { name: 'MySQL', color: '#4479a1', r: 5, angle: 5, speed: 0.25, y: 0.3 },
  { name: 'Native', color: '#61dafb', r: 6.8, angle: 1.2, speed: 0.12, y: -0.2 },
]

function OrbitNode({ tech, time }) {
  const group = useRef()

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime * tech.speed + tech.angle
    group.current.position.x = Math.cos(t) * tech.r
    group.current.position.z = Math.sin(t) * tech.r
    group.current.position.y = tech.y + Math.sin(state.clock.elapsedTime * 0.5 + tech.angle) * 0.2
    group.current.rotation.y = -t
  })

  return (
    <group ref={group}>
      <mesh>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial
          color={tech.color}
          emissive={tech.color}
          emissiveIntensity={0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <Text
        fontSize={0.22}
        color={tech.color}
        anchorX="center"
        anchorY="middle"
        position={[0, 0.42, 0]}
       // font="https://fonts.gstatic.com/s/oxanium/v14/RrQPboN_4yJ0JmiMUW7sIGjd1IA.woff2"
      >
        {tech.name}
      </Text>
    </group>
  )
}

function OrbitRings() {
  const rings = [3, 4, 5, 6]
  return (
    <>
      {rings.map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r + 0.5, 0.005, 16, 100]} />
          <meshBasicMaterial color="#001a2e" transparent opacity={0.4} />
        </mesh>
      ))}
    </>
  )
}

function CenterCore() {
  const mesh = useRef()
  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.y = state.clock.elapsedTime * 0.5
    mesh.current.rotation.x = state.clock.elapsedTime * 0.3
  })

  return (
    <group>
      <mesh ref={mesh}>
        <dodecahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#003344"
          emissiveIntensity={0.8}
          metalness={1}
          roughness={0.05}
          wireframe
        />
      </mesh>
      <mesh scale={1.5}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.04} />
      </mesh>
    </group>
  )
}

export default function TechOrbitScene() {
  return (
    <Canvas
      camera={{ position: [0, 4, 12], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 5, 0]} intensity={3} color="#00d4ff" />
      <pointLight position={[0, -5, 0]} intensity={1.5} color="#c9a84c" />

      <Stars radius={50} depth={30} count={1000} factor={2} fade speed={0.2} />

      {TECH.map((tech, i) => <OrbitNode key={tech.name} tech={tech} />)}
      <OrbitRings />
      <CenterCore />

      <fog attach="fog" args={['#030508', 15, 30]} />
    </Canvas>
  )
}
