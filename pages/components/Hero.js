import PhoneMockup from './PhoneMockup'

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      margin: '100px', border: '2px solid #ECF5EC' ,
      alignItems: 'center', paddingTop: '64px', position: 'relative', overflow: 'hidden',
    }}>
      {/* glow */}
      <div style={{
        position:'absolute', top:'10%', left:'50%', transform:'translateX(-50%)',
        width:800, height:600, pointerEvents:'none',
        background:'radial-gradient(ellipse, rgba(74,140,63,0.12) 0%, transparent 70%)',
      }} />

      <div style={{
        display:'flex', flexDirection:'column', alignItems:'center',
        padding:'4rem 2rem 2rem', textAlign:'center', position:'relative', zIndex:2,
      }}>
        {/* Social proof */}
        <div style={{
          display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'2rem',
          opacity:0, animation:'fadeUp 0.6s ease 0.1s forwards',
        }}>
          <div style={{ display:'flex' }}>
            {[
              { bg:'#fde8d8', color:'#c47340', letter:'S' },
              { bg:'#e8d8fd', color:'#7340c4', letter:'M' },
              { bg:'#d8fde8', color:'#40c473', letter:'A' },
            ].map((a, i) => (
              <div key={i} style={{
                width:32, height:32, borderRadius:'50%', border:'2px solid var(--green-bg)',
                background:a.bg, color:a.color, display:'flex', alignItems:'center',
                justifyContent:'center', fontSize:'0.7rem', fontWeight:600,
                marginLeft: i === 0 ? 0 : -8,
              }}>{a.letter}</div>
            ))}
            <div style={{
              width:32, height:32, borderRadius:'50%', border:'2px solid var(--green-bg)',
              background:'var(--green-soft)', color:'var(--green-mid)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'0.6rem', fontWeight:700, marginLeft:-8,
            }}>8k+</div>
          </div>
          <span style={{ fontSize:'0.82rem', color:'var(--text-mid)' }}>
            Trusted by thousands of healthy families
          </span>
        </div>

        <h1 style={{
          fontFamily:'var(--font-display)', fontSize:'clamp(3rem, 7vw, 5.5rem)',
          fontWeight:400, lineHeight:1.1, color:'var(--text-dark)',
          maxWidth:700, marginBottom:'1.25rem', letterSpacing:'-0.5px',
          opacity:0, animation:'fadeUp 0.7s ease 0.2s forwards',
        }}>
          The Safest Way to<br />Shop for Groceries
        </h1>

        <p style={{
          fontSize:'1rem', lineHeight:1.65, color:'var(--text-light)',
          maxWidth:420, marginBottom:'2rem', fontWeight:400,
          opacity:0, animation:'fadeUp 0.7s ease 0.3s forwards',
        }}>
          Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients
          from Your Family's Diet and Get Expert-Backed Food Insights
        </p>

        <div style={{
          display:'flex', alignItems:'center', gap:'1rem', flexWrap:'wrap',
          justifyContent:'center', opacity:0, animation:'fadeUp 0.7s ease 0.4s forwards',
        }}>
          <a href="#" style={{
            display:'flex', alignItems:'center', gap:'0.6rem',
            fontWeight:600, fontSize:'0.9rem', color:'white',
            background:'var(--green-dark)', textDecoration:'none',
            padding:'0.75rem 1.5rem', borderRadius:'999px',
            boxShadow:'0 4px 20px rgba(26,58,26,0.2)',
            transition:'all 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.background='var(--green-mid)' }}
          onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.background='var(--green-dark)' }}
          >
            🍎 Download for iOS
          </a>
          <a href="#" style={{
            fontWeight:500, fontSize:'0.9rem', color:'var(--text-dark)',
            textDecoration:'none', display:'flex', alignItems:'center', gap:'0.4rem',
            transition:'gap 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.gap='0.6rem'}
          onMouseLeave={e => e.currentTarget.style.gap='0.4rem'}
          >
            Join the Olive Community →
          </a>
        </div>
      </div>

      <PhoneMockup />
    </section>
  )
}