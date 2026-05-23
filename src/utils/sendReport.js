// ─────────────────────────────────────────────────────────────────
//  Pathfinder · EmailJS Report Sender (Plain Text — free plan)
//
//  EmailJS free plan does not render HTML in the body.
//  This sends a clean, well-formatted plain text report instead.
//
//  EmailJS Template Setup:
//    Subject  → Your Pathfinder Report — {{personality_type}}
//    To Email → {{to_email}}
//    To Name  → {{to_name}}
//    Reply To → {{reply_to}}
//    Body     → {{message}}   (double braces, plain text)
// ─────────────────────────────────────────────────────────────────

import emailjs from '@emailjs/browser'
import { PERSONALITIES, scoreAnswers } from '../data/assessmentData'

let _initialised = false
function init() {
  if (_initialised) return
  emailjs.init(process.env.REACT_APP_EMAILJS_PUBLIC_KEY)
  _initialised = true
}

function buildPlainText({ p, userName, isStudent, reportDate }) {
  const divider  = '─'.repeat(52)
  const opps     = isStudent ? p.opportunities_student : p.opportunities_working
  const recLabel = isStudent ? 'COLLEGE PICKS' : 'JOB PICKS'
  const recs     = isStudent
    ? p.colleges_student.map(c => `  • ${c.name} — ${c.program} (${c.location})`)
    : p.jobs_working.map(j => `  • ${j.title} at ${j.company} · ${j.salary}`)

  return [
    `PATHFINDER · CAREER REPORT`,
    `${reportDate}  ·  ${isStudent ? 'Student' : 'Working Professional'}`,
    ``,
    divider,
    `Hi ${userName},`,
    `Here is your personalised Pathfinder career report.`,
    divider,
    ``,
    `${p.icon}  YOUR PERSONALITY TYPE`,
    `${p.type}`,
    `"${p.tagline}"`,
    ``,
    p.description,
    ``,
    divider,
    `RECOMMENDED CAREERS`,
    divider,
    ...p.careers.slice(0, 4).map(c => `  → ${c}`),
    ``,
    divider,
    `KEY STRENGTHS`,
    divider,
    ...p.strengths.map(s => `  ✓ ${s}`),
    ``,
    divider,
    `SWOT ANALYSIS`,
    divider,
    ``,
    `STRENGTHS`,
    ...p.strengths.map(s => `  + ${s}`),
    ``,
    `WEAKNESSES`,
    ...p.weaknesses.map(w => `  - ${w}`),
    ``,
    `OPPORTUNITIES  (${isStudent ? 'as a student' : 'as a professional'})`,
    ...opps.map(o => `  → ${o}`),
    ``,
    `THREATS`,
    ...p.threats.map(t => `  ! ${t}`),
    ``,
    divider,
    recLabel,
    divider,
    ...recs,
    ``,
    divider,
    `NEXT STEP`,
    divider,
    `Book a free 1-on-1 session with a career counsellor near you.`,
    `All sessions are fully funded for enrolled students.`,
    ``,
    `Visit Pathfinder to book your session.`,
    ``,
    divider,
    `This report was generated on ${reportDate}.`,
    `For guidance purposes only.`,
    `© 2025 Pathfinder`,
  ].join('\n')
}

export async function sendReport({ answers, userName, userEmail }) {
  init()

  const personalityKey = scoreAnswers(answers)
  const p              = PERSONALITIES[personalityKey]
  const isStudent      = answers.role === 'student'
  const reportDate     = new Date().toLocaleDateString('en-GB', {
                           day: 'numeric', month: 'long', year: 'numeric'
                         })

  const templateParams = {
    to_name:          userName || 'Pathfinder User',
    to_email:         userEmail,
    reply_to:         userEmail,
    personality_type: p.type,
    message:          buildPlainText({
                        p,
                        userName: userName || 'there',
                        isStudent,
                        reportDate,
                      }),
  }

  try {
    const res = await emailjs.send(
      process.env.REACT_APP_EMAILJS_SERVICE_ID,
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
      templateParams,
    )
    console.log('[Pathfinder] Report sent:', res.status)
    return { success: true }
  } catch (err) {
    console.error('[Pathfinder] EmailJS error:', err)
    return { success: false, error: err?.text || err?.message || 'Unknown error' }
  }
}
