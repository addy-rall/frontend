// Grow plant SVG illustration
function GrowIllustration() {
  return (
    <svg viewBox="0 0 400 440" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '400px' }}>
      {/* Background orb */}
      <ellipse cx="200" cy="200" rx="165" ry="170" fill="rgba(255,255,255,0.1)" />
      <ellipse cx="200" cy="200" rx="120" ry="125" fill="rgba(255,255,255,0.08)" />

      {/* Soil */}
      <ellipse cx="200" cy="385" rx="120" ry="30" fill="rgba(80,50,20,0.3)" />
      <ellipse cx="200" cy="380" rx="100" ry="23" fill="rgba(80,50,20,0.4)" />

      {/* Main stem */}
      <path d="M200 378 Q196 320 200 240" stroke="#3d6b3a" strokeWidth="6" strokeLinecap="round"/>

      {/* Bottom leaves */}
      <path d="M200 340 Q155 295 120 275 Q150 315 200 335" fill="#4a8040" opacity="0.9"/>
      <path d="M200 340 Q245 295 280 275 Q250 315 200 335" fill="#5a9050" opacity="0.85"/>

      {/* Mid leaves */}
      <path d="M200 300 Q152 250 115 228 Q148 268 200 295" fill="#5a9050" opacity="0.88"/>
      <path d="M200 300 Q248 250 285 228 Q252 268 200 295" fill="#6aaa60" opacity="0.82"/>

      {/* Top leaves */}
      <path d="M200 258 Q158 210 128 188 Q160 230 200 253" fill="#6aaa60" opacity="0.85"/>
      <path d="M200 258 Q242 210 272 188 Q240 230 200 253" fill="#78ba68" opacity="0.8"/>

      {/* Crown leaves */}
      <path d="M200 240 Q195 200 185 172 Q198 205 200 238" fill="#78ba68" opacity="0.9"/>
      <path d="M200 240 Q205 200 215 172 Q202 205 200 238" fill="#88ca78" opacity="0.85"/>

      {/* Orbital path - dashed circle */}
      <circle cx="200" cy="280" r="100" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeDasharray="6 5"/>

      {/* Floating icon nodes */}
      {/* Assess */}
      <g style={{animation:'float 5s ease-in-out 0s infinite'}}>
        <circle cx="100" cy="295" r="24" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
        <text x="100" y="301" textAnchor="middle" fontSize="14" fill="rgba(255,255,255,0.9)">📋</text>
        <text x="100" y="332" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.75)" fontFamily="DM Sans, sans-serif" fontWeight="500">Assess</text>
      </g>

      {/* Learn */}
      <g style={{animation:'float 5s ease-in-out 0.8s infinite'}}>
        <circle cx="210" cy="178" r="24" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
        <text x="210" y="184" textAnchor="middle" fontSize="14" fill="rgba(255,255,255,0.9)">📚</text>
        <text x="210" y="215" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.75)" fontFamily="DM Sans, sans-serif" fontWeight="500">Learn</text>
      </g>

      {/* Explore */}
      <g style={{animation:'float 5s ease-in-out 1.6s infinite'}}>
        <circle cx="302" cy="330" r="24" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
        <text x="302" y="336" textAnchor="middle" fontSize="14" fill="rgba(255,255,255,0.9)">🧭</text>
        <text x="302" y="367" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.75)" fontFamily="DM Sans, sans-serif" fontWeight="500">Explore</text>
      </g>

      {/* Floating particles */}
      <circle cx="140" cy="190" r="3" fill="rgba(255,255,255,0.5)" style={{animation:'float 4s ease-in-out 0.3s infinite'}}/>
      <circle cx="260" cy="160" r="2" fill="rgba(255,255,255,0.4)" style={{animation:'float 5.5s ease-in-out 1.2s infinite'}}/>
    </svg>
  )
}

const PATHS = [
  { icon: '🎯', title: 'Personalized Assessment', desc: 'Discover your strengths, interests and natural aptitudes through our science-backed tests.' },
  { icon: '🗺️', title: 'Career Path Mapping', desc: 'See a curated roadmap of roles that align with who you are and where you want to go.' },
  { icon: '📚', title: 'Skill Development Plan', desc: 'Get a custom learning plan with top courses, books, and resources for your path.' },
]

export default function GrowSection({ onStartAssessment }) {
  return (
    <section
      id="grow"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #9eb5c4 0%, #8aa5b8 50%, #7a98ae 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.12) 0%, transparent 45%)',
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
      }} className="grow-grid">
        {/* Illustration left */}
        <div className="reveal-left" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="float-slow" style={{ width: '100%', maxWidth: '400px' }}>
            <GrowIllustration />
          </div>
        </div>

        {/* Text right */}
        <div>
          <div className="reveal" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(8px)',
            padding: '0.4rem 1rem',
            borderRadius: '2px',
            marginBottom: '1.5rem',
            border: '1px solid rgba(255,255,255,0.35)',
          }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase' }}>
              02 · Grow
            </span>
          </div>

          <h2 className="reveal delay-1" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 700,
            lineHeight: 1.2,
            color: '#fff',
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}>
            Nurture Your{' '}
            <em style={{ color: 'rgba(180,230,200,1)', fontStyle: 'italic' }}>Growth</em><br />
            with the Right Guidance.
          </h2>

          <p className="reveal delay-2" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: 1.75,
            color: 'rgba(255,255,255,0.8)',
            marginBottom: '2.5rem',
            maxWidth: '400px',
          }}>
            Follow a personalized path. Learn new skills. Explore opportunities.
            We guide you every step of the way.
          </p>

          {/* Feature cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {PATHS.map((item, i) => (
              <div key={item.title} className={`reveal delay-${i + 2}`} style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '4px',
                padding: '1rem 1.25rem',
                transition: 'background 0.2s, transform 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; e.currentTarget.style.transform = 'translateX(4px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.transform = 'translateX(0)' }}>
                <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{item.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, color: '#fff', fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                    {item.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.5 }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={onStartAssessment}
            className="reveal delay-5"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.8rem 1.75rem',
              background: '#fff',
              color: 'var(--text-dark)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              fontWeight: 600,
              border: 'none',
              borderRadius: '2px',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
          >
            Explore Paths →
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .grow-grid {
            grid-template-columns: 1fr !important;
            padding: 5rem 1.5rem 3rem 1.5rem !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  )
}
