import { useState } from 'react'

export default function IdeaForm({ onValidate, error }) {
  const [idea, setIdea] = useState('')
  const [showMinError, setShowMinError] = useState(false)

  const MIN_LENGTH = 30

  const handleSubmit = (e) => {
    e.preventDefault()
    if (idea.trim().length < MIN_LENGTH) {
      setShowMinError(true)
      return
    }
    onValidate(idea.trim())
  }

  const handleChange = (e) => {
    setIdea(e.target.value)
    if (showMinError && e.target.value.trim().length >= MIN_LENGTH) {
      setShowMinError(false)
    }
  }

  return (
    <div className="form-container">
      <div className="form-hero">
        <h1>Is your AI idea worth building?</h1>
        <p>
          Get an honest, structured assessment from an AI product strategist.
          No hype. No fluff. Just signal.
        </p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="textarea-wrapper">
            <textarea
              className="idea-input"
              value={idea}
              onChange={handleChange}
              placeholder="Describe your AI product idea here — what problem does it solve, who is it for, and how does AI make it better?"
              rows={6}
              maxLength={2000}
              autoFocus
            />
            <span className="char-count">{idea.length}/2000</span>
          </div>

          {showMinError && (
            <p className="validation-error">
              Please describe your idea in more detail — a few sentences helps get a better analysis.
            </p>
          )}

          {error && (
            <div className="error-banner">
              ⚠ {error}
            </div>
          )}

          <button
            type="submit"
            className="validate-btn"
            disabled={!idea.trim()}
          >
            Validate My Idea →
          </button>
        </form>

        <div className="form-features">
          <div className="feature">
            <span>📊</span>
            <span>7-dimension analysis</span>
          </div>
          <div className="feature">
            <span>⚡</span>
            <span>Results in seconds</span>
          </div>
          <div className="feature">
            <span>🎯</span>
            <span>Actionable verdict</span>
          </div>
          <div className="feature">
            <span>🔒</span>
            <span>No data stored</span>
          </div>
        </div>
      </div>
    </div>
  )
}
