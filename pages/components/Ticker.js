export default function Ticker({ reverse = true }) {
  const items = [
    'Scan any barcode instantly',
    'AI-powered ingredient analysis',
    'Expert food insights',
    'Trusted by 8,000+ families',
    '100,000+ products analyzed',
    'Free to download on iOS',
    'No artificial preservatives',
    'Certified organic options',
    'Allergen alerts',
  ]

  const doubled = [...items, ...items]

  return (
    <div style={{
      width: '100%',
      background: 'var(--green-dark)',
      padding: '0.65rem 0',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
    }}>
      <div style={{
        display: 'inline-flex',
        animation: `ticker ${reverse ? '20s' : '25s'} linear infinite ${reverse ? 'reverse' : ''}`,
      }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            fontSize: '0.75rem', fontWeight: 500,
            color: 'rgba(255,255,255,0.75)', padding: '0 2rem',
          }}>
            <span style={{ width:4, height:4, borderRadius:'50%', background:'var(--green-light)', display:'inline-block' }} />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}