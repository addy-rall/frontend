import { useState, useRef, useEffect } from 'react'

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'ai',
    text: "Hi! I'm your Pathfinder AI. I help you discover the right career path. What's on your mind today?",
  },
]

const QUICK_PROMPTS = [
  'What careers suit me?',
  'How to write a CV?',
  'Top skills for 2025?',
  'Career change advice',
]

const AI_RESPONSES = {
  default: "Great question! Based on your interests, I'd recommend exploring roles in technology, design, or consulting. Would you like me to create a personalized roadmap for you?",
  cv: "For a standout CV: keep it to 1–2 pages, use strong action verbs, quantify achievements (e.g., 'grew sales by 30%'), and tailor it to each role. Need a CV template?",
  skills: "The most in-demand skills for 2025 include AI literacy, data analysis, cloud computing, UX design, and strong communication. Which area interests you most?",
  change: "Career transitions take courage! Start by identifying transferable skills, upskill in your new field, build a portfolio project, and leverage networking. What industry are you moving toward?",
}

function getResponse(text) {
  const lower = text.toLowerCase()
  if (lower.includes('cv') || lower.includes('resume')) return AI_RESPONSES.cv
  if (lower.includes('skill')) return AI_RESPONSES.skills
  if (lower.includes('change') || lower.includes('transition')) return AI_RESPONSES.change
  return AI_RESPONSES.default
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  const sendMessage = async (text = input) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text: trimmed }])
    setInput('')
    setTyping(true)

    await new Promise(r => setTimeout(r, 1000 + Math.random() * 600))

    setMessages(prev => [...prev, {
      id: Date.now() + 1,
      role: 'ai',
      text: getResponse(trimmed),
    }])
    setTyping(false)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Open career chat"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'var(--maroon)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(124,29,29,0.35)',
          zIndex: 950,
          transition: 'transform 0.25s var(--ease-bounce), box-shadow 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }}
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 4L16 16M16 4L4 16" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C6.48 2 2 6.03 2 11C2 13.64 3.19 16.03 5.11 17.69L4 22L9.05 19.95C9.99 20.3 11 20.5 12 20.5C17.52 20.5 22 16.47 22 11C22 5.53 17.52 2 12 2Z" fill="white"/>
          </svg>
        )}
      </button>

      {/* Pulse ring */}
      {!open && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          border: '2px solid var(--maroon)',
          zIndex: 949,
          animation: 'pulse-ring 2.5s ease-out infinite',
          pointerEvents: 'none',
        }} />
      )}

      {/* Chat panel */}
      {open && (
        <div style={{
          position: 'fixed',
          bottom: '6rem',
          right: '2rem',
          width: 'min(380px, calc(100vw - 2rem))',
          height: '520px',
          background: 'var(--off-white)',
          borderRadius: '12px',
          boxShadow: '0 24px 64px rgba(0,0,0,0.18)',
          zIndex: 950,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'slideUp 0.3s var(--ease-smooth)',
        }}>
          {/* Header */}
          <div style={{
            padding: '1rem 1.25rem',
            background: 'var(--maroon)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
            }}>
              🧭
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, color: '#fff', fontSize: '0.9rem' }}>
                Career AI
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'rgba(255,255,255,0.7)' }}>
                Online · Powered by Pathfinder
              </div>
            </div>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}>
            {messages.map(msg => (
              <div key={msg.id} style={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
              }}>
                <div style={{
                  padding: '0.65rem 0.95rem',
                  borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '4px 14px 14px 14px',
                  background: msg.role === 'user' ? 'var(--maroon)' : '#fff',
                  color: msg.role === 'user' ? '#fff' : 'var(--text-dark)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.82rem',
                  lineHeight: 1.55,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {typing && (
              <div style={{ alignSelf: 'flex-start', maxWidth: '80%' }}>
                <div style={{
                  padding: '0.65rem 0.95rem',
                  borderRadius: '4px 14px 14px 14px',
                  background: '#fff',
                  display: 'flex',
                  gap: '4px',
                  alignItems: 'center',
                }}>
                  {[0, 0.15, 0.3].map((delay, i) => (
                    <div key={i} style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: 'var(--text-muted)',
                      animation: `float 1.2s ease-in-out ${delay}s infinite`,
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          <div style={{
            padding: '0.5rem 1rem 0',
            display: 'flex',
            gap: '0.4rem',
            flexWrap: 'wrap',
          }}>
            {QUICK_PROMPTS.map(q => (
              <button key={q} onClick={() => sendMessage(q)} style={{
                padding: '0.28rem 0.7rem',
                borderRadius: '12px',
                border: '1px solid var(--maroon)',
                background: 'transparent',
                color: 'var(--maroon)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem',
                cursor: 'pointer',
                transition: 'all 0.15s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.target.style.background = 'var(--maroon)'; e.target.style.color = '#fff' }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--maroon)' }}>
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{
            padding: '0.75rem 1rem',
            borderTop: '1px solid rgba(0,0,0,0.08)',
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'flex-end',
          }}>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask me anything about your career..."
              rows={1}
              style={{
                flex: 1,
                border: '1.5px solid rgba(0,0,0,0.12)',
                borderRadius: '6px',
                padding: '0.6rem 0.85rem',
                fontFamily: 'var(--font-body)',
                fontSize: '0.82rem',
                outline: 'none',
                resize: 'none',
                background: '#fff',
                lineHeight: 1.5,
                maxHeight: '80px',
                color: 'var(--text-dark)',
              }}
            />
            <button
              onClick={() => sendMessage()}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '6px',
                background: 'var(--maroon)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'background 0.2s',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M14 8L2 2L5 8L2 14L14 8Z" fill="white"/>
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
