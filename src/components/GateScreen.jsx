import { useState } from 'react'

export default function GateScreen({ onUnlock }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  const [shaking, setShaking] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (code.trim() === import.meta.env.VITE_ACCESS_CODE) {
      sessionStorage.setItem('access_granted', '1')
      onUnlock()
    } else {
      setError(true)
      setShaking(true)
      setCode('')
      setTimeout(() => setShaking(false), 600)
    }
  }

  return (
    <div className="gate-wrap">
      <div className={`gate-card${shaking ? ' shake' : ''}`}>
        <div className="gate-icon">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="10" fill="url(#gateGrad)"/>
            <path d="M20 8L23.5 16H32L25.5 21L28 29.5L20 24.5L12 29.5L14.5 21L8 16H16.5L20 8Z" fill="white"/>
            <defs>
              <linearGradient id="gateGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2563eb"/>
                <stop offset="1" stopColor="#7c3aed"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        <h1 className="gate-title">AI Idea Validator</h1>
        <p className="gate-sub">Enter your access code to continue</p>

        <form onSubmit={handleSubmit} className="gate-form">
          <input
            type="password"
            className={`gate-input${error ? ' gate-input-error' : ''}`}
            value={code}
            onChange={(e) => { setCode(e.target.value); setError(false) }}
            placeholder="Access code"
            autoFocus
            autoComplete="off"
          />
          {error && (
            <p className="gate-error">Incorrect access code. Try again.</p>
          )}
          <button type="submit" className="gate-btn" disabled={!code.trim()}>
            Continue →
          </button>
        </form>
      </div>
    </div>
  )
}
