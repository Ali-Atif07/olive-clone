'use client'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer style={{
      margin: '0 2rem 2rem',
      background: 'var(--green-dark)',
      borderRadius: 24,
      padding: '3rem 3.5rem 2rem',
      color: 'white',
    }}>
      {/* Top grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '2rem',
        paddingBottom: '2.5rem',
      }}>
        {/* Column 1 */}
        <div>
          <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '1.25rem', color: 'white' }}>
            Explore More Olive Tools
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {['Explore Foods', 'Allergy Scanner App', 'Gluten Free Scanner', 'Dairy Free App', 'Food Ingredient Checker'].map(item => (
              <li key={item}>
                <a href="#" style={{
                  fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)',
                  textDecoration: 'none', transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget).style.color = 'white'}
                onMouseLeave={e => (e.currentTarget).style.color = 'rgba(255,255,255,0.7)'}
                >{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '1.25rem', color: 'white' }}>
            About
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {['Blog', 'Email us', 'Contact us'].map(item => (
              <li key={item}>
                <a href="#" style={{
                  fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)',
                  textDecoration: 'none', transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget).style.color = 'white'}
                onMouseLeave={e => (e.currentTarget).style.color = 'rgba(255,255,255,0.7)'}
                >{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Logo + newsletter */}
        <div>
          <a href="#" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
            textDecoration: 'none', marginBottom: '0.75rem',
          }}>
            <span style={{
              width: 36, height: 36, background: 'var(--green-light)',
              borderRadius: '50%', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '1.1rem',
            }}>🫒</span>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: '1.6rem',
              fontWeight: 400, color: '#b5d97a', letterSpacing: '-0.5px',
            }}>live</span>
          </a>

          <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
            Get the latest lab testing data sent directly to your inbox.
          </p>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="email"
              placeholder="Enter Email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{
                flex: 1, padding: '0.65rem 1rem',
                borderRadius: 999, border: 'none',
                background: 'rgba(255,255,255,0.12)',
                color: 'white', fontSize: '0.82rem',
                outline: 'none',
              }}
            />
            <button style={{
              padding: '0.65rem 1.25rem', borderRadius: 999,
              border: 'none', background: 'white',
              color: 'var(--green-dark)', fontWeight: 700,
              fontSize: '0.82rem', cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => (e.currentTarget).style.opacity = '0.9'}
            onMouseLeave={e => (e.currentTarget).style.opacity = '1'}
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Divider + bottom row */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.15)',
        paddingTop: '1.5rem',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem',
      }}>
        <div style={{ display: 'flex', gap: '1.75rem', flexWrap: 'wrap' }}>
          {['Terms of Service', 'Privacy Policy', 'Refund Policy', 'Medical Consent', 'Sign in'].map(item => (
            <a key={item} href="#" style={{
              fontSize: '0.78rem', color: 'rgba(255,255,255,0.55)',
              textDecoration: 'none', transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget).style.color = 'white'}
            onMouseLeave={e => (e.currentTarget).style.color = 'rgba(255,255,255,0.55)'}
            >{item}</a>
          ))}
        </div>
        <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)' }}>© 2026 Olive Inc.</span>
      </div>
    </footer>
  )
}