
const FEATURES = [
  { icon: '👤', title: 'Personalized Career Guidance' },
  { icon: '🎓', title: 'Skill Development Resources' },
  { icon: '💼', title: 'Curated Job Opportunities' },
  { icon: '💬', title: 'Expert Support Always' },
]

const FOOTER_LINKS = {
  Platform: ['Assessments', 'Career Paths', 'Skill Builder', 'Job Board', 'AI Counsellor'],
  Students: ['High School', 'University', 'Recent Grads', 'Career Switch', 'International'],
  Company: ['About Us', 'Careers', 'Press', 'Blog', 'Partners'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
}

export default function FooterCTA({ onStartAssessment, onCounsellors }) {

  return (
    <footer>
      {/* CTA Section */}
      <section style={{
        background: 'linear-gradient(160deg, #6b1a1a 0%, #7c1d1d 50%, #5a1515 100%)',
        padding: '6rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background texture */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 30% 50%, rgba(255,255,255,0.04) 0%, transparent 50%),
            radial-gradient(circle at 70% 50%, rgba(255,255,255,0.03) 0%, transparent 45%)
          `,
          pointerEvents: 'none',
        }} />

        {/* Decorative lines */}
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '5%',
          width: '200px',
          height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.1))',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '20%',
          right: '5%',
          width: '200px',
          height: '1px',
          background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.1))',
        }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <p className="reveal" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.5)',
            textTransform: 'uppercase',
            marginBottom: '1.25rem',
          }}>
            Begin today
          </p>

          <h2 className="reveal delay-1" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 3.4rem)',
            fontWeight: 700,
            lineHeight: 1.2,
            color: '#fff',
            marginBottom: '0.75rem',
            letterSpacing: '-0.02em',
          }}>
            Your Journey. Your Future. Our Compass.
          </h2>

          <p className="reveal delay-2" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.3rem, 3vw, 2rem)',
            fontWeight: 400,
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.8)',
            marginBottom: '2.5rem',
          }}>
            Let's{' '}
            <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>grow</span>
            {' '}together.
          </p>

          <button onClick={onStartAssessment} className="btn-gold reveal delay-3" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
            Get Started for Free →
          </button>

          {/* Feature icons */}
          <div className="reveal delay-4" style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2.5rem',
            marginTop: '3.5rem',
            flexWrap: 'wrap',
          }}>
            {FEATURES.map(feat => (
              <div key={feat.title} style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  border: '1.5px solid rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.1rem',
                }}>
                  {feat.icon}
                </div>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem',
                  color: 'rgba(255,255,255,0.55)',
                  textAlign: 'center',
                  maxWidth: '90px',
                  lineHeight: 1.4,
                }}>
                  {feat.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer links */}
      <div style={{
        background: '#0f0a06',
        padding: '4rem 2rem 2rem',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          {/* Logo + tagline */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                  <path d="M14 2C14 2 8 8 8 16C8 19.3 10.7 22 14 22C17.3 22 20 19.3 20 16C20 8 14 2 14 2Z" fill="#3d8080" opacity="0.8"/>
                  <path d="M14 22V26" stroke="#3d8080" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: '#fff' }}>
                  Pathfinder
                </span>
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', maxWidth: '220px', lineHeight: 1.6 }}>
                Helping people discover and grow into their most fulfilling careers.
              </p>
            </div>

            {/* Links grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, auto)', gap: '3rem' }} className="footer-links">
              {Object.entries(FOOTER_LINKS).map(([category, links]) => (
                <div key={category}>
                  <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                    {category}
                  </h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {links.map(link => (
                      <li key={link}>
                        <a href="#" style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.82rem',
                          color: 'rgba(255,255,255,0.45)',
                          textDecoration: 'none',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={e => e.target.style.color = '#fff'}
                        onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}>
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
              © 2025 Pathfinder. All rights reserved.
            </p>
            <div style={{ display: 'flex', gap: '1.25rem' }}>
              {['Twitter / X', 'LinkedIn', 'Instagram', 'YouTube'].map(social => (
                <a key={social} href="#" style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.75rem',
                  color: 'rgba(255,255,255,0.35)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.8)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-links {
            grid-template-columns: 1fr 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </footer>
  )
}
