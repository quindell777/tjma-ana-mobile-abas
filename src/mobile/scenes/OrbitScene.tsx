import { Environment, Float, Lightformer } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { SceneProps } from '../Presence3D'
import { SceneCanvas, SPEED, themeColors } from './common'

/** m1 · Oceano — esfera perolada com três órbitas e satélites (um "átomo" de dados). */
function Orbits({ state, reduced }: SceneProps) {
  const C = useMemo(themeColors, [])
  const rings = useRef<THREE.Group[]>([])
  const core = useRef<THREE.MeshPhysicalMaterial>(null)
  const speed = useRef(1)
  const tilts: [number, number, number][] = [[1.2, 0, 0.3], [0.4, 0.9, -0.2], [-0.6, -0.5, 0.9]]
  useFrame(({ clock }, dt) => {
    speed.current += ((reduced ? 0 : SPEED[state]) - speed.current) * 0.06
    rings.current.forEach((g, i) => g && (g.rotation.z += dt * speed.current * (0.5 + i * 0.25)))
    if (core.current) core.current.emissiveIntensity = state === 'responding' ? 0.35 + Math.sin(clock.elapsedTime * 6) * 0.2 : state === 'thinking' ? 0.25 : 0.08
  })
  const colors = [C.b500, C.sky, C.indigo]
  return (
    <Float speed={reduced ? 0 : 1.4} floatIntensity={0.5} rotationIntensity={0.2}>
      <mesh>
        <sphereGeometry args={[0.9, 64, 64]} />
        <meshPhysicalMaterial ref={core} color={C.b400} emissive={C.b600} emissiveIntensity={0.08} roughness={0.15} metalness={0.2} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      {tilts.map((t, i) => (
        <group key={i} rotation={t}>
          <group ref={(g) => { if (g) rings.current[i] = g }}>
            <mesh>
              <torusGeometry args={[1.45 + i * 0.18, 0.012, 12, 160]} />
              <meshBasicMaterial color={colors[i]} transparent opacity={0.7} />
            </mesh>
            <mesh position={[1.45 + i * 0.18, 0, 0]}>
              <sphereGeometry args={[0.09 + i * 0.015, 24, 24]} />
              <meshStandardMaterial color={colors[i]} emissive={colors[i]} emissiveIntensity={0.6} />
            </mesh>
          </group>
        </group>
      ))}
    </Float>
  )
}

export default function OrbitScene(props: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0, 5.2], fov: 40 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[6, 2, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={2} position={[-4, 0, 2]} scale={3} color="#ffffff" />
      </Environment>
      <Orbits {...props} />
    </SceneCanvas>
  )
}
