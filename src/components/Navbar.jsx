import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ onStartAssessment, onCounsellors, onResumeAnalyser, onHome, currentPage }) {
  const { user, logout, openLogin } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const NAV_LINKS = [
    { label: 'Home',        action: onHome,            href: null },
    { label: 'Assessment',  action: onStartAssessment, href: null },
    { label: 'Resume',      action: onResumeAnalyser,  href: null },
    { label: 'Counsellors', action: onCounsellors,     href: null, highlight: true },
  ]

  function handleNav(link) {
    if (link.action) link.action()
    else if (link.href) window.location.hash = link.href.replace('#','')
    setMenuOpen(false)
  }

  const scrolledBg   = 'rgba(13,26,31,0.96)'
  const transparentBg = 'transparent'

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 900,
      background: scrolled ? scrolledBg : transparentBg,
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(94,196,196,0.12)' : 'none',
      transition: 'all 0.35s cubic-bezier(0.25,0.46,0.45,0.94)',
    }}>
      <nav style={{
        maxWidth: '1280px', margin: '0 auto', padding: '0 2rem',
        height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>

        {/* ── Logo — leftmost ── */}
        <button onClick={onHome} style={{
          display: 'flex', alignItems: 'center', gap: '0.55rem',
          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          flexShrink: 0,
        }}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="rgba(94,196,196,0.5)" strokeWidth="1.5"/>
            <path d="M16 4 L20 12 L28 14 L22 20 L23.5 28 L16 24 L8.5 28 L10 20 L4 14 L12 12 Z"
              fill="none" stroke="rgba(94,196,196,0.9)" strokeWidth="1.8" strokeLinejoin="round"/>
            <circle cx="16" cy="16" r="3" fill="rgba(94,196,196,1)"/>
            <line x1="16" y1="4" x2="16" y2="8" stroke="rgba(94,196,196,1)" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700,
            color: 'rgba(220,240,240,1)', letterSpacing: '-0.02em',
          }}>
            Pathfinder
          </span>
        </button>

        {/* ── Desktop nav links — centre ── */}
        <ul style={{
          display: 'flex', alignItems: 'center', gap: '0.1rem',
          listStyle: 'none', margin: 0, padding: 0,
        }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <li key={link.label}>
              <button
                onClick={() => handleNav(link)}
                style={{
                  display: 'block', padding: '0.4rem 0.9rem',
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                  fontWeight: link.highlight ? 600 : 500,
                  color: link.highlight ? 'rgba(94,196,196,1)' : 'rgba(180,210,220,0.85)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  borderRadius: '2px', transition: 'color 0.2s, background 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'rgba(94,196,196,1)'
                  e.currentTarget.style.background = 'rgba(94,196,196,0.08)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = link.highlight ? 'rgba(94,196,196,1)' : 'rgba(180,210,220,0.85)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* ── Right area ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
          {user ? (
            /* ── Logged-in: Dashboard | Avatar | Sign out ── */
            <>
              <button onClick={onCounsellors} style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                background: 'rgba(94,196,196,0.08)',
                border: '1px solid rgba(94,196,196,0.22)',
                borderRadius: '3px', padding: '0.4rem 0.9rem',
                fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 600,
                color: 'rgba(94,196,196,0.9)', cursor: 'pointer', transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(94,196,196,0.16)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(94,196,196,0.08)'}
              >
                Dashboard
              </button>

              {/* Avatar initial */}
              <div style={{
                width: '34px', height: '34px', borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(94,196,196,0.9), rgba(45,107,107,0.8))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#0d1a1f', fontFamily: 'var(--font-body)', fontWeight: 800,
                fontSize: '0.85rem', flexShrink: 0,
                boxShadow: '0 0 12px rgba(94,196,196,0.3)',
              }}>
                {(user.displayName?.[0] || user.email?.[0] || 'U').toUpperCase()}
              </div>

              {/* Sign out */}
              <button onClick={logout} style={{
                background: 'none',
                border: '1px solid rgba(94,196,196,0.2)',
                borderRadius: '2px', padding: '0.35rem 0.75rem',
                fontSize: '0.78rem', cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                color: 'rgba(140,190,200,0.7)',
                transition: 'color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'rgba(94,196,196,1)'; e.currentTarget.style.borderColor = 'rgba(94,196,196,0.5)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(140,190,200,0.7)'; e.currentTarget.style.borderColor = 'rgba(94,196,196,0.2)' }}
              >
                Sign out
              </button>
            </>
          ) : (
            /* ── Logged-out: Get Started only ── */
            <button
              onClick={onStartAssessment}
              style={{
                padding: '0.6rem 1.5rem',
                background: 'rgba(94,196,196,1)',
                color: '#0d1a1f',
                border: 'none', borderRadius: '2px',
                fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 700,
                cursor: 'pointer', transition: 'all 0.2s ease',
                boxShadow: '0 0 20px rgba(94,196,196,0.3)',
                letterSpacing: '0.01em',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(130,220,220,1)'; e.currentTarget.style.boxShadow = '0 0 32px rgba(94,196,196,0.5)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(94,196,196,1)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(94,196,196,0.3)' }}
            >
              Get Started →
            </button>
          )}

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            display: 'none', background: 'none', border: 'none',
            cursor: 'pointer', padding: '0.25rem',
          }} className="hamburger" aria-label="Toggle menu">
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <rect width="22" height="2" rx="1" fill="rgba(94,196,196,0.8)"/>
              <rect y="7" width="16" height="2" rx="1" fill="rgba(94,196,196,0.8)"/>
              <rect y="14" width="22" height="2" rx="1" fill="rgba(94,196,196,0.8)"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div style={{
          background: 'rgba(13,26,31,0.98)', backdropFilter: 'blur(16px)',
          borderTop: '1px solid rgba(94,196,196,0.12)', padding: '1rem 2rem',
        }}>
          {NAV_LINKS.map(link => (
            <button key={link.label}
              onClick={() => handleNav(link)}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '0.75rem 0', fontFamily: 'var(--font-body)',
                fontSize: '0.9rem', fontWeight: link.highlight ? 600 : 500,
                color: link.highlight ? 'rgba(94,196,196,1)' : 'rgba(180,210,220,0.85)',
                background: 'none', border: 'none',
                borderBottom: '1px solid rgba(94,196,196,0.08)', cursor: 'pointer',
              }}>
              {link.label}
            </button>
          ))}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            {user ? (
              <>
                <button onClick={() => { onCounsellors(); setMenuOpen(false) }} style={{
                  flex: 1, padding: '0.65rem',
                  background: 'rgba(94,196,196,0.08)',
                  border: '1px solid rgba(94,196,196,0.22)', borderRadius: '3px',
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                  color: 'rgba(94,196,196,0.9)', cursor: 'pointer', fontWeight: 600,
                }}>
                  Dashboard
                </button>
                <button onClick={() => { logout(); setMenuOpen(false) }} style={{
                  flex: 1, padding: '0.65rem', background: 'none',
                  border: '1px solid rgba(94,196,196,0.2)', borderRadius: '3px',
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                  color: 'rgba(140,190,200,0.7)', cursor: 'pointer',
                }}>
                  Sign out
                </button>
              </>
            ) : (
              <button onClick={() => { onStartAssessment(); setMenuOpen(false) }} style={{
                flex: 1, padding: '0.65rem',
                background: 'rgba(94,196,196,1)', color: '#0d1a1f',
                border: 'none', borderRadius: '2px',
                fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 700,
                cursor: 'pointer',
              }}>
                Get Started →
              </button>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </header>
  )
}
