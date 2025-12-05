'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'

const Scene = dynamic(() => import('@/components/Scene'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#000',
      color: '#fff',
      fontSize: '1.5rem',
      letterSpacing: '0.2rem'
    }}>
      LOADING RUNWAY...
    </div>
  ),
})

export default function Home() {
  const [isRunwayMode, setIsRunwayMode] = useState(true)

  return (
    <>
      <div className="ui-overlay">
        <h1 className="title">Field Parka Collection</h1>
        <p className="subtitle">3D Fashion Showcase</p>
      </div>

      <Scene isRunwayMode={isRunwayMode} />

      <div className="controls">
        <button
          className={`btn ${isRunwayMode ? 'active' : ''}`}
          onClick={() => setIsRunwayMode(true)}
        >
          Runway Show
        </button>
        <button
          className={`btn ${!isRunwayMode ? 'active' : ''}`}
          onClick={() => setIsRunwayMode(false)}
        >
          Studio View
        </button>
      </div>
    </>
  )
}
