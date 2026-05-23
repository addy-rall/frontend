import { useEffect } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SeedSection from './sections/SeedSection'
import GrowSection from './sections/GrowSection'
import ThriveSection from './sections/ThriveSection'
import AchieveSection from './sections/AchieveSection'
import FooterCTA from './sections/FooterCTA'

export default function Home({ onStartAssessment, onCounsellors, onResumeAnalyser }) {
  useScrollReveal(0.12)
  useEffect(() => {
    const t = setTimeout(() => window.dispatchEvent(new Event('scroll')), 200)
    return () => clearTimeout(t)
  }, [])
  return (
    <main id="home">
      <SeedSection onStartAssessment={onStartAssessment} onCounsellors={onCounsellors} onResumeAnalyser={onResumeAnalyser} />
      <GrowSection onStartAssessment={onStartAssessment} />
      <ThriveSection onStartAssessment={onStartAssessment} />
      <AchieveSection onStartAssessment={onStartAssessment} />
      <FooterCTA onStartAssessment={onStartAssessment} onCounsellors={onCounsellors} />
    </main>
  )
}
