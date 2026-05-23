import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function SignupForm({ onSwitch }) {
  const { signup, loading } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!name || !email || !password) { setError('Please fill in all fields.'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    try {
      await signup(email, password, name)
    } catch (err) {
      setError('Something went wrong. Please try again.')
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '1.5px solid rgba(0,0,0,0.15)',
    borderRadius: '4px',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    outline: 'none',
    background: '#fff',
    color: 'var(--text-dark)',
    transition: 'border-color 0.2s',
  }

  return (
    <div>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.6rem',
        fontWeight: 700,
        color: 'var(--text-dark)',
        marginBottom: '0.3rem',
      }}>
        Start your journey
      </h2>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.875rem',
        color: 'var(--text-muted)',
        marginBottom: '1.75rem',
      }}>
        Free forever · No credit card needed
      </p>

      {error && (
        <div style={{
          padding: '0.65rem 1rem',
          background: '#fef2f2',
          border: '1px solid #fca5a5',
          borderRadius: '4px',
          color: '#b91c1c',
          fontFamily: 'var(--font-body)',
          fontSize: '0.82rem',
          marginBottom: '1rem',
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label style={{
            display: 'block',
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            fontWeight: 500,
            color: 'var(--text-mid)',
            marginBottom: '0.4rem',
          }}>
            Full name
          </label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Alex Morgan"
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = 'var(--teal)'}
            onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.15)'}
          />
        </div>
        <div>
          <label style={{
            display: 'block',
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            fontWeight: 500,
            color: 'var(--text-mid)',
            marginBottom: '0.4rem',
          }}>
            Email address
          </label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = 'var(--teal)'}
            onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.15)'}
          />
        </div>
        <div>
          <label style={{
            display: 'block',
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            fontWeight: 500,
            color: 'var(--text-mid)',
            marginBottom: '0.4rem',
          }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Min. 6 characters"
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = 'var(--teal)'}
            onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.15)'}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary"
          style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}
        >
          {loading ? 'Creating account…' : 'Create free account →'}
        </button>
      </form>

      <p style={{
        textAlign: 'center',
        marginTop: '1.25rem',
        fontFamily: 'var(--font-body)',
        fontSize: '0.85rem',
        color: 'var(--text-muted)',
      }}>
        Already have an account?{' '}
        <button onClick={onSwitch} style={{
          background: 'none',
          border: 'none',
          color: 'var(--teal)',
          fontFamily: 'var(--font-body)',
          fontSize: '0.85rem',
          fontWeight: 600,
          cursor: 'pointer',
          textDecoration: 'underline',
        }}>
          Sign in
        </button>
      </p>
    </div>
  )
}
