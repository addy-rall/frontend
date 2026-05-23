import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../../context/AuthContext'

// ── Animated compass rose illustration ──────────────────────────
function CompassIllustration() {
  return (
    <svg viewBox="0 0 440 440" fill="none" xmlns="http://www.w3.org/2000/svg"
         style={{ width: '100%', maxWidth: '440px' }}>
      {/* Outer glow rings */}
      <circle cx="220" cy="220" r="200" fill="rgba(45,107,107,0.04)" />
      <circle cx="220" cy="220" r="160" fill="rgba(45,107,107,0.06)" />
      <circle cx="220" cy="220" r="120" fill="rgba(45,107,107,0.08)" />

      {/* Compass circle */}
      <circle cx="220" cy="220" r="180" stroke="rgba(45,107,107,0.15)" strokeWidth="1"/>
      <circle cx="220" cy="220" r="140" stroke="rgba(45,107,107,0.1)"  strokeWidth="0.5"/>
      <circle cx="220" cy="220" r="100" stroke="rgba(45,107,107,0.08)" strokeWidth="0.5"/>

      {/* Degree ticks */}
      {Array.from({length: 36}).map((_, i) => {
        const angle = i * 10 * Math.PI / 180
        const r1 = i % 9 === 0 ? 155 : 162
        const r2 = 168
        return (
          <line key={i}
            x1={220 + Math.sin(angle) * r1} y1={220 - Math.cos(angle) * r1}
            x2={220 + Math.sin(angle) * r2} y2={220 - Math.cos(angle) * r2}
            stroke="rgba(45,107,107,0.25)" strokeWidth={i % 9 === 0 ? 1.5 : 0.5}
          />
        )
      })}

      {/* Cardinal direction labels */}
      {[['N','220','54'],['S','220','396'],['E','386','226'],['W','54','226']].map(([l,x,y]) => (
        <text key={l} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
          fontSize="13" fontWeight="600" fill="rgba(45,107,107,0.5)"
          fontFamily="'DM Sans', sans-serif">
          {l}
        </text>
      ))}

      {/* Compass rose — N needle (teal) */}
      <polygon points="220,70 214,220 220,205 226,220"
        fill="rgba(45,107,107,0.85)" />
      {/* S needle (light) */}
      <polygon points="220,370 214,220 220,235 226,220"
        fill="rgba(45,107,107,0.25)" />
      {/* E needle */}
      <polygon points="370,220 220,214 235,220 220,226"
        fill="rgba(45,107,107,0.4)" />
      {/* W needle */}
      <polygon points="70,220 220,214 205,220 220,226"
        fill="rgba(45,107,107,0.2)" />

      {/* Center circle */}
      <circle cx="220" cy="220" r="14" fill="white" stroke="rgba(45,107,107,0.4)" strokeWidth="1.5"/>
      <circle cx="220" cy="220" r="6" fill="rgba(45,107,107,0.8)" />

      {/* Floating orbs */}
      {[
        {cx:130,cy:130,r:5,op:0.5,d:3.5},
        {cx:320,cy:110,r:3,op:0.4,d:5},
        {cx:340,cy:320,r:4,op:0.45,d:4},
        {cx:110,cy:300,r:3.5,op:0.35,d:6},
        {cx:220,cy:50,r:3,op:0.3,d:4.5},
      ].map((o,i) => (
        <circle key={i} cx={o.cx} cy={o.cy} r={o.r}
          fill={`rgba(45,107,107,${o.op})`}
          style={{animation:`float ${o.d}s ease-in-out ${i*0.4}s infinite`}}/>
      ))}
    </svg>
  )
}

// ── Animated rotating words ───────────────────────────────────────
const ROTATING_WORDS = ['Career', 'Future', 'Path', 'Purpose', 'Journey']

function RotatingWord() {
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const iv = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIdx(i => (i + 1) % ROTATING_WORDS.length)
        setVisible(true)
      }, 350)
    }, 2400)
    return () => clearInterval(iv)
  }, [])

  return (
    <span style={{
      color: 'var(--teal)', fontStyle: 'italic',
      display: 'inline-block',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(-8px)',
      transition: 'opacity 0.35s ease, transform 0.35s ease',
      minWidth: '160px',
    }}>
      {ROTATING_WORDS[idx]}.
    </span>
  )
}

// ── Floating particles background ───────────────────────────────
function FloatingParticles() {
  const particles = Array.from({length: 18}).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 3 + Math.random() * 6,
    dur: 5 + Math.random() * 8,
    delay: Math.random() * 4,
    opacity: 0.08 + Math.random() * 0.15,
  }))
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: 'absolute',
          left: `${p.x}%`, top: `${p.y}%`,
          width: `${p.size}px`, height: `${p.size}px`,
          borderRadius: '50%',
          background: `rgba(45,107,107,${p.opacity})`,
          animation: `float ${p.dur}s ease-in-out ${p.delay}s infinite`,
        }} />
      ))}
    </div>
  )
}

export default function SeedSection({ onStartAssessment, onCounsellors, onResumeAnalyser }) {
  const { openSignup } = useAuth()
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })
  const sectionRef = useRef(null)

  // Subtle parallax on mouse move
  useEffect(() => {
    const handleMove = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect()
      if (!rect) return
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top)  / rect.height,
      })
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  function handleStart() {
    if (onStartAssessment) onStartAssessment()
  }

  const parallaxX = (mousePos.x - 0.5) * 18
  const parallaxY = (mousePos.y - 0.5) * 12

  return (
    <section
      ref={sectionRef}
      id="seed"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #d4dfe8 0%, #c2d2de 40%, #aec4d2 100%)',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '68px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background gradient that follows mouse */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse at ${50 + parallaxX}% ${40 + parallaxY}%, rgba(45,107,107,0.12) 0%, transparent 55%),
                     radial-gradient(ellipse at ${80 - parallaxX * 0.5}% ${80 - parallaxY * 0.5}%, rgba(255,255,255,0.18) 0%, transparent 45%)`,
        transition: 'background 0.1s ease',
      }} />

      <FloatingParticles />

      {/* Decorative grid lines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(45,107,107,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(45,107,107,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '5rem 2rem 5rem 7rem',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        alignItems: 'center', gap: '4rem', width: '100%',
      }} className="seed-grid">

        {/* ── LEFT: Text ── */}
        <div>
          {/* Badge */}
          <div className="reveal" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(255,255,255,0.35)', backdropFilter: 'blur(10px)',
            padding: '0.4rem 1rem', borderRadius: '2px', marginBottom: '1.75rem',
            border: '1px solid rgba(255,255,255,0.5)',
          }}>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: 'var(--teal)', animation: 'pulse-ring 2s ease-out infinite',
            }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', color: 'var(--teal)', textTransform: 'uppercase' }}>
              Discover your path
            </span>
          </div>

          {/* Headline with rotating word */}
          <h1 className="reveal delay-1" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.4rem, 5vw, 4rem)',
            fontWeight: 700, lineHeight: 1.1,
            color: 'var(--text-dark)', marginBottom: '1.25rem',
            letterSpacing: '-0.03em',
          }}>
            Navigate Your<br />
            <RotatingWord />
          </h1>

          <p className="reveal delay-2" style={{
            fontFamily: 'var(--font-body)', fontSize: '1.05rem',
            lineHeight: 1.75, color: 'var(--text-mid)',
            maxWidth: '420px', marginBottom: '2.5rem',
          }}>
            AI-powered career guidance for students and professionals.
            Discover your personality type, analyse your resume, and find the right path.
          </p>

          {/* CTA buttons */}
          <div className="reveal delay-3" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <button onClick={handleStart} className="btn-primary" style={{ padding: '0.9rem 2rem', fontSize: '0.95rem' }}>
              Take Free Assessment →
            </button>
            <button onClick={() => onResumeAnalyser && onResumeAnalyser()} style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.9rem 1.75rem',
              background: 'rgba(255,255,255,0.45)', backdropFilter: 'blur(8px)',
              border: '1.5px solid rgba(45,107,107,0.3)', borderRadius: '2px',
              fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 500,
              color: 'var(--teal)', cursor: 'none', transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.65)'; e.currentTarget.style.borderColor = 'var(--teal)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.45)'; e.currentTarget.style.borderColor = 'rgba(45,107,107,0.3)' }}
            >
              📄 Analyse Resume
            </button>
          </div>

          {/* Feature pills */}
          <div className="reveal delay-4" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            {['✦ Personality Assessment', '📄 Resume Analyser', '👥 Free Counsellors'].map(tag => (
              <span key={tag} style={{
                padding: '0.3rem 0.75rem',
                background: 'rgba(255,255,255,0.35)', backdropFilter: 'blur(6px)',
                border: '1px solid rgba(255,255,255,0.5)', borderRadius: '2px',
                fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 500,
                color: 'var(--text-mid)',
              }}>{tag}</span>
            ))}
          </div>

          {/* Stats */}
          <div className="reveal delay-5" style={{
            display: 'flex', gap: '2.5rem', flexWrap: 'wrap',
            paddingTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.1)',
          }}>
            {[['12,000+', 'Students guided'], ['94%', 'Job placement'], ['180+', 'Career paths']].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--text-dark)', letterSpacing: '-0.02em' }}>{num}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Compass with parallax ── */}
        <div className="reveal-right" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{
            width: '100%', maxWidth: '440px', position: 'relative',
            transform: `translate(${-parallaxX * 0.4}px, ${-parallaxY * 0.4}px)`,
            transition: 'transform 0.15s ease',
          }}>
            {/* Glow behind compass */}
            <div style={{
              position: 'absolute', inset: '10%',
              background: 'radial-gradient(circle, rgba(45,107,107,0.12) 0%, transparent 70%)',
              borderRadius: '50%', filter: 'blur(20px)',
            }} />
            <div className="float-slow">
              <CompassIllustration />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
        cursor: 'none',
      }} onClick={() => document.getElementById('grow')?.scrollIntoView({ behavior: 'smooth' })}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', letterSpacing: '0.1em', color: 'rgba(0,0,0,0.35)', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{
          width: '28px', height: '44px', border: '1.5px solid rgba(0,0,0,0.2)', borderRadius: '14px',
          display: 'flex', justifyContent: 'center', paddingTop: '6px',
        }}>
          <div style={{
            width: '4px', height: '8px', background: 'rgba(0,0,0,0.35)',
            borderRadius: '2px', animation: 'float 2s ease-in-out infinite',
          }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .seed-grid { grid-template-columns: 1fr !important; padding: 5rem 1.5rem 3rem !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  )
}
