'use client'
import { useEffect, useRef } from 'react'

const steps = [
  { num: '1', title: 'Download the App', desc: 'Get Olive free on the App Store. Set up your profile and dietary preferences in under 2 minutes.' },
  { num: '2', title: 'Scan Any Product', desc: 'Point your phone at any barcode in the grocery store. Olive instantly retrieves the full ingredient list.' },
  { num: '3', title: 'Get Your Score', desc: 'Receive a 0–100 health score, AI insights from Oliver, and safe alternative recommendations.' },
]

export default function HowItWorks() {
  const ref = useRef (null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="how" ref={ref} style={{ padding: '6rem 2rem', maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
      <p style={{
        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em',
        textTransform: 'uppercase', color: 'var(--green-light)', marginBottom: '1rem',
      }}>How it works</p>

      <h2 className="reveal" style={{
        fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3.2rem)',
        fontWeight: 400, color: 'var(--text-dark)', lineHeight: 1.2,
      }}>
        Three steps to eating smarter
      </h2>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
        gap: '3rem', marginTop: '3.5rem',
      }} className="steps-grid">
        {steps.map((s, i) => (
          <div key={i} className="reveal" style={{
            textAlign: 'center',
            transitionDelay: `${i * 0.15}s`,
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: 'var(--green-pale)', color: 'var(--green-mid)',
              fontWeight: 700, fontSize: '1rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1rem',
              border: '2px solid rgba(74,140,63,0.2)',
            }}>{s.num}</div>
            <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>{s.title}</div>
            <div style={{ fontSize: '0.85rem', lineHeight: 1.65, color: 'var(--text-light)' }}>{s.desc}</div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) { .steps-grid { grid-template-columns: 1fr !important; gap: 2rem !important; } }
      `}</style>
    </section>
  )
}