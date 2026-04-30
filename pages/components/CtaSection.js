export default function CtaSection() {
  return (
    <section id="cta-section" style={{ padding: '6rem 2rem', textAlign: 'center', position: 'relative' }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: 600, height: 400, pointerEvents: 'none',
        background: 'radial-gradient(ellipse, rgba(74,140,63,0.15) 0%, transparent 70%)',
      }} />
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem,5vw,4rem)',
        fontWeight: 400, color: 'var(--text-dark)', marginBottom: '1.25rem',
        position: 'relative',
      }}>
        Start eating smarter today
      </h2>
      <p style={{
        fontSize: '1rem', color: 'var(--text-light)', maxWidth: 400,
        margin: '0 auto 2rem', lineHeight: 1.65,
      }}>
        Join thousands of families already using Olive to make healthier, confident grocery choices.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        {[
          { icon: '🍎', small: 'Download on the', big: 'App Store' },
          { icon: '▶', small: 'Get it on', big: 'Google Play' },
        ].map((b, i) => (
          <a key={i} href="#" style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            background: 'var(--green-dark)', color: 'white',
            padding: '0.75rem 1.5rem', borderRadius: 14, textDecoration: 'none',
            transition: 'background 0.2s, transform 0.15s',
          }}
            onMouseEnter={e => { (e.currentTarget).style.background = 'var(--green-mid)'; (e.currentTarget).style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { (e.currentTarget).style.background = 'var(--green-dark)'; (e.currentTarget).style.transform = 'translateY(0)' }}
          >
            <span style={{ fontSize: '1.5rem' }}>{b.icon}</span>
            <div>
              <span style={{ fontSize: '0.6rem', opacity: 0.7, display: 'block' }}>{b.small}</span>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, display: 'block' }}>{b.big}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}