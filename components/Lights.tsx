'use client'

export default function Lights() {
  return (
    <>
      {/* Key light - main light from front-right */}
      <spotLight
        position={[5, 8, 5]}
        angle={0.5}
        penumbra={0.5}
        intensity={150}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        color="#ffffff"
      />

      {/* Fill light - softer light from left */}
      <spotLight
        position={[-5, 6, 3]}
        angle={0.6}
        penumbra={0.7}
        intensity={80}
        color="#e8f4ff"
      />

      {/* Back light - rim lighting from behind */}
      <spotLight
        position={[0, 7, -5]}
        angle={0.4}
        penumbra={0.6}
        intensity={100}
        color="#fff5e8"
      />

      {/* Overhead studio lights */}
      <pointLight position={[0, 10, 0]} intensity={40} color="#ffffff" />
      <pointLight position={[3, 8, 2]} intensity={30} color="#ffeedd" />
      <pointLight position={[-3, 8, 2]} intensity={30} color="#ddeeff" />

      {/* Ambient fill */}
      <ambientLight intensity={0.3} />

      {/* Hemisphere light for natural gradient */}
      <hemisphereLight
        color="#ffffff"
        groundColor="#444444"
        intensity={0.5}
      />
    </>
  )
}
