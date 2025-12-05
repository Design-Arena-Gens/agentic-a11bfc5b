'use client'

import { useMemo } from 'react'
import { MeshStandardMaterial } from 'three'
import * as THREE from 'three'

export default function Pants() {
  // Create pants fabric texture - matching military style
  const pantsTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 2048
    canvas.height = 2048
    const ctx = canvas.getContext('2d')!

    // Base color - slightly darker olive for pants
    ctx.fillStyle = '#3d4a2e'
    ctx.fillRect(0, 0, 2048, 2048)

    // Add fabric texture
    for (let i = 0; i < 2048; i += 4) {
      for (let j = 0; j < 2048; j += 4) {
        const brightness = Math.random() * 12 - 6
        const color = 61 + brightness
        ctx.fillStyle = `rgb(${color}, ${color + 13}, ${color - 15})`
        ctx.fillRect(i, j, 4, 4)
      }
    }

    // Add subtle wear patterns
    ctx.fillStyle = 'rgba(50, 60, 40, 0.1)'
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * 2048
      const y = Math.random() * 2048
      const radius = Math.random() * 100 + 50
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
      gradient.addColorStop(0, 'rgba(50, 60, 40, 0.15)')
      gradient.addColorStop(1, 'rgba(50, 60, 40, 0)')
      ctx.fillStyle = gradient
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    return texture
  }, [])

  const pantsNormalMap = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 1024
    const ctx = canvas.getContext('2d')!

    ctx.fillStyle = '#8080ff'
    ctx.fillRect(0, 0, 1024, 1024)

    for (let i = 0; i < 1024; i += 2) {
      for (let j = 0; j < 1024; j += 2) {
        const variation = Math.random() * 25 + 115
        ctx.fillStyle = `rgb(128, 128, ${variation})`
        ctx.fillRect(i, j, 2, 2)
      }
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    return texture
  }, [])

  const pantsMaterial = useMemo(() => {
    return new MeshStandardMaterial({
      map: pantsTexture,
      normalMap: pantsNormalMap,
      roughness: 0.88,
      metalness: 0.02,
      normalScale: new THREE.Vector2(0.4, 0.4),
    })
  }, [pantsTexture, pantsNormalMap])

  return (
    <group position={[0, 0, 0]}>
      {/* Waistband */}
      <mesh position={[0, 0.84, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.18, 0.17, 0.06, 32]} />
      </mesh>

      {/* Hip area */}
      <mesh position={[0, 0.75, 0]} castShadow material={pantsMaterial}>
        <boxGeometry args={[0.36, 0.15, 0.26]} />
      </mesh>

      {/* Left thigh upper */}
      <mesh position={[-0.11, 0.58, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.095, 0.088, 0.28, 16]} />
      </mesh>

      {/* Right thigh upper */}
      <mesh position={[0.11, 0.58, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.095, 0.088, 0.28, 16]} />
      </mesh>

      {/* Left thigh lower */}
      <mesh position={[-0.11, 0.38, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.088, 0.082, 0.22, 16]} />
      </mesh>

      {/* Right thigh lower */}
      <mesh position={[0.11, 0.38, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.088, 0.082, 0.22, 16]} />
      </mesh>

      {/* Left knee */}
      <mesh position={[-0.11, 0.26, 0]} castShadow material={pantsMaterial}>
        <sphereGeometry args={[0.085, 16, 16]} />
      </mesh>

      {/* Right knee */}
      <mesh position={[0.11, 0.26, 0]} castShadow material={pantsMaterial}>
        <sphereGeometry args={[0.085, 16, 16]} />
      </mesh>

      {/* Left calf upper */}
      <mesh position={[-0.11, 0.18, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.08, 0.075, 0.14, 16]} />
      </mesh>

      {/* Right calf upper */}
      <mesh position={[0.11, 0.18, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.08, 0.075, 0.14, 16]} />
      </mesh>

      {/* Left calf lower */}
      <mesh position={[-0.11, 0.08, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.075, 0.07, 0.12, 16]} />
      </mesh>

      {/* Right calf lower */}
      <mesh position={[0.11, 0.08, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.075, 0.07, 0.12, 16]} />
      </mesh>

      {/* Left cargo pocket */}
      <mesh position={[-0.165, 0.52, 0]} castShadow>
        <boxGeometry args={[0.025, 0.18, 0.12]} />
        <meshStandardMaterial
          color="#323e24"
          roughness={0.92}
          metalness={0.02}
        />
      </mesh>

      {/* Right cargo pocket */}
      <mesh position={[0.165, 0.52, 0]} castShadow>
        <boxGeometry args={[0.025, 0.18, 0.12]} />
        <meshStandardMaterial
          color="#323e24"
          roughness={0.92}
          metalness={0.02}
        />
      </mesh>

      {/* Left side pocket */}
      <mesh position={[-0.19, 0.72, 0.05]} castShadow>
        <boxGeometry args={[0.015, 0.12, 0.1]} />
        <meshStandardMaterial
          color="#323e24"
          roughness={0.92}
          metalness={0.02}
        />
      </mesh>

      {/* Right side pocket */}
      <mesh position={[0.19, 0.72, 0.05]} castShadow>
        <boxGeometry args={[0.015, 0.12, 0.1]} />
        <meshStandardMaterial
          color="#323e24"
          roughness={0.92}
          metalness={0.02}
        />
      </mesh>

      {/* Belt loops */}
      {[-0.15, -0.08, 0, 0.08, 0.15].map((x, i) => (
        <mesh key={`belt-loop-${i}`} position={[x, 0.87, 0.09]} castShadow>
          <boxGeometry args={[0.015, 0.04, 0.01]} />
          <meshStandardMaterial
            color="#2a3520"
            roughness={0.9}
            metalness={0.05}
          />
        </mesh>
      ))}

      {/* Zipper fly */}
      <mesh position={[0, 0.75, 0.131]} castShadow>
        <boxGeometry args={[0.015, 0.1, 0.008]} />
        <meshStandardMaterial
          color="#555555"
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Button */}
      <mesh position={[0, 0.84, 0.135]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.008, 16]} />
        <meshStandardMaterial
          color="#444444"
          roughness={0.4}
          metalness={0.7}
        />
      </mesh>

      {/* Knee reinforcement patches */}
      <mesh position={[-0.11, 0.26, 0.085]} castShadow>
        <boxGeometry args={[0.1, 0.12, 0.01]} />
        <meshStandardMaterial
          color="#323e24"
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>

      <mesh position={[0.11, 0.26, 0.085]} castShadow>
        <boxGeometry args={[0.1, 0.12, 0.01]} />
        <meshStandardMaterial
          color="#323e24"
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>

      {/* Back pockets */}
      <mesh position={[-0.08, 0.72, -0.132]} castShadow>
        <boxGeometry args={[0.08, 0.1, 0.01]} />
        <meshStandardMaterial
          color="#323e24"
          roughness={0.92}
          metalness={0.02}
        />
      </mesh>

      <mesh position={[0.08, 0.72, -0.132]} castShadow>
        <boxGeometry args={[0.08, 0.1, 0.01]} />
        <meshStandardMaterial
          color="#323e24"
          roughness={0.92}
          metalness={0.02}
        />
      </mesh>

      {/* Ankle cuffs */}
      <mesh position={[-0.11, 0.02, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.072, 0.068, 0.03, 16]} />
      </mesh>

      <mesh position={[0.11, 0.02, 0]} castShadow material={pantsMaterial}>
        <cylinderGeometry args={[0.072, 0.068, 0.03, 16]} />
      </mesh>

      {/* Drawstring at ankles */}
      <mesh position={[-0.11, 0.02, 0.07]} castShadow>
        <torusGeometry args={[0.068, 0.005, 8, 16]} />
        <meshStandardMaterial
          color="#2a2a2a"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      <mesh position={[0.11, 0.02, 0.07]} castShadow>
        <torusGeometry args={[0.068, 0.005, 8, 16]} />
        <meshStandardMaterial
          color="#2a2a2a"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>
    </group>
  )
}
