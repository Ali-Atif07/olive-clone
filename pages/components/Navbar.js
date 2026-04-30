'use client'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 2.5rem', height: '64px',
      background: 'rgba(240,247,236,0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(74,140,63,0.12)',
      boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
      transition: 'box-shadow 0.3s',
    }}>
      <a href="#" style={{ display:'flex', alignItems:'center', gap:'0.4rem',
        fontWeight:700, fontSize:'1.4rem', color:'var(--text-dark)', textDecoration:'none' }}>
        <span style={{ width:32, height:32, background:'var(--green-light)', borderRadius:'50%',
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem' }}>🫒</span>
        live
      </a>

      <ul style={{ display:'flex', alignItems:'center', gap:'0.25rem', listStyle:'none' }}>
        {['Solutions','Features','Pricing','Blog','Restaurants','Food'].map(item => (
          <li key={item}>
            <a href="#" style={{
              fontSize:'0.88rem', fontWeight:500, color:'var(--text-dark)',
              textDecoration:'none', padding:'0.4rem 0.85rem', borderRadius:'999px',
              display:'flex', alignItems:'center', gap:'0.3rem',
            }}
            onMouseEnter={e => e.currentTarget.style.background='rgba(74,140,63,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background='transparent'}
            >
              {item}
              {['Solutions','Blog','Food'].includes(item) && <span style={{fontSize:'0.65rem',opacity:0.6}}>▾</span>}
            </a>
          </li>
        ))}
      </ul>

      <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
        <a href="#" style={{ fontSize:'0.88rem', fontWeight:500, color:'var(--text-dark)', textDecoration:'none' }}>
          Sign in
        </a>
        <a href="#" style={{
          display:'flex', alignItems:'center', gap:'0.5rem',
          fontWeight:600, fontSize:'0.88rem', color:'white',
          background:'var(--green-dark)', textDecoration:'none',
          padding:'0.55rem 1.25rem', borderRadius:'999px',
          transition:'background 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.background='var(--green-mid)'}
        onMouseLeave={e => e.currentTarget.style.background='var(--green-dark)'}
        >
          Get Olive <span>→</span>
        </a>
      </div>
    </nav>
  )
}