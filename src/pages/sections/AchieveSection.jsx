
// Large mature tree SVG
function AchieveIllustration() {
  return (
    <svg viewBox="0 0 420 500" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '420px' }}>
      {/* Moon / glow orb */}
      <circle cx="220" cy="200" r="155" fill="rgba(201,147,58,0.15)" />
      <circle cx="220" cy="200" r="110" fill="rgba(201,147,58,0.12)" />
      <circle cx="220" cy="200" r="72" fill="rgba(201,147,58,0.1)" />

      {/* Ground / hill silhouette */}
      <ellipse cx="210" cy="470" rx="180" ry="45" fill="rgba(255,255,255,0.05)" />
      <path d="M30 470 Q130 420 210 440 Q290 455 390 440 L390 500 L30 500 Z" fill="rgba(255,255,255,0.04)"/>

      {/* Thick trunk */}
      <path d="M200 440 Q194 380 196 300" stroke="rgba(200,160,80,0.5)" strokeWidth="16" strokeLinecap="round"/>
      <path d="M200 440 Q206 380 204 300" stroke="rgba(150,110,50,0.35)" strokeWidth="10" strokeLinecap="round"/>

      {/* Large trunk branches */}
      <path d="M200 370 Q162 340 130 320 Q160 350 200 365" fill="rgba(180,140,70,0.3)"/>
      <path d="M200 370 Q238 340 270 320 Q240 350 200 365" fill="rgba(180,140,70,0.25)"/>

      {/* Lower foliage clusters */}
      <ellipse cx="138" cy="295" rx="55" ry="42" fill="rgba(45,70,35,0.9)"/>
      <ellipse cx="155" cy="275" rx="48" ry="38" fill="rgba(55,85,40,0.85)"/>
      <ellipse cx="262" cy="290" rx="55" ry="42" fill="rgba(45,70,35,0.88)"/>
      <ellipse cx="248" cy="272" rx="48" ry="36" fill="rgba(55,85,40,0.82)"/>

      {/* Mid foliage */}
      <ellipse cx="155" cy="235" rx="60" ry="44" fill="rgba(50,78,38,0.9)"/>
      <ellipse cx="170" cy="215" rx="52" ry="38" fill="rgba(62,92,46,0.85)"/>
      <ellipse cx="255" cy="238" rx="58" ry="43" fill="rgba(48,75,36,0.88)"/>
      <ellipse cx="242" cy="218" rx="50" ry="36" fill="rgba(60,90,44,0.82)"/>

      {/* Upper foliage */}
      <ellipse cx="175" cy="190" rx="62" ry="46" fill="rgba(52,80,40,0.92)"/>
      <ellipse cx="192" cy="168" rx="55" ry="40" fill="rgba(65,95,48,0.86)"/>
      <ellipse cx="240" cy="192" rx="60" ry="45" fill="rgba(50,78,38,0.9)"/>
      <ellipse cx="228" cy="172" rx="52" ry="38" fill="rgba(62,92,46,0.84)"/>

      {/* Crown */}
      <ellipse cx="210" cy="148" rx="68" ry="52" fill="rgba(55,85,42,0.94)"/>
      <ellipse cx="210" cy="128" rx="58" ry="44" fill="rgba(68,100,52,0.88)"/>
      <ellipse cx="210" cy="112" rx="46" ry="36" fill="rgba(75,110,58,0.85)"/>

      {/* Birds in flight */}
      {[[320,185],[338,175],[356,168],[310,198]].map(([x,y], i) => (
        <path key={i} d={`M${x} ${y} Q${x+6} ${y-4} ${x+12} ${y}`}
          stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" fill="none"
          style={{animation:`float ${4+i*0.5}s ease-in-out ${i*0.3}s infinite`}}/>
      ))}

      {/* Stars / sparkles */}
      {[[80,80],[340,120],[60,200],[360,240]].map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill="rgba(255,255,255,0.5)"
          style={{animation:`float ${3+i}s ease-in-out ${i*0.7}s infinite`}}/>
      ))}

      {/* Ground mist */}
      <ellipse cx="210" cy="450" rx="150" ry="20" fill="rgba(255,255,255,0.06)"/>
    </svg>
  )
}

const OPPORTUNITIES = [
  { icon: '🚀', title: 'Job Board', subtitle: '12,000+ live listings', badge: 'New daily' },
  { icon: '🌍', title: 'Global Network', subtitle: '45 countries covered', badge: 'Remote-first' },
  { icon: '💡', title: 'Startup Ecosystem', subtitle: 'Join emerging ventures', badge: 'High growth' },
  { icon: '🎤', title: 'Speaking & Events', subtitle: '200+ events/year', badge: 'In-person' },
  { icon: '📈', title: 'Salary Insights', subtitle: 'Know your market worth', badge: 'Real data' },
  { icon: '🤝', title: 'Alumni Network', subtitle: '50,000+ graduates', badge: 'Lifetime' },
]

export default function AchieveSection({ onStartAssessment }) {

  return (
    <section
      id="achieve"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(165deg, #1e1810 0%, #2e2418 50%, #1a130c 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '20%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,147,58,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: 'var(--section-pad) 2rem var(--section-pad) 7rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        gap: '4rem',
        width: '100%',
      }} className="achieve-grid">
        {/* Text */}
        <div>
          <div className="reveal" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(201,147,58,0.15)',
            padding: '0.4rem 1rem',
            borderRadius: '2px',
            marginBottom: '1.5rem',
            border: '1px solid rgba(201,147,58,0.3)',
          }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', color: 'rgba(201,147,58,0.9)', textTransform: 'uppercase' }}>
              04 · Achieve
            </span>
          </div>

          <h2 className="reveal delay-1" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.4rem)',
            fontWeight: 700,
            lineHeight: 1.2,
            color: '#fff',
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}>
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Achieve</em> Your Goals.<br />
            Inspire the World.
          </h2>

          <p className="reveal delay-2" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: 1.75,
            color: 'rgba(255,255,255,0.6)',
            marginBottom: '2.5rem',
            maxWidth: '380px',
          }}>
            Land your dream career. Make an impact. Keep evolving.
            Your journey has no limits.
          </p>

          {/* Opportunities grid */}
          <div className="reveal delay-2" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.75rem',
            marginBottom: '2rem',
          }}>
            {OPPORTUNITIES.map((opp, i) => (
              <div key={opp.title} style={{
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'flex-start',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '4px',
                padding: '0.85rem',
                cursor: 'pointer',
                transition: 'background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,147,58,0.08)'; e.currentTarget.style.borderColor = 'rgba(201,147,58,0.25)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}>
                <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{opp.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.78rem', color: 'rgba(255,255,255,0.9)', marginBottom: '0.1rem' }}>
                    {opp.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.3rem' }}>
                    {opp.subtitle}
                  </div>
                  <span style={{
                    display: 'inline-block',
                    padding: '0.1rem 0.45rem',
                    background: 'rgba(201,147,58,0.18)',
                    color: 'rgba(201,147,58,0.9)',
                    borderRadius: '2px',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.6rem',
                    fontWeight: 600,
                  }}>
                    {opp.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button onClick={onStartAssessment} className="btn-gold reveal delay-5">
            Find Opportunities →
          </button>
        </div>

        {/* Illustration */}
        <div className="reveal-right" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="float-slow" style={{ width: '100%', maxWidth: '420px' }}>
            <AchieveIllustration />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .achieve-grid {
            grid-template-columns: 1fr !important;
            padding: 5rem 1.5rem 3rem 1.5rem !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  )
}
