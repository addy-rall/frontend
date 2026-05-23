import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

const COUNSELLORS = [
  { id:1, name:'Dr. Sarah Mitchell',  title:'Senior Career Counsellor',  avatar:'SM', color:'#2d6b6b', rating:4.9, reviews:128, distance:'0.8 km', location:'Midtown Career Centre, Suite 4B', nextSlot:'Tomorrow, 10:00 AM', price:'Free for students', specialties:['Engineering & Tech','Graduate School Prep','Career Transitions'],   badges:['Top Rated','Student Favourite'], bio:'12 years helping students navigate technical and graduate school pathways. PhD in Educational Psychology from Columbia.' },
  { id:2, name:'James Okafor',         title:'Career & Life Coach',        avatar:'JO', color:'#7c1d1d', rating:4.8, reviews:94,  distance:'1.2 km', location:'Westside Counselling Hub',         nextSlot:'Thursday, 2:00 PM',   price:'Free for students', specialties:['Business & Finance','Leadership Development','Entrepreneurship'],        badges:['Entrepreneur Mentor'],          bio:'8 years at Deloitte and McKinsey before transitioning to student mentorship. MBA from Wharton.' },
  { id:3, name:'Dr. Priya Sharma',     title:'Academic & Career Adviser',  avatar:'PS', color:'#2d6b2d', rating:4.9, reviews:211, distance:'2.1 km', location:'University Wellness Complex, Rm 12',nextSlot:'Monday, 1:00 PM',     price:'Free for students', specialties:['Medicine & Healthcare','Research Careers','International Students'],   badges:['Top Rated','Pre-Med Expert'],   bio:'Specialises in pre-med advising. Helped 500+ students get into top medical programmes globally.' },
  { id:4, name:'Marcus Chen',          title:'Creative Industries Mentor',  avatar:'MC', color:'#2a4a6b', rating:4.7, reviews:76,  distance:'2.8 km', location:'Arts District Co-working Space',  nextSlot:'Saturday, 11:00 AM',  price:'Free for students', specialties:['Design & Media','Arts & Film','Content & Marketing'],               badges:['Industry Insider'],             bio:'Decade as creative director at top agencies. Real industry connections and portfolio guidance.' },
  { id:5, name:'Amara Osei',           title:'Social Impact Career Coach', avatar:'AO', color:'#5a4a1a', rating:4.8, reviews:143, distance:'3.5 km', location:'Community Learning Centre',        nextSlot:'Wednesday, 3:00 PM',  price:'Free for students', specialties:['Non-profit & NGO','Public Policy','Psychology & Social Work'],       badges:['Purpose Coach','Student Favourite'], bio:'10 years in social sector with UNICEF and the UN. Passionate about purpose-driven careers.' },
  { id:6, name:'Dr. Elena Vasquez',    title:'STEM Career Specialist',     avatar:'EV', color:'#4a2a6b', rating:4.9, reviews:187, distance:'1.7 km', location:'Innovation Hub, Level 3',          nextSlot:'Friday, 2:00 PM',     price:'Free for students', specialties:['Data Science & AI','Research & Academia','Tech Startups'],         badges:['Top Rated','STEM Guru'],        bio:'PhD Computer Science from MIT. 5 years at Google Brain before full-time career mentorship.' },
]

const FILTERS = ['All','Engineering & Tech','Business & Finance','Medicine & Healthcare','Design & Media','Data Science & AI','Non-profit & NGO']

// ── Booking Modal ─────────────────────────────────────────────────
function BookingModal({ c, onClose }) {
  const [slot, setSlot]   = useState(null)
  const [note, setNote]   = useState('')
  const [step, setStep]   = useState(1)

  const slots = [c.nextSlot, c.nextSlot.replace('Tomorrow','Next week').replace('Monday','Next Monday'), `${c.nextSlot.split(',')[0]}, Next ${c.nextSlot.split(',')[1]?.trim()}`].slice(0,3)

  return (
    <div style={{ position:'fixed',inset:0,zIndex:2000,background:'rgba(0,0,0,0.5)',backdropFilter:'blur(8px)',display:'flex',alignItems:'center',justifyContent:'center',padding:'1rem' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background:'linear-gradient(145deg,#e8f0f5,#d8e8f0)',borderRadius:'10px',border:'1px solid rgba(255,255,255,0.7)',boxShadow:'0 24px 80px rgba(0,0,0,0.2)',padding:'2.5rem',width:'100%',maxWidth:'420px',position:'relative' }}>
        <button onClick={onClose} style={{ position:'absolute',top:'1.25rem',right:'1.25rem',background:'rgba(0,0,0,0.08)',border:'none',borderRadius:'50%',width:'30px',height:'30px',cursor:'none',fontSize:'0.9rem',display:'flex',alignItems:'center',justifyContent:'center' }}>✕</button>

        {/* Header */}
        <div style={{ display:'flex',gap:'0.85rem',alignItems:'center',marginBottom:'1.75rem' }}>
          <div style={{ width:'44px',height:'44px',borderRadius:'50%',background:c.color,color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-body)',fontWeight:700,fontSize:'0.95rem',flexShrink:0,boxShadow:`0 4px 12px ${c.color}50` }}>
            {c.avatar}
          </div>
          <div>
            <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:'1rem',color:'var(--text-dark)' }}>{step===3?'Booking Confirmed!':'Book a Session'}</div>
            <div style={{ fontFamily:'var(--font-body)',fontSize:'0.78rem',color:'var(--text-muted)' }}>with {c.name}</div>
          </div>
        </div>

        {step===3 ? (
          <div style={{ textAlign:'center',padding:'1rem 0' }}>
            <div style={{ fontSize:'3rem',marginBottom:'1rem' }}>✅</div>
            <p style={{ fontFamily:'var(--font-body)',fontSize:'0.9rem',color:'var(--text-mid)',lineHeight:1.65,marginBottom:'1.5rem' }}>
              Your session with <strong>{c.name}</strong> is confirmed for <strong>{slot}</strong>. A calendar invite has been sent.
            </p>
            <button onClick={onClose} style={{ background:c.color,color:'#fff',border:'none',borderRadius:'4px',padding:'0.75rem 2rem',fontFamily:'var(--font-body)',fontWeight:600,fontSize:'0.875rem',cursor:'none' }}>Done</button>
          </div>
        ) : step===2 ? (
          <>
            <div style={{ background:'rgba(255,255,255,0.65)',borderRadius:'6px',padding:'1.1rem',marginBottom:'1.1rem',border:'1px solid rgba(0,0,0,0.06)' }}>
              {[['Counsellor',c.name],['Date & Time',slot],['Location',c.location],['Format','In-person (60 min)'],['Cost',c.price]].map(([l,v])=>(
                <div key={l} style={{ display:'flex',justifyContent:'space-between',padding:'0.4rem 0',borderBottom:'1px solid rgba(0,0,0,0.05)' }}>
                  <span style={{ fontFamily:'var(--font-body)',fontSize:'0.78rem',color:'var(--text-muted)' }}>{l}</span>
                  <span style={{ fontFamily:'var(--font-body)',fontSize:'0.78rem',fontWeight:600,color:'var(--text-dark)',textAlign:'right',maxWidth:'55%' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display:'flex',gap:'0.65rem' }}>
              <button onClick={()=>setStep(1)} style={{ flex:1,padding:'0.8rem',background:'none',border:'1.5px solid rgba(0,0,0,0.14)',borderRadius:'4px',cursor:'none',fontFamily:'var(--font-body)',fontWeight:500,fontSize:'0.875rem',color:'var(--text-mid)' }}>← Back</button>
              <button onClick={()=>setStep(3)} style={{ flex:2,padding:'0.8rem',background:c.color,border:'none',borderRadius:'4px',cursor:'none',fontFamily:'var(--font-body)',fontWeight:600,fontSize:'0.875rem',color:'#fff' }}>Confirm Booking ✓</button>
            </div>
          </>
        ) : (
          <>
            <div style={{ fontSize:'0.72rem',fontWeight:600,letterSpacing:'0.1em',textTransform:'uppercase',color:'var(--text-muted)',marginBottom:'0.65rem',fontFamily:'var(--font-body)' }}>Select a time slot</div>
            <div style={{ display:'flex',flexDirection:'column',gap:'0.5rem',marginBottom:'1.25rem' }}>
              {slots.map(s=>(
                <button key={s} onClick={()=>setSlot(s)} style={{ padding:'0.8rem 1rem',borderRadius:'4px',cursor:'none',border:slot===s?`2px solid ${c.color}`:'2px solid rgba(0,0,0,0.09)',background:slot===s?`${c.color}12`:'rgba(255,255,255,0.6)',fontFamily:'var(--font-body)',fontSize:'0.875rem',fontWeight:500,color:slot===s?c.color:'var(--text-dark)',textAlign:'left',transition:'all 0.18s' }}>
                  📅 {s}
                </button>
              ))}
            </div>
            <div style={{ marginBottom:'1.25rem' }}>
              <div style={{ fontSize:'0.72rem',fontWeight:600,letterSpacing:'0.1em',textTransform:'uppercase',color:'var(--text-muted)',marginBottom:'0.45rem',fontFamily:'var(--font-body)' }}>Note (optional)</div>
              <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Tell the counsellor a bit about yourself…" style={{ width:'100%',padding:'0.7rem',borderRadius:'4px',border:'1.5px solid rgba(0,0,0,0.1)',background:'rgba(255,255,255,0.7)',fontFamily:'var(--font-body)',fontSize:'0.85rem',color:'var(--text-dark)',resize:'vertical',minHeight:'72px',outline:'none' }}
                onFocus={e=>e.target.style.borderColor=c.color} onBlur={e=>e.target.style.borderColor='rgba(0,0,0,0.1)'} />
            </div>
            <button onClick={()=>slot&&setStep(2)} disabled={!slot} style={{ width:'100%',padding:'0.85rem',background:slot?c.color:'rgba(0,0,0,0.1)',color:slot?'#fff':'rgba(0,0,0,0.3)',border:'none',borderRadius:'4px',cursor:slot?'none':'default',fontFamily:'var(--font-body)',fontWeight:600,fontSize:'0.875rem',transition:'all 0.2s' }}>
              Continue →
            </button>
          </>
        )}
      </div>
    </div>
  )
}

// ── Counsellor Card ───────────────────────────────────────────────
function CounsellorCard({ c, onBook }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div style={{
      background:'rgba(255,255,255,0.58)', backdropFilter:'blur(16px)',
      border:'1px solid rgba(255,255,255,0.72)', borderRadius:'8px',
      padding:'1.75rem', position:'relative', overflow:'hidden',
      transition:'transform 0.25s ease, box-shadow 0.25s ease',
      boxShadow:'0 2px 12px rgba(0,0,0,0.05)',
    }}
    onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow=`0 16px 40px ${c.color}18` }}
    onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.05)' }}
    >
      {/* Colour accent top bar */}
      <div style={{ position:'absolute',top:0,left:0,right:0,height:'3px',background:`linear-gradient(90deg,${c.color},${c.color}66)` }} />

      {/* Header */}
      <div style={{ display:'flex',gap:'1rem',alignItems:'flex-start',marginBottom:'1rem' }}>
        <div style={{ width:'50px',height:'50px',borderRadius:'50%',background:`linear-gradient(135deg,${c.color},${c.color}bb)`,color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-body)',fontWeight:700,fontSize:'1rem',flexShrink:0,boxShadow:`0 4px 14px ${c.color}40` }}>
          {c.avatar}
        </div>
        <div style={{ flex:1,minWidth:0 }}>
          <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:'1rem',color:'var(--text-dark)',marginBottom:'0.15rem' }}>{c.name}</div>
          <div style={{ fontFamily:'var(--font-body)',fontSize:'0.75rem',color:c.color,fontWeight:500,marginBottom:'0.35rem' }}>{c.title}</div>
          <div style={{ display:'flex',alignItems:'center',gap:'0.35rem' }}>
            {[1,2,3,4,5].map(i=>(
              <svg key={i} width="11" height="11" viewBox="0 0 12 12"><path d="M6 1L7.4 4.2L11 4.7L8.5 7.1L9.1 10.7L6 9L2.9 10.7L3.5 7.1L1 4.7L4.6 4.2L6 1Z" fill={i<=Math.floor(c.rating)?'#c9933a':'rgba(0,0,0,0.12)'}/></svg>
            ))}
            <span style={{ fontFamily:'var(--font-body)',fontSize:'0.72rem',fontWeight:600,color:'var(--text-dark)' }}>{c.rating}</span>
            <span style={{ fontFamily:'var(--font-body)',fontSize:'0.68rem',color:'var(--text-muted)' }}>({c.reviews})</span>
          </div>
        </div>
        <div style={{ textAlign:'right',flexShrink:0 }}>
          <div style={{ fontFamily:'var(--font-body)',fontSize:'0.68rem',color:'var(--text-muted)' }}>📍 {c.distance}</div>
          <div style={{ marginTop:'0.35rem',padding:'0.18rem 0.55rem',background:'rgba(45,107,45,0.1)',borderRadius:'2px',fontFamily:'var(--font-body)',fontSize:'0.65rem',fontWeight:600,color:'#2d6b2d' }}>Free</div>
        </div>
      </div>

      {/* Specialties */}
      <div style={{ display:'flex',flexWrap:'wrap',gap:'0.35rem',marginBottom:'0.85rem' }}>
        {c.specialties.map(s=>(
          <span key={s} style={{ padding:'0.18rem 0.55rem',borderRadius:'2px',background:`${c.color}10`,border:`1px solid ${c.color}22`,fontFamily:'var(--font-body)',fontSize:'0.68rem',fontWeight:500,color:c.color }}>{s}</span>
        ))}
      </div>

      {/* Badges */}
      {c.badges.length>0 && (
        <div style={{ display:'flex',gap:'0.35rem',marginBottom:'0.85rem',flexWrap:'wrap' }}>
          {c.badges.map(b=>(
            <span key={b} style={{ padding:'0.15rem 0.5rem',borderRadius:'2px',background:'rgba(201,147,58,0.1)',border:'1px solid rgba(201,147,58,0.28)',fontFamily:'var(--font-body)',fontSize:'0.65rem',fontWeight:600,color:'var(--gold)',letterSpacing:'0.04em' }}>⭐ {b}</span>
          ))}
        </div>
      )}

      {/* Expanded bio */}
      {expanded && (
        <p style={{ fontFamily:'var(--font-body)',fontSize:'0.82rem',color:'var(--text-mid)',lineHeight:1.65,marginBottom:'0.85rem',padding:'0.65rem',background:'rgba(0,0,0,0.03)',borderRadius:'4px' }}>
          {c.bio}
        </p>
      )}

      {/* Next available */}
      <div style={{ display:'flex',alignItems:'center',gap:'0.5rem',padding:'0.55rem 0.85rem',background:`${c.color}08`,borderRadius:'4px',marginBottom:'1rem' }}>
        <span style={{ fontSize:'0.8rem' }}>🗓️</span>
        <div>
          <div style={{ fontFamily:'var(--font-body)',fontSize:'0.62rem',fontWeight:600,letterSpacing:'0.08em',textTransform:'uppercase',color:'var(--text-muted)' }}>Next available</div>
          <div style={{ fontFamily:'var(--font-body)',fontSize:'0.8rem',fontWeight:600,color:'var(--text-dark)' }}>{c.nextSlot}</div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display:'flex',gap:'0.55rem' }}>
        <button onClick={()=>setExpanded(e=>!e)} style={{ flex:1,padding:'0.6rem',background:'rgba(255,255,255,0.6)',border:'1.5px solid rgba(0,0,0,0.09)',borderRadius:'4px',cursor:'none',fontFamily:'var(--font-body)',fontSize:'0.78rem',fontWeight:500,color:'var(--text-mid)',transition:'background 0.18s' }}
          onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.85)'}
          onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.6)'}>
          {expanded?'Less':'Profile'}
        </button>
        <button onClick={()=>onBook(c)} style={{ flex:2,padding:'0.6rem 1rem',background:c.color,border:'none',borderRadius:'4px',cursor:'none',fontFamily:'var(--font-body)',fontWeight:600,fontSize:'0.78rem',color:'#fff',transition:'opacity 0.18s' }}
          onMouseEnter={e=>e.currentTarget.style.opacity='0.88'}
          onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
          Book Free Session →
        </button>
      </div>
    </div>
  )
}

// ── Main Page ─────────────────────────────────────────────────────
export default function CounsellorsPage({ onHome, onAssessment }) {
  const { user } = useAuth()
  const [filter, setFilter]       = useState('All')
  const [search, setSearch]       = useState('')
  const [booking, setBooking]     = useState(null)
  const [visible, setVisible]     = useState(false)

  useEffect(() => { setTimeout(() => setVisible(true), 60) }, [])

  const filtered = COUNSELLORS.filter(c => {
    const mf = filter==='All' || c.specialties.some(s=>s.toLowerCase().includes(filter.toLowerCase().split(' ')[0]))
    const ms = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.specialties.some(s=>s.toLowerCase().includes(search.toLowerCase()))
    return mf && ms
  })

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(145deg,#cdd9e2 0%,#b8cad6 45%,#a8beca 100%)', position:'relative' }}>
      <div style={{ position:'fixed',inset:0,pointerEvents:'none',zIndex:0, background:'radial-gradient(circle at 78% 18%, rgba(45,107,107,0.1) 0%, transparent 50%), radial-gradient(circle at 12% 82%, rgba(255,255,255,0.14) 0%, transparent 45%)' }} />

      {/* Navbar */}
      <div style={{ position:'fixed',top:0,left:0,right:0,zIndex:900,background:'rgba(205,217,226,0.92)',backdropFilter:'blur(14px)',borderBottom:'1px solid rgba(0,0,0,0.08)',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 2rem',height:'68px' }}>
        <button onClick={onHome} style={{ display:'flex',alignItems:'center',gap:'0.5rem',background:'none',border:'none',cursor:'none',padding:0 }}>
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="#2d6b6b" strokeWidth="1.5" opacity="0.3"/>
            <path d="M16 4 L20 12 L28 14 L22 20 L23.5 28 L16 24 L8.5 28 L10 20 L4 14 L12 12 Z" fill="none" stroke="#2d6b6b" strokeWidth="1.8" strokeLinejoin="round" opacity="0.8"/>
            <circle cx="16" cy="16" r="3" fill="#2d6b6b"/>
          </svg>
          <span style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:'1.1rem',color:'var(--text-dark)',letterSpacing:'-0.02em' }}>Pathfinder</span>
        </button>
        <div style={{ display:'flex',gap:'0.65rem' }}>
          <button onClick={onAssessment} style={{ background:'none',border:'1px solid rgba(0,0,0,0.16)',borderRadius:'3px',padding:'0.4rem 0.9rem',fontFamily:'var(--font-body)',fontSize:'0.78rem',fontWeight:500,color:'var(--text-mid)',cursor:'none' }}>Assessment</button>
          <button onClick={onHome} style={{ background:'var(--teal)',border:'none',borderRadius:'3px',padding:'0.4rem 0.9rem',fontFamily:'var(--font-body)',fontSize:'0.78rem',fontWeight:600,color:'#fff',cursor:'none' }}>← Home</button>
        </div>
      </div>

      <div style={{ maxWidth:'1100px',margin:'0 auto',padding:'6rem 1.5rem 5rem',position:'relative',zIndex:1,opacity:visible?1:0,transform:visible?'translateY(0)':'translateY(16px)',transition:'opacity 0.5s ease,transform 0.5s ease' }}>

        {/* Hero */}
        <div style={{ display:'grid',gridTemplateColumns:'1fr auto',alignItems:'flex-end',gap:'2rem',marginBottom:'2.5rem',flexWrap:'wrap' }} className="counsellors-hero">
          <div>
            <div style={{ display:'inline-flex',alignItems:'center',gap:'0.5rem',background:'rgba(255,255,255,0.4)',backdropFilter:'blur(8px)',padding:'0.35rem 0.9rem',borderRadius:'2px',marginBottom:'1rem',border:'1px solid rgba(255,255,255,0.6)' }}>
              <span style={{ fontFamily:'var(--font-body)',fontSize:'0.68rem',fontWeight:600,letterSpacing:'0.12em',color:'var(--teal)',textTransform:'uppercase' }}>Students Only · Free</span>
            </div>
            <h1 style={{ fontFamily:'var(--font-display)',fontSize:'clamp(1.8rem,4vw,2.8rem)',fontWeight:700,color:'var(--text-dark)',letterSpacing:'-0.02em',lineHeight:1.15,marginBottom:'0.65rem' }}>
              Find Your Counsellor
            </h1>
            <p style={{ fontFamily:'var(--font-body)',fontSize:'0.95rem',color:'var(--text-mid)',lineHeight:1.7,maxWidth:'480px' }}>
              Free 1-on-1 sessions with expert counsellors near you. All sessions fully funded for enrolled students.
            </p>
          </div>
          {/* Stats */}
          <div style={{ display:'flex',gap:'2rem',flexShrink:0 }}>
            {[['6','Counsellors'],['100%','Free'],['60min','Sessions']].map(([n,l])=>(
              <div key={l} style={{ textAlign:'center' }}>
                <div style={{ fontFamily:'var(--font-display)',fontSize:'1.5rem',fontWeight:700,color:'var(--teal)' }}>{n}</div>
                <div style={{ fontFamily:'var(--font-body)',fontSize:'0.7rem',color:'var(--text-muted)',marginTop:'0.1rem' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Student notice */}
        {user && (
          <div style={{ background:'rgba(45,107,107,0.08)',border:'1px solid rgba(45,107,107,0.18)',borderRadius:'5px',padding:'0.8rem 1.1rem',marginBottom:'1.25rem',display:'flex',alignItems:'center',gap:'0.65rem' }}>
            <div style={{ width:'28px',height:'28px',borderRadius:'50%',background:'linear-gradient(135deg,var(--teal),var(--maroon))',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontFamily:'var(--font-body)',fontWeight:700,fontSize:'0.75rem',flexShrink:0 }}>
              {(user.displayName?.[0]||user.email?.[0]||'U').toUpperCase()}
            </div>
            <span style={{ fontFamily:'var(--font-body)',fontSize:'0.83rem',color:'var(--text-mid)' }}>
              Welcome back, <strong style={{ color:'var(--text-dark)' }}>{user.displayName||user.email}</strong> — book your free session below.
            </span>
          </div>
        )}

        <div style={{ background:'rgba(45,107,107,0.07)',border:'1px solid rgba(45,107,107,0.16)',borderRadius:'5px',padding:'0.75rem 1.1rem',marginBottom:'1.75rem',display:'flex',alignItems:'center',gap:'0.6rem' }}>
          <span style={{ fontSize:'1rem' }}>🎓</span>
          <span style={{ fontFamily:'var(--font-body)',fontSize:'0.82rem',color:'var(--text-mid)',lineHeight:1.55 }}>
            <strong style={{ color:'var(--teal)' }}>Student Exclusive</strong> — Bring your student ID to your first session.
          </span>
        </div>

        {/* Search + Filter */}
        <div style={{ display:'flex',gap:'0.85rem',marginBottom:'1.5rem',flexWrap:'wrap',alignItems:'center' }}>
          <div style={{ flex:'1 1 240px',position:'relative' }}>
            <span style={{ position:'absolute',left:'0.8rem',top:'50%',transform:'translateY(-50%)',fontSize:'0.85rem',opacity:0.4 }}>🔍</span>
            <input type="text" placeholder="Search name or specialty…" value={search} onChange={e=>setSearch(e.target.value)}
              style={{ width:'100%',padding:'0.65rem 1rem 0.65rem 2.2rem',borderRadius:'4px',border:'1.5px solid rgba(0,0,0,0.09)',background:'rgba(255,255,255,0.65)',backdropFilter:'blur(8px)',fontFamily:'var(--font-body)',fontSize:'0.875rem',color:'var(--text-dark)',outline:'none',transition:'border-color 0.2s' }}
              onFocus={e=>e.target.style.borderColor='var(--teal)'}
              onBlur={e=>e.target.style.borderColor='rgba(0,0,0,0.09)'}
            />
          </div>
          <div style={{ display:'flex',gap:'0.35rem',flexWrap:'wrap' }}>
            {FILTERS.slice(0,5).map(f=>(
              <button key={f} onClick={()=>setFilter(f)} style={{ padding:'0.45rem 0.8rem',borderRadius:'3px',cursor:'none',border:filter===f?`2px solid var(--teal)`:'1.5px solid rgba(0,0,0,0.1)',background:filter===f?'rgba(45,107,107,0.1)':'rgba(255,255,255,0.5)',fontFamily:'var(--font-body)',fontSize:'0.72rem',fontWeight:filter===f?600:500,color:filter===f?'var(--teal)':'var(--text-mid)',transition:'all 0.18s' }}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div style={{ fontFamily:'var(--font-body)',fontSize:'0.78rem',color:'var(--text-muted)',marginBottom:'1.1rem' }}>
          {filtered.length} counsellor{filtered.length!==1?'s':''} available near you
        </div>

        {/* Cards grid */}
        {filtered.length > 0 ? (
          <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(310px,1fr))',gap:'1.1rem' }}>
            {filtered.map(c => <CounsellorCard key={c.id} c={c} onBook={setBooking} />)}
          </div>
        ) : (
          <div style={{ textAlign:'center',padding:'3.5rem 2rem',background:'rgba(255,255,255,0.45)',borderRadius:'6px',border:'1px solid rgba(255,255,255,0.6)' }}>
            <div style={{ fontSize:'2rem',marginBottom:'0.75rem' }}>🔍</div>
            <div style={{ fontFamily:'var(--font-display)',fontSize:'1.1rem',fontWeight:700,color:'var(--text-dark)',marginBottom:'0.4rem' }}>No results</div>
            <div style={{ fontFamily:'var(--font-body)',fontSize:'0.85rem',color:'var(--text-muted)',marginBottom:'1rem' }}>Try adjusting your search or filter.</div>
            <button onClick={()=>{setFilter('All');setSearch('')}} style={{ background:'var(--teal)',color:'#fff',border:'none',borderRadius:'4px',padding:'0.6rem 1.5rem',fontFamily:'var(--font-body)',fontWeight:600,fontSize:'0.875rem',cursor:'none' }}>Clear filters</button>
          </div>
        )}

        {/* Bottom CTA */}
        <div style={{ marginTop:'2.5rem',padding:'1.75rem 2rem',background:'linear-gradient(135deg,rgba(45,107,107,0.1),rgba(45,107,107,0.04))',border:'1px solid rgba(45,107,107,0.18)',borderRadius:'6px',display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:'1.25rem' }}>
          <div>
            <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:'1rem',color:'var(--text-dark)',marginBottom:'0.3rem' }}>Not sure which path to take?</div>
            <div style={{ fontFamily:'var(--font-body)',fontSize:'0.85rem',color:'var(--text-mid)',lineHeight:1.6 }}>Take our free personality assessment first — walk into your session with clarity.</div>
          </div>
          <button onClick={onAssessment} style={{ background:'var(--teal)',color:'#fff',border:'none',borderRadius:'4px',padding:'0.75rem 1.6rem',fontFamily:'var(--font-body)',fontWeight:600,fontSize:'0.875rem',cursor:'none',whiteSpace:'nowrap',flexShrink:0,transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.88'}
            onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            Take Free Assessment →
          </button>
        </div>
      </div>

      {booking && <BookingModal c={booking} onClose={()=>setBooking(null)} />}

      <style>{`@media(max-width:640px){.counsellors-hero{grid-template-columns:1fr!important;}}`}</style>
    </div>
  )
}
