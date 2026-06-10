import React, { useState, useEffect } from 'react'

export default function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{
      fontFamily: 'system-ui, sans-serif',
      background: '#0f0f0f',
      color: '#e5e5e5',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
    }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Hello from React</h1>
      <p style={{ color: '#666', fontSize: '1rem' }}>Deployed via Devre</p>
      <p style={{ fontFamily: 'monospace', fontSize: '1.4rem', color: '#818cf8', marginTop: '1rem' }}>
        {time}
      </p>
    </div>
  )
}
