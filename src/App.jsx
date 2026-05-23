import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import StageTracker from './components/StageTracker'
import ChatWidget from './components/ChatWidget'
import AuthModal from './components/auth/AuthModal'
import CustomCursor from './components/CustomCursor'
import Home from './pages/Home'
import AssessmentPage from './pages/AssessmentPage'
import ResultsPage from './pages/ResultsPage'
import CounsellorsPage from './pages/CounsellorsPage'
import ResumeAnalyserPage from './pages/ResumeAnalyserPage'
import { useState } from 'react'

function AppInner() {
  const { authModal, user, openSignup, openLogin } = useAuth()
  const [page, setPage] = useState('home')
  const [assessmentAnswers, setAssessmentAnswers] = useState(null)

  function goTo(p) { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  function requireAuth(dest) {
    if (user) goTo(dest)
    else openSignup(() => goTo(dest))
  }

  function handleAssessmentComplete(answers) {
    setAssessmentAnswers(answers)
    goTo('results')
  }

  if (page === 'assessment')  return <><AssessmentPage onComplete={handleAssessmentComplete} onHome={() => goTo('home')} />{authModal && <AuthModal />}<CustomCursor /></>
  if (page === 'results' && assessmentAnswers)
    return <><ResultsPage answers={assessmentAnswers} onRetake={() => { setAssessmentAnswers(null); goTo('assessment') }} onHome={() => goTo('home')} onCounsellors={() => requireAuth('counsellors')} />{authModal && <AuthModal />}<CustomCursor /></>
  if (page === 'counsellors') return <><CounsellorsPage onHome={() => goTo('home')} onAssessment={() => requireAuth('assessment')} />{authModal && <AuthModal />}<CustomCursor /></>
  if (page === 'resume')      return <><ResumeAnalyserPage onHome={() => goTo('home')} onAssessment={() => requireAuth('assessment')} onCounsellors={() => requireAuth('counsellors')} />{authModal && <AuthModal />}<CustomCursor /></>

  return (
    <>
      <CustomCursor />
      <Navbar
        onStartAssessment={() => requireAuth('assessment')}
        onCounsellors={() => requireAuth('counsellors')}
        onResumeAnalyser={() => goTo('resume')}
        onHome={() => goTo('home')}
        currentPage={page}
        user={user}
      />
      <StageTracker />
      <Home
        onStartAssessment={() => requireAuth('assessment')}
        onCounsellors={() => requireAuth('counsellors')}
        onResumeAnalyser={() => goTo('resume')}
      />
      <ChatWidget />
      {authModal && <AuthModal />}
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  )
}
