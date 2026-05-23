import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import LoginForm from './LoginForm'
import SignupForm from './SignupForm'

export default function AuthModal() {
  const { authModal, closeAuth } = useAuth()
  const [mode, setMode] = useState(authModal?.mode || 'signup')

  if (!authModal) return null

  return (
    <div className="overlay" onClick={e => { if (e.target === e.currentTarget) closeAuth() }}>
      <div style={{
        background: 'var(--off-white)',
        borderRadius: '8px',
        padding: '2.5rem',
        maxWidth: '440px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        animation: 'slideUp 0.3s var(--ease-smooth)',
        position: 'relative',
      }}>
        {/* Close */}
        <button
          onClick={closeAuth}
          style={{
            position: 'absolute', top: '1.25rem', right: '1.25rem',
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-muted)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', padding: '0.25rem', borderRadius: '4px',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.06)'}
          onMouseLeave={e => e.currentTarget.style.background = 'none'}
          aria-label="Close"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M2 2L16 16M16 2L2 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        <div style={{ width: '40px', height: '3px', background: 'var(--maroon)', marginBottom: '1.5rem', borderRadius: '2px' }} />

        {mode === 'login' ? (
          <LoginForm onSwitch={() => setMode('signup')} />
        ) : (
          <SignupForm onSwitch={() => setMode('login')} />
        )}

        <div style={{
          marginTop: '1.5rem', paddingTop: '1.25rem',
          borderTop: '1px solid rgba(0,0,0,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem',
        }}>
          {['🔒 Secure', '✦ Free plan', '🌱 No spam'].map(badge => (
            <span key={badge} style={{
              fontFamily: 'var(--font-body)', fontSize: '0.72rem',
              color: 'var(--text-muted)', fontWeight: 500,
            }}>{badge}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
