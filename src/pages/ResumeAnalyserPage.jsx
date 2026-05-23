import { useState, useRef } from 'react'
import { PERSONALITIES } from '../data/assessmentData'

// ── Keyword → personality scorer ─────────────────────────────────
function scoreResume(text) {
  const t = text.toLowerCase()
  const scores = { innovator: 0, analyst: 0, leader: 0, creator: 0, helper: 0 }

  const keywords = {
    innovator: ['startup','product','launch','innovate','disrupt','prototype','agile','mvp','venture','pitch','founder','build','scale','growth hacking','product manager','roadmap'],
    analyst:   ['data','analysis','research','statistics','model','algorithm','python','sql','excel','quantitative','finance','report','insight','metrics','machine learning','tableau','power bi'],
    leader:    ['manage','led','team','director','strategy','operations','executive','stakeholder','cross-functional','budget','hire','mentor','coach','org','vp','head of'],
    creator:   ['design','figma','adobe','illustrate','brand','ux','ui','visual','creative','content','video','photography','art','typography','animation','sketch'],
    helper:    ['counsel','support','patient','volunteer','nurse','teach','social','community','welfare','psychology','therapy','advocate','care','education','non-profit','ngo'],
  }

  Object.entries(keywords).forEach(([type, words]) => {
    words.forEach(w => {
      const regex = new RegExp(w.replace(/\s+/g,'\\s+'), 'gi')
      const matches = (t.match(regex) || []).length
      scores[type] += matches
    })
  })

  return scores
}

function extractInfo(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)

  // Try to extract name (first non-empty line that's not an email/phone)
  const name = lines.find(l =>
    l.length > 2 && l.length < 60 &&
    !l.includes('@') && !l.match(/^\d/) && !l.match(/http/)
  ) || 'Candidate'

  // Extract email
  const emailMatch = text.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i)
  const email = emailMatch ? emailMatch[0] : null

  // Extract skills (lines after "skills" heading)
  const skillsIdx = lines.findIndex(l => /^skills/i.test(l))
  const skills = skillsIdx >= 0
    ? lines.slice(skillsIdx + 1, skillsIdx + 6).filter(l => l.length < 80)
    : []

  // Count years of experience mentions
  const expMatches = text.match(/(\d+)\+?\s*years?\s*(of\s*)?(experience|exp)/gi) || []

  // Education detection
  const hasDegree = /bachelor|master|phd|b\.?sc|m\.?sc|mba|degree|university|college/i.test(text)
  const isStudent = /student|studying|currently enrolled|expected graduation|class of 20/i.test(text)

  return { name, email, skills, expMatches, hasDegree, isStudent }
}

function getTopTypes(scores) {
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .filter(([, v]) => v > 0)
    .map(([k]) => k)
}

// ── Sub-components ────────────────────────────────────────────────
function ScoreBar({ label, value, max, color }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0
  return (
    <div style={{ marginBottom: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-mid)', fontWeight: 500 }}>{label}</span>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>{value} matches</span>
      </div>
      <div style={{ height: '6px', background: 'rgba(0,0,0,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: '3px',
          background: color, width: `${pct}%`,
          transition: 'width 1s cubic-bezier(0.25,0.46,0.45,0.94)',
        }} />
      </div>
    </div>
  )
}

function RecommendationCard({ title, subtitle, tag, accent, delay }) {
  return (
    <div style={{
      padding: '1rem 1.25rem',
      background: 'rgba(255,255,255,0.6)',
      border: `1px solid ${accent}22`,
      borderLeft: `3px solid ${accent}`,
      borderRadius: '4px',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      animationDelay: `${delay}ms`,
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 6px 20px ${accent}20` }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
    >
      <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-dark)', marginBottom: '0.2rem' }}>{title}</div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>{subtitle}</div>
      <span style={{
        display: 'inline-block', padding: '0.15rem 0.55rem',
        background: `${accent}18`, borderRadius: '2px',
        fontFamily: 'var(--font-body)', fontSize: '0.68rem', fontWeight: 600,
        color: accent, letterSpacing: '0.04em',
      }}>{tag}</span>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────
export default function ResumeAnalyserPage({ onHome, onAssessment, onCounsellors }) {
  const [stage, setStage]         = useState('upload')  // upload | analysing | results
  const [dragOver, setDragOver]   = useState(false)
  const [fileName, setFileName]   = useState(null)
  const [error, setError]         = useState(null)
  const [results, setResults]     = useState(null)
  const [progress, setProgress]   = useState(0)
  const fileRef                   = useRef()

  async function processFile(file) {
    if (!file) return
    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
      setError('Please upload a PDF file.')
      return
    }
    setFileName(file.name)
    setError(null)
    setStage('analysing')
    setProgress(0)

    // Simulate progress while reading
    const progInterval = setInterval(() => {
      setProgress(p => Math.min(p + 8, 85))
    }, 120)

    try {
      // Load pdf.js from CDN
      if (!window.pdfjsLib) {
        await new Promise((resolve, reject) => {
          const s = document.createElement('script')
          s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'
          s.onload = resolve
          s.onerror = reject
          document.head.appendChild(s)
        })
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
      }

      const arrayBuffer = await file.arrayBuffer()
      const pdf         = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise
      let fullText      = ''

      for (let i = 1; i <= pdf.numPages; i++) {
        const page    = await pdf.getPage(i)
        const content = await page.getTextContent()
        fullText += content.items.map(item => item.str).join(' ') + '\n'
      }

      clearInterval(progInterval)
      setProgress(100)

      setTimeout(() => {
        const scores  = scoreResume(fullText)
        const info    = extractInfo(fullText)
        const topTypes = getTopTypes(scores)
        const maxScore = Math.max(...Object.values(scores), 1)

        const primaryKey = topTypes[0] || 'analyst'
        const primary    = PERSONALITIES[primaryKey]
        const secondary  = topTypes[1] ? PERSONALITIES[topTypes[1]] : null

        setResults({ scores, info, primary, secondary, primaryKey, maxScore, fullText })
        setStage('results')
      }, 400)

    } catch (err) {
      clearInterval(progInterval)
      console.error(err)
      setError('Could not read the PDF. Make sure it contains selectable text (not a scanned image).')
      setStage('upload')
      setProgress(0)
    }
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }

  function handleFileChange(e) {
    processFile(e.target.files[0])
  }

  const scoreColors = {
    innovator: '#2d6b6b',
    analyst:   '#7c1d1d',
    leader:    '#c9933a',
    creator:   '#2a4a6b',
    helper:    '#2d6b2d',
  }

  const scoreLabels = {
    innovator: 'The Innovator',
    analyst:   'The Analyst',
    leader:    'The Leader',
    creator:   'The Creator',
    helper:    'The Helper',
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(145deg, #cdd9e2 0%, #b8cad6 45%, #a8beca 100%)',
      position: 'relative',
    }}>
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(circle at 75% 20%, rgba(45,107,107,0.1) 0%, transparent 50%), radial-gradient(circle at 15% 80%, rgba(255,255,255,0.15) 0%, transparent 45%)',
      }} />

      {/* Navbar */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 900,
        background: 'rgba(205,217,226,0.92)', backdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 2rem', height: '68px',
      }}>
        <button onClick={onHome} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'none', padding: 0 }}>
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="#2d6b6b" strokeWidth="1.5" opacity="0.3"/>
            <path d="M16 4 L20 12 L28 14 L22 20 L23.5 28 L16 24 L8.5 28 L10 20 L4 14 L12 12 Z" fill="none" stroke="#2d6b6b" strokeWidth="1.8" strokeLinejoin="round" opacity="0.8"/>
            <circle cx="16" cy="16" r="3" fill="#2d6b6b"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-dark)', letterSpacing: '-0.02em' }}>Pathfinder</span>
        </button>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={onAssessment} style={{ background: 'none', border: '1px solid rgba(0,0,0,0.18)', borderRadius: '3px', padding: '0.45rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-mid)', cursor: 'none' }}>Assessment</button>
          <button onClick={onCounsellors} style={{ background: 'none', border: '1px solid rgba(0,0,0,0.18)', borderRadius: '3px', padding: '0.45rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 500, color: 'var(--teal)', cursor: 'none' }}>👥 Counsellors</button>
          <button onClick={onHome} style={{ background: 'var(--teal)', border: 'none', borderRadius: '3px', padding: '0.45rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 600, color: '#fff', cursor: 'none' }}>← Home</button>
        </div>
      </div>

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '6rem 1.5rem 5rem', position: 'relative', zIndex: 1 }}>

        {/* Page header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.4)', backdropFilter: 'blur(8px)', padding: '0.4rem 1rem', borderRadius: '2px', marginBottom: '1.25rem', border: '1px solid rgba(255,255,255,0.6)' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', color: 'var(--teal)', textTransform: 'uppercase' }}>AI-Powered · Instant Results</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 700, color: 'var(--text-dark)', letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: '0.75rem' }}>
            Resume Analyser
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-mid)', lineHeight: 1.7, maxWidth: '520px' }}>
            Upload your CV and get instant personality-based career and college recommendations tailored to your experience.
          </p>
        </div>

        {/* ── UPLOAD STAGE ── */}
        {stage === 'upload' && (
          <div>
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
              style={{
                border: `2px dashed ${dragOver ? 'var(--teal)' : 'rgba(0,0,0,0.18)'}`,
                borderRadius: '8px',
                padding: '4rem 2rem',
                textAlign: 'center',
                background: dragOver ? 'rgba(45,107,107,0.06)' : 'rgba(255,255,255,0.45)',
                backdropFilter: 'blur(12px)',
                cursor: 'none',
                transition: 'all 0.25s ease',
                marginBottom: '1.5rem',
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '0.5rem' }}>
                Drop your resume here
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                or click to browse · PDF files only
              </div>
              <button style={{ background: 'var(--teal)', color: '#fff', border: 'none', borderRadius: '4px', padding: '0.75rem 2rem', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', cursor: 'none' }}>
                Choose PDF
              </button>
              <input ref={fileRef} type="file" accept=".pdf,application/pdf" style={{ display: 'none' }} onChange={handleFileChange} />
            </div>

            {error && (
              <div style={{ padding: '1rem 1.25rem', background: 'rgba(124,29,29,0.08)', border: '1px solid rgba(124,29,29,0.2)', borderRadius: '4px', fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--maroon)' }}>
                ⚠️ {error}
              </div>
            )}

            {/* What we analyse */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
              {[
                { icon: '🧠', title: 'Personality Match', desc: 'We detect your dominant career personality from your experience and skills' },
                { icon: '🎯', title: 'Career Fit', desc: 'Get roles aligned to your actual background, not generic suggestions' },
                { icon: '🏛️', title: 'College / Job Picks', desc: 'Tailored recommendations based on whether you\'re a student or professional' },
                { icon: '📊', title: 'Skill Breakdown', desc: 'See which career tracks your resume scores highest in' },
              ].map(item => (
                <div key={item.title} style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.65)', borderRadius: '6px' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-dark)', marginBottom: '0.3rem' }}>{item.title}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── ANALYSING STAGE ── */}
        {stage === 'analysing' && (
          <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.65)', borderRadius: '8px' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1.5rem', animation: 'float 2s ease-in-out infinite' }}>🔍</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '0.5rem' }}>Analysing your resume…</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>{fileName}</div>
            <div style={{ maxWidth: '320px', margin: '0 auto', height: '6px', background: 'rgba(0,0,0,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--teal), var(--maroon))', borderRadius: '3px', width: `${progress}%`, transition: 'width 0.2s ease' }} />
            </div>
            <div style={{ marginTop: '1rem', fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>{progress}%</div>
            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              {['Extracting text…', 'Scoring keywords…', 'Matching personality…'].map((s, i) => (
                <span key={s} style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: progress > i * 30 ? 'var(--teal)' : 'var(--text-muted)', fontWeight: progress > i * 30 ? 600 : 400, transition: 'color 0.4s' }}>
                  {progress > i * 30 ? '✓ ' : '○ '}{s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── RESULTS STAGE ── */}
        {stage === 'results' && results && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Hero match card */}
            <div style={{
              background: `linear-gradient(135deg, ${results.primary.color} 0%, ${results.primary.accent} 100%)`,
              borderRadius: '8px', padding: '2.5rem', color: '#fff',
              boxShadow: `0 16px 50px ${results.primary.color}40`, position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', right: '-2rem', top: '-2rem', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '0.75rem' }}>
                  Best Career Match · {results.info.isStudent ? 'Student' : 'Professional'} Profile
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '2.5rem' }}>{results.primary.icon}</span>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '-0.02em' }}>
                    {results.primary.type}
                  </h2>
                </div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.65, maxWidth: '560px', marginBottom: '1.25rem' }}>
                  {results.primary.description}
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {results.primary.strengths.slice(0, 3).map(s => (
                    <span key={s} style={{ padding: '0.25rem 0.75rem', background: 'rgba(255,255,255,0.15)', borderRadius: '2px', fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.9)' }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Score breakdown */}
            <div style={{ background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.65)', borderRadius: '6px', padding: '1.75rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                📊 Career Track Score Breakdown
              </div>
              {Object.entries(results.scores)
                .sort((a, b) => b[1] - a[1])
                .map(([key, val]) => (
                  <ScoreBar key={key} label={scoreLabels[key]} value={val} max={results.maxScore} color={scoreColors[key]} />
                ))}
            </div>

            {/* Career recommendations */}
            <div style={{ background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.65)', borderRadius: '6px', padding: '1.75rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                🎯 Recommended Career Paths
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '0.65rem' }}>
                {[...results.primary.careers, ...(results.secondary?.careers.slice(0,2) || [])].slice(0,6).map((c, i) => (
                  <div key={c} style={{ padding: '0.75rem 1rem', background: `${results.primary.color}0d`, border: `1px solid ${results.primary.color}22`, borderRadius: '4px', fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: results.primary.color, fontWeight: 700 }}>→</span>{c}
                  </div>
                ))}
              </div>
            </div>

            {/* College or Job recommendations */}
            <div style={{ background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.65)', borderRadius: '6px', padding: '1.75rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                {results.info.isStudent ? '🏛️ Recommended College Programs' : '💼 Recommended Job Opportunities'}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {results.info.isStudent
                  ? results.primary.colleges_student.map((c, i) => (
                      <RecommendationCard key={c.name} title={c.name} subtitle={c.program} tag={`📍 ${c.location}`} accent={results.primary.color} delay={i * 80} />
                    ))
                  : results.primary.jobs_working.map((j, i) => (
                      <RecommendationCard key={j.title} title={j.title} subtitle={j.company} tag={j.salary} accent={results.primary.color} delay={i * 80} />
                    ))
                }
              </div>
            </div>

            {/* Action row */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button onClick={() => { setStage('upload'); setResults(null); setFileName(null) }} style={{ flex: 1, minWidth: '160px', padding: '0.85rem', background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(8px)', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '4px', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-dark)', cursor: 'none', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.8)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.55)'}
              >
                ↑ Analyse Another Resume
              </button>
              <button onClick={onAssessment} style={{ flex: 1, minWidth: '160px', padding: '0.85rem', background: 'var(--maroon)', border: 'none', borderRadius: '4px', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', color: '#fff', cursor: 'none', transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Take Full Assessment →
              </button>
              <button onClick={onCounsellors} style={{ flex: 1, minWidth: '160px', padding: '0.85rem', background: 'var(--teal)', border: 'none', borderRadius: '4px', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', color: '#fff', cursor: 'none', transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                👥 Book Counsellor
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
