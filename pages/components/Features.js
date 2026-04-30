'use client'
import { useEffect, useRef } from 'react'

const features = [
  { icon: '🔍', title: 'Instant Barcode Scan', desc: 'Point your camera at any barcode and get a full ingredient breakdown in under a second.' },
  { icon: '🧠', title: 'AI-Powered Analysis', desc: 'Oliver, our AI, cross-references thousands of studies to give you science-backed food scores.' },
  { icon: '🚨', title: 'Allergen Alerts', desc: 'Set custom dietary filters — gluten, dairy, nuts — and get instant red flags before you buy.' },
  { icon: '👨‍👩‍👧', title: 'Family Profiles', desc: 'Create separate profiles for each family member with tailored nutritional guidance.' },
  { icon: '📊', title: 'Nutrition Insights', desc: 'Track your family\'s nutritional trends over time with beautiful, easy-to-read dashboards.' },
  { icon: '🏪', title: 'Store Integration', desc: 'Connect with your favourite grocery stores to pre-screen your cart before checkout.' },
]

export default function Features() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" ref={ref} style={{ padding: '6rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
      <p style={{
        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em',
        textTransform: 'uppercase', color: 'var(--green-light)',
        marginBottom: '1rem', textAlign: 'center',
      }}>Features</p>

      <h2 className="reveal" style={{
        fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3.2rem)',
        fontWeight: 400, color: 'var(--text-dark)', textAlign: 'center',
        marginBottom: '3.5rem', maxWidth: 500, marginLeft: 'auto',
        marginRight: 'auto', lineHeight: 1.2,
      }}>
        Everything you need to eat better
      </h2>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem',
      }} className="features-grid">
        {features.map((f, i) => (
          <div key={i} className="reveal feature-card" style={{
            background: 'white', borderRadius: 20, padding: '2rem',
            border: '1px solid rgba(74,140,63,0.08)',
            transition: 'transform 0.25s, box-shadow 0.25s',
            transitionDelay: `${i * 0.08}s`,
          }}
            onMouseEnter={e => { (e.currentTarget).style.transform = 'translateY(-4px)'; (e.currentTarget ).style.boxShadow = '0 16px 40px rgba(26,58,26,0.08)' }}
            onMouseLeave={e => { (e.currentTarget ).style.transform = 'translateY(0)'; (e.currentTarget ).style.boxShadow = 'none' }}
          >
            <div style={{
              width: 48, height: 48, borderRadius: 12, background: 'var(--green-pale)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem', marginBottom: '1.25rem',
            }}>{f.icon}</div>
            <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>{f.title}</div>
            <div style={{ fontSize: '0.85rem', lineHeight: 1.65, color: 'var(--text-light)' }}>{f.desc}</div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) { .features-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 600px) { .features-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}