import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { sendReport } from '../utils/sendReport'
import { PERSONALITIES, scoreAnswers } from '../data/assessmentData'

// ── Sub-components ──

function Tag({ children, color = 'var(--teal)' }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '0.3rem 0.75rem',
      borderRadius: '2px',
      background: `${color}18`,
      border: `1px solid ${color}30`,
      color: color,
      fontFamily: 'var(--font-body)',
      fontSize: '0.78rem',
      fontWeight: 600,
      letterSpacing: '0.03em',
    }}>
      {children}
    </span>
  )
}

function Section({ title, icon, children, accent = 'var(--teal)' }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.55)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(255,255,255,0.65)',
      borderRadius: '6px',
      padding: '2rem',
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '1.15rem' }}>{icon}</span>
        <h3 style={{
          fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700,
          color: 'var(--text-dark)', letterSpacing: '-0.01em', margin: 0,
        }}>
          {title}
        </h3>
      </div>
      {children}
    </div>
  )
}

function SwotBox({ label, items, color, bg, icon }) {
  return (
    <div style={{
      padding: '1.5rem',
      borderRadius: '5px',
      background: bg,
      border: `1px solid ${color}25`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <span style={{ fontSize: '1.1rem' }}>{icon}</span>
        <span style={{
          fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.72rem',
          letterSpacing: '0.1em', textTransform: 'uppercase', color: color,
        }}>
          {label}
        </span>
      </div>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {items.map((item, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            <span style={{ color: color, fontWeight: 700, lineHeight: 1.5, flexShrink: 0 }}>·</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-mid)', lineHeight: 1.55 }}>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CollegeCard({ college }) {
  return (
    <div style={{
      padding: '1.1rem 1.25rem',
      borderRadius: '4px',
      background: 'rgba(255,255,255,0.6)',
      border: '1px solid rgba(0,0,0,0.07)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.1)' }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
    >
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>
        {college.name}
      </div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--teal)', fontWeight: 500, marginBottom: '0.2rem' }}>
        {college.program}
      </div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
        📍 {college.location}
      </div>
    </div>
  )
}

function JobCard({ job }) {
  return (
    <div style={{
      padding: '1.1rem 1.25rem',
      borderRadius: '4px',
      background: 'rgba(255,255,255,0.6)',
      border: '1px solid rgba(0,0,0,0.07)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.1)' }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-dark)', marginBottom: '0.2rem' }}>
            {job.title}
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--teal)', fontWeight: 500 }}>
            {job.company}
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 600,
            color: 'var(--text-dark)',
            background: 'rgba(45,107,107,0.1)', padding: '0.2rem 0.6rem', borderRadius: '2px',
          }}>
            {job.salary}
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            {job.type}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Main Results Page ──
export default function ResultsPage({ answers, onRetake, onHome, onCounsellors }) {
  const [visible, setVisible] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const { user } = useAuth()
  const [emailStatus, setEmailStatus] = useState(null) // null | 'sending' | 'sent' | 'error'
  const [showEmailInput, setShowEmailInput] = useState(false)
  const [emailInput, setEmailInput] = useState('')

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  const personalityKey = scoreAnswers(answers)
  const role = answers.role // 'student' | 'working'
  const p = PERSONALITIES[personalityKey]

  const isStudent = role === 'student'

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'swot', label: 'SWOT Analysis' },
    { id: isStudent ? 'colleges' : 'jobs', label: isStudent ? 'College Picks' : 'Job Picks' },
  ]

  async function handleSendReport() {
    const email = user?.email || emailInput
    if (!email) { setShowEmailInput(true); return }
    setEmailStatus('sending')
    const result = await sendReport({
      answers,
      userName:  user?.displayName || email.split('@')[0],
      userEmail: email,
    })
    setEmailStatus(result.success ? 'sent' : 'error')
    setTimeout(() => setEmailStatus(null), 4000)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(145deg, #cdd9e2 0%, #b8cad6 45%, #a8beca 100%)',
      padding: '5rem 1.5rem 5rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: `radial-gradient(circle at 80% 20%, ${p.color}18 0%, transparent 50%), radial-gradient(circle at 15% 80%, rgba(255,255,255,0.15) 0%, transparent 45%)`,
      }} />

      {/* Navbar strip */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(205,217,226,0.9)', backdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(0,0,0,0.07)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 2rem', height: '64px',
      }}>
        <button onClick={onHome} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="#2d6b6b" strokeWidth="1.5" opacity="0.3"/>
            <path d="M16 4 L20 12 L28 14 L22 20 L23.5 28 L16 24 L8.5 28 L10 20 L4 14 L12 12 Z"
              fill="none" stroke="#2d6b6b" strokeWidth="1.8" strokeLinejoin="round" opacity="0.8"/>
            <circle cx="16" cy="16" r="3" fill="#2d6b6b"/>
            <line x1="16" y1="4" x2="16" y2="8" stroke="#2d6b6b" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-dark)', letterSpacing: '-0.02em' }}>
            Pathfinder
          </span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {user && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              background: 'rgba(255,255,255,0.4)', borderRadius: '3px',
              padding: '0.3rem 0.65rem', border: '1px solid rgba(255,255,255,0.6)',
            }}>
              <div style={{
                width: '22px', height: '22px', borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--teal), var(--maroon))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.65rem',
              }}>
                {(user.displayName?.[0] || user.email?.[0] || 'U').toUpperCase()}
              </div>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-dark)', fontWeight: 500 }}>
                {user.displayName?.split(' ')[0] || 'You'}
              </span>
            </div>
          )}
          <button onClick={onRetake} style={{
            background: 'none', border: '1px solid rgba(0,0,0,0.18)', borderRadius: '3px',
            padding: '0.45rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem',
            fontWeight: 500, color: 'var(--text-mid)', cursor: 'pointer',
          }}>
            Retake
          </button>
          {onCounsellors && (
            <button onClick={onCounsellors} style={{
              background: 'var(--teal)', border: 'none', borderRadius: '3px',
              padding: '0.45rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem',
              fontWeight: 600, color: '#fff', cursor: 'pointer',
            }}>
              👥 Counsellors
            </button>
          )}
          <button onClick={onHome} style={{
            background: 'none', border: '1px solid rgba(0,0,0,0.18)', borderRadius: '3px',
            padding: '0.45rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem',
            fontWeight: 500, color: 'var(--text-mid)', cursor: 'pointer',
          }}>
            Home
          </button>
        </div>
      </div>

      <div style={{
        maxWidth: '820px', margin: '0 auto', position: 'relative', zIndex: 1,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
      }}>
        {/* Hero Card */}
        <div style={{
          borderRadius: '8px',
          background: `linear-gradient(135deg, ${p.color} 0%, ${p.accent} 100%)`,
          padding: '3rem',
          color: '#fff',
          marginBottom: '2rem',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: `0 20px 60px ${p.color}40`,
        }}>
          {/* Decorative circles */}
          <div style={{
            position: 'absolute', right: '-3rem', top: '-3rem',
            width: '220px', height: '220px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.07)',
          }} />
          <div style={{
            position: 'absolute', right: '2rem', bottom: '-4rem',
            width: '150px', height: '150px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.65)', marginBottom: '0.75rem',
            }}>
              Your Personality Type
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '2.5rem' }}>{p.icon}</span>
              <h1 style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem, 4vw, 2.8rem)',
                fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '-0.02em', lineHeight: 1.1,
              }}>
                {p.type}
              </h1>
            </div>

            <p style={{
              fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontStyle: 'italic',
              color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem', lineHeight: 1.5,
            }}>
              "{p.tagline}"
            </p>

            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '0.92rem', lineHeight: 1.7,
              color: 'rgba(255,255,255,0.85)', maxWidth: '580px',
            }}>
              {p.description}
            </p>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
              <span style={{
                padding: '0.3rem 0.85rem',
                background: 'rgba(255,255,255,0.15)', borderRadius: '2px',
                fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500,
                color: 'rgba(255,255,255,0.9)',
              }}>
                {isStudent ? '🎓 Student' : '💼 Professional'}
              </span>
              {p.careers.slice(0, 3).map(c => (
                <span key={c} style={{
                  padding: '0.3rem 0.85rem',
                  background: 'rgba(255,255,255,0.12)', borderRadius: '2px',
                  fontFamily: 'var(--font-body)', fontSize: '0.75rem',
                  color: 'rgba(255,255,255,0.8)',
                }}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', gap: '0.25rem', marginBottom: '1.5rem',
          background: 'rgba(255,255,255,0.35)', backdropFilter: 'blur(8px)',
          padding: '0.3rem', borderRadius: '5px', border: '1px solid rgba(255,255,255,0.6)',
        }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1, padding: '0.6rem 1rem',
                borderRadius: '4px', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.82rem',
                background: activeTab === tab.id ? '#fff' : 'transparent',
                color: activeTab === tab.id ? 'var(--text-dark)' : 'var(--text-muted)',
                transition: 'all 0.2s ease',
                boxShadow: activeTab === tab.id ? '0 1px 8px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab: Overview */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Career paths */}
            <Section title="Recommended Careers" icon="🎯" accent={p.color}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.6rem' }}>
                {p.careers.map(c => (
                  <div key={c} style={{
                    padding: '0.7rem 1rem',
                    background: `${p.color}0d`,
                    border: `1px solid ${p.color}22`,
                    borderRadius: '4px',
                    fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500,
                    color: 'var(--text-dark)',
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                  }}>
                    <span style={{ color: p.color, fontWeight: 700 }}>→</span>
                    {c}
                  </div>
                ))}
              </div>
            </Section>

            {/* Key Strengths */}
            <Section title="Your Key Strengths" icon="💪" accent={p.color}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {p.strengths.map(s => <Tag key={s} color={p.color}>{s}</Tag>)}
              </div>
            </Section>

            {/* Quick next step */}
            <div style={{
              padding: '1.5rem 2rem',
              borderRadius: '6px',
              background: `linear-gradient(135deg, ${p.color}12, ${p.color}06)`,
              border: `1px solid ${p.color}25`,
            }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '1.5rem' }}>💡</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-dark)', marginBottom: '0.4rem' }}>
                    Your Next Step
                  </div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--text-mid)', lineHeight: 1.65, margin: 0 }}>
                    {isStudent
                      ? `Explore the colleges and programs tailored for ${p.type.toLowerCase()}s — they'll sharpen your edge and open the right doors.`
                      : `Review the curated job opportunities below. Your profile aligns strongly with roles that reward your unique ${p.type.toLowerCase()} traits.`}
                  </p>
                </div>
              </div>
            </div>

            {/* Counsellors CTA for students */}
            {isStudent && onCounsellors && (
              <div style={{
                padding: '1.5rem 2rem',
                borderRadius: '6px',
                background: 'linear-gradient(135deg, rgba(45,107,107,0.1), rgba(45,107,107,0.04))',
                border: '1px solid rgba(45,107,107,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                flexWrap: 'wrap', gap: '1rem',
              }}>
                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1.5rem' }}>👥</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-dark)', marginBottom: '0.3rem' }}>
                      Talk to a Career Counsellor
                    </div>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-mid)', lineHeight: 1.6, margin: 0 }}>
                      Free 1-on-1 sessions with expert counsellors near you. Walk in with your results and walk out with a plan.
                    </p>
                  </div>
                </div>
                <button onClick={onCounsellors} style={{
                  background: 'var(--teal)', color: '#fff', border: 'none', borderRadius: '4px',
                  padding: '0.7rem 1.4rem', fontFamily: 'var(--font-body)', fontWeight: 600,
                  fontSize: '0.82rem', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  Book Free Session →
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab: SWOT */}
        {activeTab === 'swot' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="swot-grid">
              <SwotBox
                label="Strengths"
                items={p.strengths}
                color="#2d6b2d"
                bg="rgba(45,107,45,0.06)"
                icon="✅"
              />
              <SwotBox
                label="Weaknesses"
                items={p.weaknesses}
                color="#7c1d1d"
                bg="rgba(124,29,29,0.06)"
                icon="⚠️"
              />
              <SwotBox
                label="Opportunities"
                items={isStudent ? p.opportunities_student : p.opportunities_working}
                color="#1a4a7c"
                bg="rgba(26,74,124,0.06)"
                icon="🚀"
              />
              <SwotBox
                label="Threats"
                items={p.threats}
                color="#7c5a1a"
                bg="rgba(124,90,26,0.06)"
                icon="🔺"
              />
            </div>
            <p style={{
              marginTop: '1.25rem', textAlign: 'center',
              fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontStyle: 'italic',
              color: 'var(--text-muted)',
            }}>
              Opportunities are tailored to your {isStudent ? 'student' : 'professional'} journey.
            </p>
          </div>
        )}

        {/* Tab: Colleges */}
        {activeTab === 'colleges' && isStudent && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <Section title="Top College Programs for You" icon="🏛️" accent={p.color}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }} className="cards-grid">
                {p.colleges_student.map(c => <CollegeCard key={c.name} college={c} />)}
              </div>
            </Section>
            <div style={{
              padding: '1rem 1.5rem',
              borderRadius: '4px',
              background: 'rgba(255,255,255,0.45)',
              border: '1px solid rgba(0,0,0,0.07)',
              fontFamily: 'var(--font-body)', fontSize: '0.8rem',
              color: 'var(--text-muted)', lineHeight: 1.6,
            }}>
              💡 These programs are selected based on your personality type. Visit each school's official site for current admissions information and programme details.
            </div>
          </div>
        )}

        {/* Tab: Jobs */}
        {activeTab === 'jobs' && !isStudent && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <Section title="Job Opportunities Matched to You" icon="💼" accent={p.color}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {p.jobs_working.map(j => <JobCard key={j.title + j.company} job={j} />)}
              </div>
            </Section>
            <div style={{
              padding: '1rem 1.5rem',
              borderRadius: '4px',
              background: 'rgba(255,255,255,0.45)',
              border: '1px solid rgba(0,0,0,0.07)',
              fontFamily: 'var(--font-body)', fontSize: '0.8rem',
              color: 'var(--text-muted)', lineHeight: 1.6,
            }}>
              💡 Salary ranges are illustrative benchmarks based on 2024 market data. Actual compensation varies by location, experience, and company. These roles match your dominant {p.type} profile.
            </div>
          </div>
        )}

        {/* Email report section */}
        <div style={{ marginTop: '2rem', padding: '1.5rem 2rem', background: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.65)', borderRadius: '6px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-dark)', marginBottom: '0.3rem' }}>
                📧 Email this report to yourself
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                Get a full copy of your personality type, SWOT analysis and recommendations in your inbox.
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem', flexShrink: 0 }}>
              {showEmailInput && !user?.email && (
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={emailInput}
                  onChange={e => setEmailInput(e.target.value)}
                  style={{
                    padding: '0.55rem 0.9rem', borderRadius: '4px',
                    border: '1.5px solid rgba(45,107,107,0.35)',
                    fontFamily: 'var(--font-body)', fontSize: '0.85rem',
                    color: 'var(--text-dark)', outline: 'none', width: '220px',
                    background: 'rgba(255,255,255,0.8)',
                  }}
                  onKeyDown={e => e.key === 'Enter' && handleSendReport()}
                  autoFocus
                />
              )}
              <button
                onClick={handleSendReport}
                disabled={emailStatus === 'sending' || emailStatus === 'sent'}
                style={{
                  padding: '0.65rem 1.4rem', borderRadius: '4px', border: 'none', cursor: emailStatus === 'sent' ? 'default' : 'pointer',
                  fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.82rem',
                  background: emailStatus === 'sent' ? '#2d7a2d' : emailStatus === 'error' ? '#8a1a1a' : 'var(--teal)',
                  color: '#fff', transition: 'all 0.2s', minWidth: '140px', textAlign: 'center',
                  opacity: emailStatus === 'sending' ? 0.7 : 1,
                }}
              >
                {emailStatus === 'sending' ? '⏳ Sending…'
                  : emailStatus === 'sent'    ? '✓ Report sent!'
                  : emailStatus === 'error'   ? '✗ Try again'
                  : '📨 Send Report'}
              </button>
            </div>
          </div>
          {emailStatus === 'sent' && (
            <div style={{ marginTop: '0.75rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: '#2d7a2d', fontWeight: 500 }}>
              ✓ Check your inbox — your Pathfinder career report is on its way.
            </div>
          )}
          {emailStatus === 'error' && (
            <div style={{ marginTop: '0.75rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: '#8a1a1a' }}>
              Something went wrong. Check your EmailJS config in .env and try again.
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
          <button onClick={onRetake} style={{
            background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(0,0,0,0.12)', borderRadius: '3px',
            padding: '0.75rem 1.75rem',
            fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem',
            color: 'var(--text-dark)', cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.8)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.55)'}
          >
            ↺ Retake Assessment
          </button>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              background: p.color,
              border: 'none', borderRadius: '3px',
              padding: '0.75rem 1.75rem',
              fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem',
              color: '#fff', cursor: 'pointer',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Back to Top ↑
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .swot-grid { grid-template-columns: 1fr !important; }
          .cards-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
