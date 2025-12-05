'use client'

import { useRef } from 'react'
import { Mesh } from 'three'

export default function Runway() {
  const runwayRef = useRef<Mesh>(null)

  return (
    <group>
      {/* Main runway floor */}
      <mesh
        ref={runwayRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[6, 30]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Runway edges - left */}
      <mesh position={[-3.05, 0.02, 0]} receiveShadow>
        <boxGeometry args={[0.1, 0.05, 30]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Runway edges - right */}
      <mesh position={[3.05, 0.02, 0]} receiveShadow>
        <boxGeometry args={[0.1, 0.05, 30]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Runway lights - left side */}
      {Array.from({ length: 15 }).map((_, i) => (
        <pointLight
          key={`light-left-${i}`}
          position={[-3.2, 0.1, -14 + i * 2]}
          intensity={8}
          distance={2}
          color="#ffffff"
        />
      ))}

      {/* Runway lights - right side */}
      {Array.from({ length: 15 }).map((_, i) => (
        <pointLight
          key={`light-right-${i}`}
          position={[3.2, 0.1, -14 + i * 2]}
          intensity={8}
          distance={2}
          color="#ffffff"
        />
      ))}

      {/* Background wall */}
      <mesh position={[0, 5, -15]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#0f0f0f" roughness={0.9} />
      </mesh>

      {/* Side walls */}
      <mesh position={[-10, 5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial color="#0f0f0f" roughness={0.9} />
      </mesh>

      <mesh position={[10, 5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial color="#0f0f0f" roughness={0.9} />
      </mesh>
    </group>
  )
}
