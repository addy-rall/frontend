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
    { label: 'Home',        action: onHome,             href: null },
    { label: 'For Students',href: '#grow',              action: null },
    { label: 'For Graduates',href: '#thrive',           action: null },
    { label: 'Assessment',  action: onStartAssessment,  href: null },
    { label: 'Resume',      action: onResumeAnalyser,   href: null },
    { label: 'Counsellors', action: onCounsellors,      href: null, highlight: true },
    { label: 'Resources',   href: '#achieve',           action: null },
  ]

  function handleNav(link) {
    if (link.action) link.action()
    else if (link.href) window.location.hash = link.href.replace('#','')
    setMenuOpen(false)
  }

  const navBg = scrolled
    ? 'rgba(205,217,226,0.94)'
    : 'transparent'

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 900,
      background: navBg,
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(0,0,0,0.08)' : 'none',
      transition: 'all 0.35s cubic-bezier(0.25,0.46,0.45,0.94)',
    }}>
      <nav style={{
        maxWidth: '1280px', margin: '0 auto', padding: '0 2rem',
        height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <button onClick={onHome} style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
        }}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="#2d6b6b" strokeWidth="1.5" opacity="0.3"/>
            <path d="M16 4 L20 12 L28 14 L22 20 L23.5 28 L16 24 L8.5 28 L10 20 L4 14 L12 12 Z"
              fill="none" stroke="#2d6b6b" strokeWidth="1.8" strokeLinejoin="round" opacity="0.8"/>
            <circle cx="16" cy="16" r="3" fill="#2d6b6b"/>
            <line x1="16" y1="4" x2="16" y2="8" stroke="#2d6b6b" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700,
            color: 'var(--text-dark)', letterSpacing: '-0.02em',
          }}>
            Pathfinder
          </span>
        </button>

        {/* Desktop nav links */}
        <ul style={{
          display: 'flex', alignItems: 'center', gap: '0.1rem',
          listStyle: 'none', margin: 0, padding: 0,
        }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <li key={link.label}>
              <button
                onClick={() => handleNav(link)}
                style={{
                  display: 'block', padding: '0.4rem 0.85rem',
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: link.highlight ? 600 : 500,
                  color: link.highlight ? 'var(--teal)' : 'var(--text-mid)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  borderRadius: '2px', transition: 'color 0.2s, background 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--maroon)'
                  e.currentTarget.style.background = 'rgba(124,29,29,0.06)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = link.highlight ? 'var(--teal)' : 'var(--text-mid)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                {link.label === 'Counsellors' ? '👥 ' + link.label : link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Auth area */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {user ? (
            /* Logged-in state */
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button onClick={onCounsellors} style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                background: 'rgba(45,107,107,0.1)', border: '1px solid rgba(45,107,107,0.2)',
                borderRadius: '3px', padding: '0.4rem 0.85rem',
                fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 600,
                color: 'var(--teal)', cursor: 'pointer', transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(45,107,107,0.18)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(45,107,107,0.1)'}
              >
                👥 Counsellors
              </button>
              <button onClick={onStartAssessment} className="btn-primary" style={{ fontSize: '0.8rem', padding: '0.5rem 1.1rem' }}>
                Assessment
              </button>
              {/* Avatar + logout */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  width: '34px', height: '34px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--teal), var(--maroon))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.85rem',
                  cursor: 'default', flexShrink: 0,
                }}>
                  {(user.displayName?.[0] || user.email?.[0] || 'U').toUpperCase()}
                </div>
                <button onClick={logout} style={{
                  background: 'none', border: '1px solid rgba(0,0,0,0.18)', borderRadius: '2px',
                  padding: '0.35rem 0.75rem', fontSize: '0.78rem', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', color: 'var(--text-muted)', transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--maroon)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            /* Logged-out state */
            <>
              <button onClick={openLogin} style={{
                background: 'none', border: 'none',
                fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500,
                color: 'var(--text-mid)', cursor: 'pointer', padding: '0.4rem 0.75rem',
              }}>
                Sign in
              </button>
              <button onClick={onStartAssessment} className="btn-primary" style={{ fontSize: '0.875rem', padding: '0.6rem 1.4rem' }}>
                Take Assessment
              </button>
            </>
          )}

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            display: 'none', background: 'none', border: 'none',
            cursor: 'pointer', padding: '0.25rem',
          }} className="hamburger" aria-label="Toggle menu">
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <rect width="22" height="2" rx="1" fill="var(--text-dark)"/>
              <rect y="7" width="16" height="2" rx="1" fill="var(--text-dark)"/>
              <rect y="14" width="22" height="2" rx="1" fill="var(--text-dark)"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(205,217,226,0.98)', backdropFilter: 'blur(12px)',
          borderTop: '1px solid rgba(0,0,0,0.08)', padding: '1rem 2rem',
        }}>
          {NAV_LINKS.map(link => (
            <button key={link.label}
              onClick={() => handleNav(link)}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '0.75rem 0', fontFamily: 'var(--font-body)',
                fontSize: '0.9rem', fontWeight: link.highlight ? 600 : 500,
                color: link.highlight ? 'var(--teal)' : 'var(--text-mid)',
                background: 'none', border: 'none',
                borderBottom: '1px solid rgba(0,0,0,0.06)', cursor: 'pointer',
              }}>
              {link.label === 'Counsellors' ? '👥 ' + link.label : link.label}
            </button>
          ))}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            {user ? (
              <button onClick={() => { logout(); setMenuOpen(false) }}
                style={{
                  flex: 1, padding: '0.65rem', background: 'none',
                  border: '1px solid rgba(0,0,0,0.18)', borderRadius: '3px',
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem', cursor: 'pointer',
                }}>
                Sign out
              </button>
            ) : (
              <>
                <button onClick={() => { openLogin(); setMenuOpen(false) }}
                  style={{
                    flex: 1, padding: '0.65rem', background: 'none',
                    border: '1px solid rgba(0,0,0,0.18)', borderRadius: '3px',
                    fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                    fontWeight: 500, color: 'var(--text-mid)', cursor: 'pointer',
                  }}>
                  Sign in
                </button>
                <button onClick={() => { onStartAssessment(); setMenuOpen(false) }}
                  className="btn-primary" style={{ flex: 1 }}>
                  Take Assessment
                </button>
              </>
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
