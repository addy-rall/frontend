import { useState, useEffect } from 'react'

const STAGES = [
  { id: 'seed', label: 'SEED', num: '01' },
  { id: 'grow', label: 'GROW', num: '02' },
  { id: 'thrive', label: 'THRIVE', num: '03' },
  { id: 'achieve', label: 'ACHIEVE', num: '04' },
]

export default function StageTracker() {
  const [active, setActive] = useState('seed')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { threshold: 0.4 }
    )

    STAGES.forEach(stage => {
      const el = document.getElementById(stage.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const activeIndex = STAGES.findIndex(s => s.id === active)

  return (
    <div style={{
      position: 'fixed',
      left: '2rem',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 800,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 0,
    }} className="stage-tracker">
      {STAGES.map((stage, i) => {
        const isActive = stage.id === active
        const isPast = i < activeIndex

        return (
          <div key={stage.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* Stage label + dot */}
            <a href={`#${stage.id}`} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.2rem',
              textDecoration: 'none',
              padding: '0.3rem',
            }}>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.55rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: isActive ? 'var(--text-dark)' : 'rgba(247, 243, 243, 0.35)',
                transition: 'color 0.3s',
                lineHeight: 1,
              }}>
                {stage.num}
              </span>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.5rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                color: isActive ? 'var(--text-dark)' : 'rgba(238, 243, 244, 0.98)',
                transition: 'color 0.3s',
                lineHeight: 1,
              }}>
                {stage.label}
              </span>
              {/* Dot */}
              <div style={{
                width: isActive ? '10px' : '7px',
                height: isActive ? '10px' : '7px',
                borderRadius: '50%',
                background: isActive
                  ? 'var(--text-dark)'
                  : isPast
                  ? 'rgba(251, 249, 249, 0.91)'
                  : 'rgba(249, 243, 243, 0.8)',
                transition: 'all 0.35s',
                marginTop: '0.15rem',
              }} />
            </a>

            {/* Connector line (not after last) */}
            {i < STAGES.length - 1 && (
              <div style={{
                width: '1px',
                height: '2.8rem',
                background: `linear-gradient(to bottom,
                  ${isPast || isActive ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.18)'},
                  ${isPast ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.15)'}
                )`,
                transition: 'all 0.5s',
              }} />
            )}
          </div>
        )
      })}

      <style>{`
        @media (max-width: 900px) {
          .stage-tracker { display: none !important; }
        }
      `}</style>
    </div>
  )
}
