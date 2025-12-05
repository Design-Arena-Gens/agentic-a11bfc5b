'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei'
import { Suspense } from 'react'
import Model from './Model'
import Runway from './Runway'
import Lights from './Lights'

interface SceneProps {
  isRunwayMode: boolean
}

export default function Scene({ isRunwayMode }: SceneProps) {
  return (
    <Canvas shadows gl={{ antialias: true, alpha: false }}>
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 10, 50]} />

      <PerspectiveCamera makeDefault position={[0, 1.6, 5]} fov={50} />

      <Suspense fallback={null}>
        <Lights />
        <Runway />
        <Model isRunwayMode={isRunwayMode} />
        <Environment preset="studio" />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={3}
        maxDistance={15}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
        target={[0, 1, 0]}
      />
    </Canvas>
  )
}
