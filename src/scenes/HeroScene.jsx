import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, Environment, Stars, Trail } from '@react-three/drei'
import * as THREE from 'three'

function Particles({ count = 600 }) {
  const mesh = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 30
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.y = state.clock.elapsedTime * 0.02
    mesh.current.rotation.x = state.clock.elapsedTime * 0.01
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#00d4ff" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

function GlassSphere({ position, scale = 1, speed = 1 }) {
  const mesh = useRef()

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.x = state.clock.elapsedTime * 0.3 * speed
    mesh.current.rotation.y = state.clock.elapsedTime * 0.5 * speed
  })

  return (
    <Float speed={2 * speed} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#004466"
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
          wireframe={false}
          transparent
          opacity={0.25}
        />
      </mesh>
      <mesh position={position} scale={scale * 1.01}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.12} />
      </mesh>
    </Float>
  )
}

function CoreOrb() {
  const mesh = useRef()
  const ring1 = useRef()
  const ring2 = useRef()

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.y = state.clock.elapsedTime * 0.4
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
    if (ring1.current) ring1.current.rotation.x = state.clock.elapsedTime * 0.8
    if (ring2.current) ring2.current.rotation.z = state.clock.elapsedTime * 0.5
  })

  return (
    <group position={[1.5, 0, 0]}>
      <mesh ref={mesh}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial
          color="#030a14"
          emissive="#001a33"
          emissiveIntensity={1}
          metalness={1}
          roughness={0.05}
        />
      </mesh>
      {/* Glow halo */}
      <mesh scale={1.3}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>
      {/* Orbit rings */}
      <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.4, 0.006, 16, 100]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.8, 0.004, 16, 100]} />
        <meshBasicMaterial color="#c9a84c" transparent opacity={0.25} />
      </mesh>
    </group>
  )
}

function GridPlane() {
  const mesh = useRef()
  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.position.z = (state.clock.elapsedTime * 0.3) % 2
  })

  return (
    <group position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <gridHelper args={[60, 60, '#001a33', '#001a33']} />
      <mesh ref={mesh} position={[0, 0, -10]}>
        <planeGeometry args={[60, 60]} />
        <meshBasicMaterial color="#000814" transparent opacity={0.9} />
      </mesh>
    </group>
  )
}

function CameraRig({ mouseX, mouseY }) {
  useFrame((state) => {
    state.camera.position.x += (mouseX * 2 - state.camera.position.x) * 0.02
    state.camera.position.y += (-mouseY * 1.5 - state.camera.position.y) * 0.02
    state.camera.lookAt(1.5, 0, 0)
  })
  return null
}

export default function HeroScene({ mouseX = 0, mouseY = 0 }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.1} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#00d4ff" />
      <pointLight position={[-5, -3, 3]} intensity={1.5} color="#c9a84c" />
      <pointLight position={[0, 3, -5]} intensity={1} color="#ffffff" />

      <Stars radius={80} depth={50} count={2000} factor={3} saturation={0} fade speed={0.3} />
      <Particles count={500} />
      <CoreOrb />

      <GlassSphere position={[-3.5, 1.2, -2]} scale={0.7} speed={0.6} />
      <GlassSphere position={[3.5, -1.5, -1]} scale={0.5} speed={0.9} />
      <GlassSphere position={[-1.5, -2, -3]} scale={0.4} speed={1.2} />
      <GlassSphere position={[4, 2, -4]} scale={0.35} speed={0.7} />

      <GridPlane />
      <CameraRig mouseX={mouseX} mouseY={mouseY} />
      <fog attach="fog" args={['#030508', 12, 30]} />
    </Canvas>
  )
}
