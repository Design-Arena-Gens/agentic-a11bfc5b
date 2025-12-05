'use client'

import { useRef } from 'react'
import { Mesh } from 'three'

export default function Body() {
  return (
    <group position={[0, 0, 0]}>
      {/* Head */}
      <mesh position={[0, 1.65, 0]} castShadow>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 1.48, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.12, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Torso */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <boxGeometry args={[0.35, 0.55, 0.22]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Hips */}
      <mesh position={[0, 0.82, 0]} castShadow>
        <boxGeometry args={[0.32, 0.15, 0.22]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Left Leg Upper */}
      <mesh position={[-0.09, 0.52, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.07, 0.45, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Right Leg Upper */}
      <mesh position={[0.09, 0.52, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.07, 0.45, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Left Leg Lower */}
      <mesh position={[-0.09, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.055, 0.3, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Right Leg Lower */}
      <mesh position={[0.09, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.055, 0.3, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Left Arm Upper */}
      <mesh position={[-0.24, 1.25, 0]} rotation={[0, 0, 0.15]} castShadow>
        <cylinderGeometry args={[0.055, 0.05, 0.35, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Right Arm Upper */}
      <mesh position={[0.24, 1.25, 0]} rotation={[0, 0, -0.15]} castShadow>
        <cylinderGeometry args={[0.055, 0.05, 0.35, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Left Arm Lower */}
      <mesh position={[-0.28, 0.92, 0]} rotation={[0, 0, 0.1]} castShadow>
        <cylinderGeometry args={[0.045, 0.04, 0.32, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Right Arm Lower */}
      <mesh position={[0.28, 0.92, 0]} rotation={[0, 0, -0.1]} castShadow>
        <cylinderGeometry args={[0.045, 0.04, 0.32, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Left Hand */}
      <mesh position={[-0.3, 0.73, 0]} castShadow>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Right Hand */}
      <mesh position={[0.3, 0.73, 0]} castShadow>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Left Foot */}
      <mesh position={[-0.09, 0.03, 0.03]} castShadow>
        <boxGeometry args={[0.09, 0.06, 0.14]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Right Foot */}
      <mesh position={[0.09, 0.03, 0.03]} castShadow>
        <boxGeometry args={[0.09, 0.06, 0.14]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.3} />
      </mesh>
    </group>
  )
}
