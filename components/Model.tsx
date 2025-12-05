'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import Jacket from './garments/Jacket'
import Pants from './garments/Pants'
import Body from './garments/Body'

interface ModelProps {
  isRunwayMode: boolean
}

export default function Model({ isRunwayMode }: ModelProps) {
  const groupRef = useRef<Group>(null)
  const timeRef = useRef(0)

  useFrame((state, delta) => {
    if (!groupRef.current) return

    timeRef.current += delta

    if (isRunwayMode) {
      // Runway walk animation
      const walkSpeed = 0.8
      const walkCycle = Math.sin(timeRef.current * 3) * 0.03

      // Move forward and loop back
      const zPosition = ((timeRef.current * walkSpeed) % 20) - 10
      groupRef.current.position.z = zPosition

      // Subtle walk bob
      groupRef.current.position.y = Math.abs(Math.sin(timeRef.current * 6)) * 0.02

      // Keep facing forward
      groupRef.current.rotation.y = 0
    } else {
      // Studio mode - rotate slowly
      groupRef.current.position.z = 0
      groupRef.current.position.y = 0
      groupRef.current.rotation.y = timeRef.current * 0.3
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Body />
      <Jacket />
      <Pants />
    </group>
  )
}
