'use client'

import { useRef, useMemo } from 'react'
import { Mesh, MeshStandardMaterial } from 'three'
import * as THREE from 'three'

export default function Jacket() {
  // Create procedural fabric texture
  const fabricTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 2048
    canvas.height = 2048
    const ctx = canvas.getContext('2d')!

    // Base fabric color - military olive green
    ctx.fillStyle = '#4a5c3a'
    ctx.fillRect(0, 0, 2048, 2048)

    // Add fabric weave pattern
    for (let i = 0; i < 2048; i += 4) {
      for (let j = 0; j < 2048; j += 4) {
        const brightness = Math.random() * 15 - 7
        const color = 74 + brightness
        ctx.fillStyle = `rgb(${color}, ${color + 18}, ${color - 10})`
        ctx.fillRect(i, j, 4, 4)
      }
    }

    // Add subtle seam lines
    ctx.strokeStyle = 'rgba(40, 50, 30, 0.5)'
    ctx.lineWidth = 2
    for (let i = 0; i < 10; i++) {
      ctx.beginPath()
      ctx.moveTo(Math.random() * 2048, 0)
      ctx.lineTo(Math.random() * 2048, 2048)
      ctx.stroke()
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    return texture
  }, [])

  // Create normal map for fabric depth
  const normalMap = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 1024
    const ctx = canvas.getContext('2d')!

    ctx.fillStyle = '#8080ff'
    ctx.fillRect(0, 0, 1024, 1024)

    for (let i = 0; i < 1024; i += 2) {
      for (let j = 0; j < 1024; j += 2) {
        const variation = Math.random() * 30 + 113
        ctx.fillStyle = `rgb(128, 128, ${variation})`
        ctx.fillRect(i, j, 2, 2)
      }
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    return texture
  }, [])

  const jacketMaterial = useMemo(() => {
    return new MeshStandardMaterial({
      map: fabricTexture,
      normalMap: normalMap,
      roughness: 0.85,
      metalness: 0.05,
      normalScale: new THREE.Vector2(0.5, 0.5),
    })
  }, [fabricTexture, normalMap])

  return (
    <group position={[0, 0, 0]}>
      {/* Main body of jacket */}
      <mesh position={[0, 1.18, 0]} castShadow material={jacketMaterial}>
        <boxGeometry args={[0.48, 0.65, 0.28]} />
      </mesh>

      {/* Collar */}
      <mesh position={[0, 1.48, 0.02]} castShadow material={jacketMaterial}>
        <boxGeometry args={[0.22, 0.08, 0.12]} />
      </mesh>

      {/* Left shoulder padding */}
      <mesh position={[-0.2, 1.42, 0]} castShadow material={jacketMaterial}>
        <boxGeometry args={[0.12, 0.08, 0.28]} />
      </mesh>

      {/* Right shoulder padding */}
      <mesh position={[0.2, 1.42, 0]} castShadow material={jacketMaterial}>
        <boxGeometry args={[0.12, 0.08, 0.28]} />
      </mesh>

      {/* Left sleeve upper */}
      <mesh position={[-0.3, 1.25, 0]} rotation={[0, 0, 0.15]} castShadow material={jacketMaterial}>
        <cylinderGeometry args={[0.075, 0.068, 0.38, 16]} />
      </mesh>

      {/* Right sleeve upper */}
      <mesh position={[0.3, 1.25, 0]} rotation={[0, 0, -0.15]} castShadow material={jacketMaterial}>
        <cylinderGeometry args={[0.075, 0.068, 0.38, 16]} />
      </mesh>

      {/* Left sleeve lower */}
      <mesh position={[-0.34, 0.92, 0]} rotation={[0, 0, 0.1]} castShadow material={jacketMaterial}>
        <cylinderGeometry args={[0.065, 0.06, 0.35, 16]} />
      </mesh>

      {/* Right sleeve lower */}
      <mesh position={[0.34, 0.92, 0]} rotation={[0, 0, -0.1]} castShadow material={jacketMaterial}>
        <cylinderGeometry args={[0.065, 0.06, 0.35, 16]} />
      </mesh>

      {/* Left cuff */}
      <mesh position={[-0.36, 0.73, 0]} rotation={[0, 0, 0.1]} castShadow material={jacketMaterial}>
        <cylinderGeometry args={[0.062, 0.058, 0.08, 16]} />
      </mesh>

      {/* Right cuff */}
      <mesh position={[0.36, 0.73, 0]} rotation={[0, 0, -0.1]} castShadow material={jacketMaterial}>
        <cylinderGeometry args={[0.062, 0.058, 0.08, 16]} />
      </mesh>

      {/* Left chest pocket */}
      <mesh position={[-0.12, 1.28, 0.145]} castShadow>
        <boxGeometry args={[0.1, 0.12, 0.015]} />
        <meshStandardMaterial
          color="#3d4a2e"
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {/* Right chest pocket */}
      <mesh position={[0.12, 1.28, 0.145]} castShadow>
        <boxGeometry args={[0.1, 0.12, 0.015]} />
        <meshStandardMaterial
          color="#3d4a2e"
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {/* Left lower pocket */}
      <mesh position={[-0.15, 0.98, 0.145]} castShadow>
        <boxGeometry args={[0.12, 0.14, 0.015]} />
        <meshStandardMaterial
          color="#3d4a2e"
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {/* Right lower pocket */}
      <mesh position={[0.15, 0.98, 0.145]} castShadow>
        <boxGeometry args={[0.12, 0.14, 0.015]} />
        <meshStandardMaterial
          color="#3d4a2e"
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {/* Zipper */}
      <mesh position={[0, 1.18, 0.142]} castShadow>
        <boxGeometry args={[0.02, 0.6, 0.01]} />
        <meshStandardMaterial
          color="#666666"
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Zipper pull */}
      <mesh position={[0, 1.45, 0.15]} castShadow>
        <boxGeometry args={[0.025, 0.04, 0.015]} />
        <meshStandardMaterial
          color="#888888"
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Hood base */}
      <mesh position={[0, 1.52, -0.06]} castShadow material={jacketMaterial}>
        <boxGeometry args={[0.24, 0.1, 0.2]} />
      </mesh>

      {/* Hood top */}
      <mesh position={[0, 1.62, -0.02]} castShadow material={jacketMaterial}>
        <sphereGeometry args={[0.14, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>

      {/* Drawstring left */}
      <mesh position={[-0.08, 1.52, 0.04]} castShadow>
        <cylinderGeometry args={[0.008, 0.008, 0.15, 8]} />
        <meshStandardMaterial
          color="#2a2a2a"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Drawstring right */}
      <mesh position={[0.08, 1.52, 0.04]} castShadow>
        <cylinderGeometry args={[0.008, 0.008, 0.15, 8]} />
        <meshStandardMaterial
          color="#2a2a2a"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Velcro patches on sleeves */}
      <mesh position={[-0.3, 1.32, 0.08]} rotation={[0, 0, 0.15]} castShadow>
        <boxGeometry args={[0.08, 0.06, 0.01]} />
        <meshStandardMaterial
          color="#5a6a4a"
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>

      <mesh position={[0.3, 1.32, 0.08]} rotation={[0, 0, -0.15]} castShadow>
        <boxGeometry args={[0.08, 0.06, 0.01]} />
        <meshStandardMaterial
          color="#5a6a4a"
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>

      {/* Epaulettes */}
      <mesh position={[-0.2, 1.46, 0.05]} castShadow material={jacketMaterial}>
        <boxGeometry args={[0.1, 0.02, 0.15]} />
      </mesh>

      <mesh position={[0.2, 1.46, 0.05]} castShadow material={jacketMaterial}>
        <boxGeometry args={[0.1, 0.02, 0.15]} />
      </mesh>

      {/* Bottom hem */}
      <mesh position={[0, 0.85, 0]} castShadow material={jacketMaterial}>
        <cylinderGeometry args={[0.25, 0.24, 0.03, 32]} />
      </mesh>
    </group>
  )
}
