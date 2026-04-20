import { useState } from 'react'
import IdeaForm from './components/IdeaForm'
import ResultCard from './components/ResultCard'
import GateScreen from './components/GateScreen'

export default function App() {
  const [unlocked, setUnlocked] = useState(
    sessionStorage.getItem('access_granted') === '1'
  )
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [submittedIdea, setSubmittedIdea] = useState('')
  const [error, setError] = useState(null)

  if (!unlocked) {
    return <GateScreen onUnlock={() => setUnlocked(true)} />
  }

  const handleValidate = async (idea) => {
    setLoading(true)
    setError(null)
    setResult(null)
    setSubmittedIdea(idea)

    try {
      const response = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea, accessCode: import.meta.env.VITE_ACCESS_CODE }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Validation failed. Please try again.')
      }

      setResult(data.analysis)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setResult(null)
    setError(null)
    setSubmittedIdea('')
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="28" height="28" rx="7" fill="url(#logoGrad)"/>
              <path d="M14 6L16.5 11.5H22L17.5 15L19.5 21L14 17.5L8.5 21L10.5 15L6 11.5H11.5L14 6Z" fill="white"/>
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#2563eb"/>
                  <stop offset="1" stopColor="#7c3aed"/>
                </linearGradient>
              </defs>
            </svg>
            <span>AI Idea Validator</span>
          </div>
          <p className="header-tagline">Honest assessments for serious builders</p>
        </div>
      </header>

      <main className="main">
        {!result && !loading && (
          <IdeaForm onValidate={handleValidate} error={error} />
        )}

        {loading && (
          <div className="loading-wrap">
            <div className="loading-card">
              <div className="thinking-dots">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>
              <p className="loading-title">Analysing your idea…</p>
              <p className="loading-sub">Running strategic assessment across 7 dimensions</p>
              <div className="loading-dims">
                {['Problem clarity','Market signal','AI fit','Build complexity','Competitive landscape','Biggest risk','Verdict'].map((d) => (
                  <span key={d} className="loading-dim">{d}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {result && (
          <ResultCard analysis={result} idea={submittedIdea} onReset={handleReset} />
        )}
      </main>

      <footer className="footer">
        <p>Powered by Claude AI &middot; Built for serious builders</p>
      </footer>
    </div>
  )
}
