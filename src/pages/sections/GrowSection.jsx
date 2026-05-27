// Grow illustration — seed plant + orbital circle + animated floating nodes (all in one SVG)
function GrowIllustration() {
  return (
    <svg viewBox="0 0 400 440" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '400px' }}>
      {/* Background orbs */}
      <ellipse cx="200" cy="210" rx="165" ry="170" fill="rgba(255,255,255,0.1)" />
      <ellipse cx="200" cy="210" rx="120" ry="125" fill="rgba(255,255,255,0.08)" />

      {/* Orbital path — dashed circle */}
      <circle cx="200" cy="280" r="110" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeDasharray="6 5"/>

      {/* ── Seed plant (centred at 200,280 base) ── */}

      {/* Atmospheric halo rings */}
      <circle cx="200" cy="210" r="110" fill="none" stroke="rgba(177,199,212,0.06)" strokeWidth="1"/>
      <circle cx="200" cy="210" r="80"  fill="none" stroke="rgba(177,199,212,0.04)" strokeWidth="0.6"/>

      {/* Soil pile */}
      <ellipse cx="200" cy="394" rx="115" ry="34" fill="#2e1f15" opacity="0.95"/>
      <ellipse cx="200" cy="390" rx="97"  ry="26" fill="#3c2818"/>
      <ellipse cx="200" cy="386" rx="77"  ry="19" fill="#4c3020"/>
      <ellipse cx="200" cy="382" rx="60"  ry="14" fill="#5a3824"/>

      {/* Soil texture */}
      <ellipse cx="166" cy="378" rx="6"  ry="3"   fill="#3c2818" opacity="0.5"/>
      <ellipse cx="232" cy="381" rx="4"  ry="2.5" fill="#3c2818" opacity="0.4"/>
      <ellipse cx="188" cy="385" rx="5"  ry="3"   fill="#2e1f15" opacity="0.4"/>
      <circle  cx="215" cy="375" r="2"             fill="#2e1f15" opacity="0.35"/>

      {/* Stem */}
      <path d="M200 382 Q197 348 199 310 Q200 285 200 258"
        stroke="#4e6e2e" strokeWidth="3.5" fill="none" strokeLinecap="round"/>

      {/* Lower leaf pair */}
      <path d="M200 318 Q174 301 166 280 Q184 285 200 300" fill="#5f8238"/>
      <path d="M200 318 Q226 301 234 280 Q216 285 200 300" fill="#6d9244"/>

      {/* Upper leaf pair */}
      <path d="M200 280 Q178 261 171 238 Q190 247 200 265" fill="#6d9244"/>
      <path d="M200 280 Q222 261 229 238 Q210 247 200 265" fill="#7ba84e"/>

      {/* Top bud pair */}
      <path d="M200 258 Q186 242 182 224 Q194 233 200 248" fill="#7ba84e" opacity="0.9"/>
      <path d="M200 258 Q214 242 218 224 Q206 233 200 248" fill="#8ebc5a" opacity="0.9"/>

      {/* Tiny tip sprout */}
      <path d="M200 248 Q196 235 194 220"
        stroke="#8ebc5a" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M194 220 Q188 210 186 198 Q194 205 194 218" fill="#8ebc5a" opacity="0.8"/>
      <path d="M194 220 Q200 210 202 198 Q196 205 194 218" fill="#9fcc6a" opacity="0.75"/>

      {/* ── Floating icon nodes ── */}

      {/* Assess — left */}
      <g style={{animation:'float 5s ease-in-out 0s infinite'}}>
        <circle cx="100" cy="295" r="24" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
        <text x="100" y="301" textAnchor="middle" fontSize="14" fill="rgba(255,255,255,0.9)">📋</text>
        <text x="100" y="332" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.75)" fontFamily="DM Sans, sans-serif" fontWeight="500">Assess</text>
      </g>

      {/* Learn — top right */}
      <g style={{animation:'float 5s ease-in-out 0.8s infinite'}}>
        <circle cx="318" cy="188" r="24" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
        <text x="318" y="194" textAnchor="middle" fontSize="14" fill="rgba(255,255,255,0.9)">📚</text>
        <text x="318" y="225" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.75)" fontFamily="DM Sans, sans-serif" fontWeight="500">Learn</text>
      </g>

      {/* Explore — bottom right */}
      <g style={{animation:'float 5s ease-in-out 1.6s infinite'}}>
        <circle cx="310" cy="350" r="24" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
        <text x="310" y="356" textAnchor="middle" fontSize="14" fill="rgba(255,255,255,0.9)">🧭</text>
        <text x="310" y="387" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.75)" fontFamily="DM Sans, sans-serif" fontWeight="500">Explore</text>
      </g>

      {/* Floating particles */}
      <circle cx="140" cy="190" r="3" fill="rgba(255,255,255,0.5)" style={{animation:'float 4s ease-in-out 0.3s infinite'}}/>
      <circle cx="268" cy="162" r="2" fill="rgba(255,255,255,0.4)" style={{animation:'float 5.5s ease-in-out 1.2s infinite'}}/>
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
        background: 'linear-gradient(150deg, #111f2a 0%, #182d3e 40%, #1f3a4e 70%, #172c3c 100%)',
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
