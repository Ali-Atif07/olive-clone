export default function PhoneMockup() {
  return (
    <div style={{
      width: '100%', display: 'flex', justifyContent: 'center',
      alignItems: 'flex-end', padding: '3rem 2rem 0',
      position: 'relative', zIndex: 2,
      opacity: 0, animation: 'fadeUp 0.9s ease 0.5s forwards',
    }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>

        {/* Left side card */}
        <div style={{
          width: 140, borderRadius: 16, overflow: 'hidden',
          background: 'white', boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
          marginBottom: 40, opacity: 0.55, filter: 'blur(2px)',
          transform: 'scale(0.95)', marginRight: -16, zIndex: 1,
        }}>
          <div style={{ height: 90, background: 'linear-gradient(135deg,#e8f5e3,#d4edca)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🥗</div>
          <div style={{ padding: '0.65rem' }}>
            <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: 2 }}>Organic Spinach</div>
            <div style={{ fontSize: '0.62rem', color: 'var(--green-light)', fontWeight: 600 }}>92/100 · Excellent</div>
          </div>
        </div>

        {/* Center phone */}
        <div style={{
          width: 280, background: 'white', borderRadius: 40,
          boxShadow: '0 0 0 8px #e8e8e8, 0 32px 80px rgba(0,0,0,0.15)',
          overflow: 'hidden', position: 'relative', zIndex: 3, flexShrink: 0,
          animation: 'floatPhone 4s ease-in-out infinite',
        }}>
          {/* Notch */}
          <div style={{
            width: 100, height: 26, background: '#111',
            borderRadius: '0 0 16px 16px', margin: '0 auto',
            display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
            paddingRight: 10, gap: 4,
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#333' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#1a1a2e' }} />
          </div>

          {/* Carousel thumbnails */}
          <div style={{
            display: 'flex', overflowX: 'auto', scrollbarWidth: 'none',
            padding: '12px 8px', gap: 6, background: '#fafafa',
          }}>
            {[
              { emoji: '🥐', active: false },
              { emoji: '🧀', active: false },
              { emoji: '🫒', active: true },
              { emoji: '🥛', active: false },
              { emoji: '🍪', active: false },
            ].map((t, i) => (
              <div key={i} style={{
                flexShrink: 0, width: 70, height: 60, borderRadius: 10,
                overflow: 'hidden', background: 'var(--green-soft)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem',
                border: t.active ? '2.5px solid var(--green-light)' : '2px solid transparent',
              }}>{t.emoji}</div>
            ))}
          </div>

          {/* Product card */}
          <div style={{ padding: '12px 14px 8px', background: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 10, flexShrink: 0,
                background: 'linear-gradient(135deg,#e8f5e3,#b7deb0)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem',
              }}>🫒</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-dark)', lineHeight: 1.3 }}>
                  Fig and Olive Crackers, Fig<br />and Olive
                </div>
                <div style={{ fontSize: '0.62rem', color: 'var(--text-light)', margin: '2px 0 4px' }}>Lesley Stowe</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.72rem', fontWeight: 700 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b', flexShrink: 0 }} />
                    <span>46/100</span>
                    <span style={{ fontSize: '0.58rem', fontWeight: 400, color: 'var(--text-light)' }}>Average</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['♡', '⋯'].map((icon, i) => (
                      <div key={i} style={{
                        width: 24, height: 24, borderRadius: '50%', border: '1px solid #e5e5e5',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.72rem', color: 'var(--text-light)',
                      }}>{icon}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Oliver Says */}
          <div style={{
            margin: '0 14px 14px',
            background: '#f8fdf6', borderRadius: 12,
            padding: '10px 12px', border: '1px solid rgba(74,140,63,0.1)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
              <div style={{
                width: 24, height: 24, borderRadius: '50%',
                background: 'var(--green-light)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem',
              }}>🫒</div>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-dark)' }}>Oliver Says</span>
            </div>
            <p style={{ fontSize: '0.6rem', lineHeight: 1.55, color: 'var(--text-mid)' }}>
              "This product's low score mainly comes from the processed sugars, like honey and brown sugar, which can be detrimental to health when consumed too frequently, especially for kids who are still developing. Additionally, there are several additives that aren't ideal for your goal of avoiding processed foods, making this a choice to consider more carefully."
            </p>
          </div>

          {/* Warning badge */}
          <div style={{
            margin: '0 14px 14px',
            background: '#fffbeb', borderRadius: 10,
            padding: '8px 10px', border: '1px solid rgba(245,158,11,0.2)',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <span style={{ fontSize: '0.75rem' }}>⚠️</span>
            <span style={{ fontSize: '0.6rem', color: '#92400e', fontWeight: 600 }}>Contains processed sugars & additives</span>
          </div>
        </div>

        {/* Right side card */}
        <div style={{
          width: 140, borderRadius: 16, overflow: 'hidden',
          background: 'white', boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
          marginBottom: 40, opacity: 0.55, filter: 'blur(2px)',
          transform: 'scale(0.95)', marginLeft: -16, zIndex: 1,
        }}>
          <div style={{ height: 90, background: 'linear-gradient(135deg,#fde8d8,#fbbf8a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🍊</div>
          <div style={{ padding: '0.65rem' }}>
            <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: 2 }}>Fresh Orange Juice</div>
            <div style={{ fontSize: '0.62rem', color: 'var(--green-light)', fontWeight: 600 }}>88/100 · Great</div>
          </div>
        </div>
      </div>
    </div>
  )
}