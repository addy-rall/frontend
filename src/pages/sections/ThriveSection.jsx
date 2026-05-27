// Mature plant SVG
function ThriveIllustration() {
  return (
    <svg viewBox="0 0 400 460" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '400px' }}>
      {/* Warm glow orb */}
      <circle cx="200" cy="210" r="160" fill="rgba(180,140,80,0.2)" />
      <circle cx="200" cy="210" r="115" fill="rgba(180,140,80,0.15)" />

      {/* ── Growth plant from Section 2 (centred in 400×460 canvas, offset +50x +55y) ── */}
      {/* Soil */}
      <ellipse cx="200" cy="419" rx="120" ry="34" fill="#2e1f15" opacity="0.95"/>
      <ellipse cx="200" cy="415" rx="100" ry="25" fill="#3c2818"/>
      <ellipse cx="200" cy="411" rx="79" ry="18" fill="#4c3020"/>

      {/* Stem – taller S-curved */}
      <path d="M200 410 Q193 360 197 310 Q200 270 198 230 Q197 200 200 165" stroke="#4e6e2e" strokeWidth="4" fill="none" strokeLinecap="round"/>

      {/* Branch left mid */}
      <path d="M199 310 Q174 293 156 281" stroke="#4e6e2e" strokeWidth="2.8" fill="none" strokeLinecap="round"/>
      {/* Branch right upper */}
      <path d="M199 255 Q222 239 240 227" stroke="#4e6e2e" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Branch left upper */}
      <path d="M200 220 Q178 203 164 191" stroke="#4e6e2e" strokeWidth="2.2" fill="none" strokeLinecap="round"/>

      {/* Leaf set 1 – bottom */}
      <path d="M199 325 Q164 303 154 273 Q176 283 199 305" fill="#5f8238"/>
      <path d="M199 325 Q232 305 242 275 Q220 285 199 305" fill="#6d9244"/>

      {/* Leaf set 2 – mid */}
      <path d="M199 277 Q172 255 164 229 Q186 237 199 259" fill="#6d9244"/>
      <path d="M199 277 Q226 257 234 231 Q212 239 199 259" fill="#7ba84e"/>

      {/* Branch leaf left */}
      <path d="M156 281 Q134 270 126 253 Q144 259 156 273" fill="#6d9244" opacity="0.85"/>
      {/* Branch leaf right upper */}
      <path d="M240 227 Q260 217 266 201 Q250 208 240 219" fill="#7ba84e" opacity="0.85"/>
      {/* Branch leaf left upper */}
      <path d="M164 191 Q142 179 136 161 Q154 169 164 183" fill="#7ba84e" opacity="0.8"/>

      {/* Leaf set 3 – upper */}
      <path d="M200 230 Q174 209 166 181 Q188 193 200 213" fill="#7ba84e"/>
      <path d="M200 230 Q226 211 234 183 Q212 195 200 213" fill="#8ebc5a"/>

      {/* Top leaves */}
      <path d="M200 185 Q182 165 176 143 Q194 155 200 175" fill="#8ebc5a"/>
      <path d="M200 185 Q218 165 224 143 Q206 155 200 175" fill="#9fcc6a" opacity="0.9"/>
      <path d="M200 163 Q194 147 190 130" stroke="#9fcc6a" strokeWidth="2" fill="none" strokeLinecap="round"/>

      {/* Dashed orbital */}
      <circle cx="200" cy="290" r="105" stroke="rgba(180,140,80,0.4)" strokeWidth="1.5" strokeDasharray="6 5"/>

      {/* Icon nodes */}
      <g style={{animation:'float 5.5s ease-in-out 0s infinite'}}>
        <circle cx="95" cy="265" r="26" fill="rgba(201,147,58,0.25)" stroke="rgba(201,147,58,0.6)" strokeWidth="1.5"/>
        <text x="95" y="272" textAnchor="middle" fontSize="14">📊</text>
        <text x="95" y="305" textAnchor="middle" fontSize="9" fill="var(--text-mid)" fontFamily="DM Sans, sans-serif" fontWeight="600">Upskill</text>
      </g>

      <g style={{animation:'float 5.5s ease-in-out 1s infinite'}}>
        <circle cx="100" cy="340" r="26" fill="rgba(201,147,58,0.2)" stroke="rgba(201,147,58,0.5)" strokeWidth="1.5"/>
        <text x="100" y="347" textAnchor="middle" fontSize="14">💻</text>
        <text x="100" y="380" textAnchor="middle" fontSize="9" fill="var(--text-mid)" fontFamily="DM Sans, sans-serif" fontWeight="600">Practice</text>
      </g>

      <g style={{animation:'float 5.5s ease-in-out 2s infinite'}}>
        <circle cx="305" cy="295" r="26" fill="rgba(201,147,58,0.22)" stroke="rgba(201,147,58,0.55)" strokeWidth="1.5"/>
        <text x="305" y="302" textAnchor="middle" fontSize="14">💼</text>
        <text x="305" y="335" textAnchor="middle" fontSize="9" fill="var(--text-mid)" fontFamily="DM Sans, sans-serif" fontWeight="600">Experience</text>
      </g>

      <circle cx="148" cy="155" r="3" fill="rgba(201,147,58,0.6)" style={{animation:'float 4s ease-in-out 0.5s infinite'}}/>
      <circle cx="255" cy="145" r="2.5" fill="rgba(201,147,58,0.5)" style={{animation:'float 5s ease-in-out 1.5s infinite'}}/>
      <circle cx="290" cy="200" r="2" fill="rgba(201,147,58,0.4)" style={{animation:'float 6s ease-in-out 0.8s infinite'}}/>
    </svg>
  )
}

const SKILLS = [
  { label: 'Data Analysis', pct: 78, color: '#8b6914' },
  { label: 'Communication', pct: 92, color: '#6b4e0a' },
  { label: 'Product Design', pct: 65, color: '#a07818' },
  { label: 'Leadership', pct: 55, color: '#7a5c10' },
]

const RESOURCES = [
  { icon: '🎓', title: 'Online Courses', count: '2,400+ curated', tag: 'Free & Paid' },
  { icon: '🏆', title: 'Certifications', count: '180 pathways', tag: 'Industry-recognized' },
  { icon: '🤝', title: 'Mentorship', count: '500+ mentors', tag: 'Live sessions' },
  { icon: '📁', title: 'Portfolio Builder', count: 'Showcase work', tag: 'AI-powered' },
]

export default function ThriveSection({ onStartAssessment }) {
  return (
    <section
      id="thrive"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(155deg, #c9a87c 0%, #b89060 50%, #a8804e 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(circle at 75% 25%, rgba(255,255,255,0.1) 0%, transparent 45%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: 'var(--section-pad) 2rem var(--section-pad) 7rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        gap: '5rem',
        width: '100%',
      }} className="thrive-grid">
        {/* Text */}
        <div>
          <div className="reveal" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(8px)',
            padding: '0.4rem 1rem',
            borderRadius: '2px',
            marginBottom: '1.5rem',
            border: '1px solid rgba(255,255,255,0.3)',
          }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase' }}>
              03 · Thrive
            </span>
          </div>

          <h2 className="reveal delay-1" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 700,
            lineHeight: 1.2,
            color: 'var(--text-dark)',
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}>
            <span style={{ color: 'var(--maroon)' }}>Build</span> Skills.{' '}
            <span style={{ color: '#6b4e0a' }}>Grow</span> Confidence.{' '}
            <span style={{ color: 'var(--maroon)' }}>Create</span> Impact.
          </h2>

          <p className="reveal delay-2" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: 1.75,
            color: 'rgba(30,20,10,0.72)',
            marginBottom: '2rem',
            maxWidth: '380px',
          }}>
            Turn knowledge into expertise. Take action, build real-world experience
            and grow stronger each day.
          </p>

          {/* Skill bars */}
          <div className="reveal delay-2" style={{ marginBottom: '2rem' }}>
            {SKILLS.map((skill, i) => (
              <div key={skill.label} style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                    {skill.label}
                  </span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(30,20,10,0.6)' }}>
                    {skill.pct}%
                  </span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.3)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${skill.pct}%`,
                    background: skill.color,
                    borderRadius: '3px',
                    transition: 'width 1.5s cubic-bezier(0.4,0,0.2,1)',
                  }} />
                </div>
              </div>
            ))}
          </div>

          <button
            className="btn-primary reveal delay-4"
            onClick={onStartAssessment}
            style={{ background: 'var(--maroon)' }}
          >
            Build Your Skills →
          </button>
        </div>

        {/* Illustration + cards */}
        <div className="reveal-right">
          <div className="float-slow" style={{ width: '100%', maxWidth: '400px', margin: '0 auto 2rem' }}>
            <ThriveIllustration />
          </div>

          {/* Resource mini cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {RESOURCES.map((r, i) => (
              <div key={r.title} className={`reveal delay-${i + 1}`} style={{
                background: 'rgba(255,255,255,0.18)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '4px',
                padding: '1rem',
                cursor: 'pointer',
                transition: 'background 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.28)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; e.currentTarget.style.transform = 'translateY(0)' }}>
                <div style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>{r.icon}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.82rem', color: 'var(--text-dark)', marginBottom: '0.15rem' }}>
                  {r.title}
                </div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'rgba(30,20,10,0.6)', marginBottom: '0.4rem' }}>
                  {r.count}
                </div>
                <span style={{
                  display: 'inline-block',
                  padding: '0.15rem 0.5rem',
                  background: 'rgba(124,29,29,0.15)',
                  color: 'var(--maroon)',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.65rem',
                  fontWeight: 600,
                }}>
                  {r.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .thrive-grid {
            grid-template-columns: 1fr !important;
            padding: 5rem 1.5rem 3rem 1.5rem !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  )
}
