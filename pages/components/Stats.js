'use client'
import { useEffect, useRef, useState } from 'react'

const stats = [
  { num: '100K+', label: 'Products analyzed' },
  { num: '8,000+', label: 'Healthy families' },
  { num: '4.9★', label: 'App Store rating' },
  { num: '99%', label: 'Scan accuracy' },
]

export default function Stats() {
  const ref = useRef (null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} id="stats" style={{
      padding: '4rem 2rem',
      background: 'var(--green-dark)',
      borderRadius: 28,
      margin: '0 2rem 6rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      flexWrap: 'wrap',
      gap: '2rem',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'opacity 0.7s ease, transform 0.7s ease',
    }}>
      {stats.map((s, i) => (
        <div key={i} style={{ textAlign: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '3rem',
            fontWeight: 400, color: 'white', display: 'block',
            lineHeight: 1, marginBottom: '0.4rem',
          }}>{s.num}</span>
          <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)' }}>{s.label}</span>
        </div>
      ))}
    </div>
  )
}