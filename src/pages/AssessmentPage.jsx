import { useState } from 'react'
import { QUESTIONS } from '../data/assessmentData'

const TOTAL = QUESTIONS.length

export default function AssessmentPage({ onComplete, onHome }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [selected, setSelected] = useState(null)
  const [animating, setAnimating] = useState(false)
  const [direction, setDirection] = useState('forward')

  const question = QUESTIONS[step]
  const progress = ((step) / (TOTAL - 1)) * 100

  function handleSelect(value) {
    setSelected(value)
  }

  function handleNext() {
    if (!selected || animating) return
    const newAnswers = { ...answers, [question.id]: selected }
    setAnswers(newAnswers)
    setAnimating(true)
    setDirection('forward')

    setTimeout(() => {
      if (step < TOTAL - 1) {
        setStep(s => s + 1)
        setSelected(newAnswers[QUESTIONS[step + 1]?.id] || null)
      } else {
        onComplete(newAnswers)
      }
      setAnimating(false)
    }, 320)
  }

  function handleBack() {
    if (step === 0 || animating) return
    setAnimating(true)
    setDirection('back')
    setTimeout(() => {
      setStep(s => s - 1)
      setSelected(answers[QUESTIONS[step - 1].id] || null)
      setAnimating(false)
    }, 320)
  }

  const isRole = question.type === 'role'

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(145deg, #cdd9e2 0%, #b8cad6 40%, #a8beca 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '5rem 1.5rem 3rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background orbs */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(circle at 15% 85%, rgba(44,107,107,0.12) 0%, transparent 50%), radial-gradient(circle at 85% 15%, rgba(255,255,255,0.18) 0%, transparent 50%)',
      }} />

      {/* Header */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(205,217,226,0.88)', backdropFilter: 'blur(14px)',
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
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-dark)' }}>
            Pathfinder
          </span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            {step + 1} of {TOTAL}
          </span>
          <div style={{ width: '120px', height: '4px', background: 'rgba(0,0,0,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: '2px',
              background: 'linear-gradient(90deg, var(--teal), var(--maroon))',
              width: `${progress}%`,
              transition: 'width 0.5s cubic-bezier(0.25,0.46,0.45,0.94)',
            }} />
          </div>
        </div>
      </div>

      {/* Card */}
      <div style={{
        width: '100%', maxWidth: isRole ? '640px' : '720px',
        opacity: animating ? 0 : 1,
        transform: animating
          ? direction === 'forward' ? 'translateY(-16px)' : 'translateY(16px)'
          : 'translateY(0)',
        transition: 'opacity 0.3s ease, transform 0.3s ease',
      }}>
        {/* Step indicator */}
        <div style={{ display: 'flex', gap: '0.3rem', marginBottom: '2rem', justifyContent: 'center' }}>
          {QUESTIONS.map((_, i) => (
            <div key={i} style={{
              height: '3px',
              width: i === step ? '24px' : '8px',
              borderRadius: '2px',
              background: i <= step ? 'var(--teal)' : 'rgba(0,0,0,0.15)',
              transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
            }} />
          ))}
        </div>

        {/* Question */}
        <div style={{
          background: 'rgba(255,255,255,0.55)',
          backdropFilter: 'blur(20px)',
          borderRadius: '6px',
          border: '1px solid rgba(255,255,255,0.7)',
          padding: isRole ? '3rem' : '2.5rem',
          boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
        }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600,
            letterSpacing: '0.12em', color: 'var(--teal)', textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}>
            {isRole ? 'Step 1 · Foundation' : `Question ${step} of ${TOTAL - 1}`}
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: isRole ? '1.9rem' : '1.6rem',
            fontWeight: 700, color: 'var(--text-dark)', lineHeight: 1.25,
            marginBottom: '0.6rem', letterSpacing: '-0.02em',
          }}>
            {question.text}
          </h2>

          {question.subtitle && (
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-muted)',
              marginBottom: '1.75rem', lineHeight: 1.6,
            }}>
              {question.subtitle}
            </p>
          )}

          {!question.subtitle && <div style={{ marginBottom: '1.5rem' }} />}

          {/* Options */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: isRole ? '1fr 1fr' : '1fr',
            gap: '0.75rem',
          }} className="options-grid">
            {question.options.map(opt => {
              const isChosen = selected === opt.value
              return (
                <button
                  key={opt.value}
                  onClick={() => handleSelect(opt.value)}
                  style={{
                    display: 'flex',
                    alignItems: isRole ? 'flex-start' : 'center',
                    gap: isRole ? '1rem' : '0.75rem',
                    padding: isRole ? '1.25rem 1.25rem' : '0.875rem 1.1rem',
                    borderRadius: '4px',
                    border: isChosen
                      ? '2px solid var(--teal)'
                      : '2px solid rgba(0,0,0,0.08)',
                    background: isChosen
                      ? 'rgba(45,107,107,0.08)'
                      : 'rgba(255,255,255,0.5)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease',
                    transform: isChosen ? 'scale(1.01)' : 'scale(1)',
                    boxShadow: isChosen ? '0 0 0 3px rgba(45,107,107,0.12)' : 'none',
                  }}
                  onMouseEnter={e => {
                    if (!isChosen) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.75)'
                      e.currentTarget.style.borderColor = 'rgba(0,0,0,0.18)'
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isChosen) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.5)'
                      e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)'
                    }
                  }}
                >
                  {isRole && opt.icon && (
                    <span style={{ fontSize: '1.75rem', lineHeight: 1, flexShrink: 0, marginTop: '0.1rem' }}>{opt.icon}</span>
                  )}
                  {!isRole && (
                    <div style={{
                      width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
                      border: isChosen ? '2px solid var(--teal)' : '2px solid rgba(0,0,0,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: isChosen ? 'var(--teal)' : 'transparent',
                      transition: 'all 0.2s ease',
                    }}>
                      {isChosen && (
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fff' }} />
                      )}
                    </div>
                  )}
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-body)', fontWeight: isRole ? 600 : 500,
                      fontSize: isRole ? '1rem' : '0.9rem',
                      color: isChosen ? 'var(--teal)' : 'var(--text-dark)',
                      transition: 'color 0.2s',
                    }}>
                      {opt.label}
                    </div>
                    {opt.desc && (
                      <div style={{
                        fontFamily: 'var(--font-body)', fontSize: '0.8rem',
                        color: 'var(--text-muted)', marginTop: '0.2rem', lineHeight: 1.5,
                      }}>
                        {opt.desc}
                      </div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem' }}>
            <button
              onClick={handleBack}
              disabled={step === 0}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                background: 'none', border: 'none', cursor: step === 0 ? 'not-allowed' : 'pointer',
                fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500,
                color: step === 0 ? 'rgba(0,0,0,0.2)' : 'var(--text-mid)',
                padding: '0.5rem 0', transition: 'color 0.2s',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back
            </button>

            <button
              onClick={handleNext}
              disabled={!selected}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                background: selected ? 'var(--teal)' : 'rgba(0,0,0,0.1)',
                color: selected ? '#fff' : 'rgba(0,0,0,0.3)',
                border: 'none', borderRadius: '3px',
                padding: '0.7rem 1.75rem',
                fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem',
                cursor: selected ? 'pointer' : 'not-allowed',
                transition: 'all 0.25s ease',
                transform: selected ? 'none' : 'none',
                letterSpacing: '0.01em',
              }}
              onMouseEnter={e => { if (selected) e.currentTarget.style.background = 'var(--teal-light)' }}
              onMouseLeave={e => { if (selected) e.currentTarget.style.background = 'var(--teal)' }}
            >
              {step === TOTAL - 1 ? 'See my results' : 'Continue'}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Footer hint */}
        <p style={{
          textAlign: 'center', marginTop: '1.25rem',
          fontFamily: 'var(--font-body)', fontSize: '0.75rem',
          color: 'rgba(0,0,0,0.35)', fontStyle: 'italic',
        }}>
          No right or wrong answers — trust your first instinct.
        </p>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .options-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
