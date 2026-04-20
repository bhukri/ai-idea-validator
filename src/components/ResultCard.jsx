import { useState } from 'react'

function scoreColor(score) {
  if (score >= 8) return 'green'
  if (score >= 5) return 'amber'
  return 'red'
}

function scoreBarColor(score) {
  if (score >= 8) return '#10b981'
  if (score >= 5) return '#d97706'
  return '#ef4444'
}

function aifitColor(verdict) {
  if (verdict === 'Strong fit') return 'green'
  if (verdict === 'Weak fit') return 'amber'
  return 'red'
}

function complexityColor(level) {
  if (level === 'Solo builder') return 'green'
  if (level === 'Small team') return 'amber'
  return 'red'
}

function marketColor(size) {
  if (size === 'Mass market') return 'blue'
  if (size === 'Growing') return 'green'
  return 'amber'
}

function verdictClass(decision) {
  if (decision === 'Build it') return 'verdict-build'
  if (decision === 'Validate further') return 'verdict-validate'
  return 'verdict-kill'
}

function confidenceClass(confidence) {
  if (confidence === 'High') return 'confidence-high'
  if (confidence === 'Medium') return 'confidence-medium'
  return 'confidence-low'
}

function verdictEmoji(decision) {
  if (decision === 'Build it') return '🚀'
  if (decision === 'Validate further') return '🔍'
  return '⛔'
}

function aifitPrefix(verdict) {
  if (verdict === 'Strong fit') return '✓ '
  if (verdict === 'Weak fit') return '~ '
  return '✗ '
}

function formatResultsAsText(analysis, idea) {
  const { problem_clarity, market_signal, ai_fit, build_complexity, competitive_landscape, biggest_risk, verdict } = analysis
  const competitors = competitive_landscape?.competitors ?? []

  return [
    'AI PRODUCT IDEA VALIDATION',
    '─'.repeat(40),
    '',
    `IDEA: "${idea.length > 200 ? idea.slice(0, 200) + '...' : idea}"`,
    '',
    `📊 PROBLEM CLARITY: ${problem_clarity.score}/10`,
    problem_clarity.explanation,
    '',
    `🌍 MARKET SIGNAL: ${market_signal.size}`,
    `Audience: ${market_signal.audience}`,
    '',
    `🤖 AI FIT: ${ai_fit.verdict}`,
    ai_fit.reasoning,
    '',
    `🔨 BUILD COMPLEXITY: ${build_complexity.level}`,
    build_complexity.reasoning,
    '',
    '🏁 COMPETITIVE LANDSCAPE:',
    competitors.length > 0
      ? competitors.map(c => `  → ${c}`).join('\n')
      : '  No direct competitors found',
    '',
    '⚠️ BIGGEST RISK:',
    biggest_risk,
    '',
    '─'.repeat(40),
    `${verdictEmoji(verdict.decision)} VERDICT: ${verdict.decision.toUpperCase()} (${verdict.confidence} confidence)`,
    '─'.repeat(40),
    '',
    'Validated with AI Idea Validator',
  ].join('\n')
}

export default function ResultCard({ analysis, idea, onReset }) {
  const [copied, setCopied] = useState(false)

  const {
    problem_clarity,
    market_signal,
    ai_fit,
    build_complexity,
    competitive_landscape,
    biggest_risk,
    verdict,
  } = analysis

  const competitors = competitive_landscape?.competitors ?? []

  const handleShare = async () => {
    const text = formatResultsAsText(analysis, idea)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div className="result-wrap">
      {/* Header */}
      <div className="result-meta">
        <div>
          <h2>Validation Results</h2>
          <p className="idea-preview">
            &ldquo;{idea.length > 120 ? idea.slice(0, 120) + '…' : idea}&rdquo;
          </p>
        </div>
      </div>

      {/* Grid sections */}
      <div className="result-grid">

        {/* Problem Clarity */}
        <div className="section-card">
          <span className="section-label">Problem Clarity</span>
          <div className="score-row">
            <span className="score-number" style={{ color: scoreBarColor(problem_clarity.score) }}>
              {problem_clarity.score}
            </span>
            <div style={{ flex: 1 }}>
              <div className="score-bar-wrap">
                <div
                  className="score-bar"
                  style={{
                    width: `${problem_clarity.score * 10}%`,
                    background: scoreBarColor(problem_clarity.score),
                  }}
                />
              </div>
            </div>
            <span className="score-label">/ 10</span>
          </div>
          <p className="section-body">{problem_clarity.explanation}</p>
          <span className={`badge badge-${scoreColor(problem_clarity.score)}`}>
            {problem_clarity.score >= 8
              ? 'Well defined'
              : problem_clarity.score >= 5
              ? 'Needs clarity'
              : 'Unclear'}
          </span>
        </div>

        {/* Market Signal */}
        <div className="section-card">
          <span className="section-label">Market Signal</span>
          <span className={`badge badge-${marketColor(market_signal.size)}`} style={{ width: 'fit-content' }}>
            {market_signal.size}
          </span>
          <p className="section-body">{market_signal.audience}</p>
        </div>

        {/* AI Fit */}
        <div className="section-card">
          <span className="section-label">AI Fit</span>
          <span className={`badge badge-${aifitColor(ai_fit.verdict)}`} style={{ width: 'fit-content' }}>
            {aifitPrefix(ai_fit.verdict)}{ai_fit.verdict}
          </span>
          <p className="section-body">{ai_fit.reasoning}</p>
        </div>

        {/* Build Complexity */}
        <div className="section-card">
          <span className="section-label">Build Complexity</span>
          <span className={`badge badge-${complexityColor(build_complexity.level)}`} style={{ width: 'fit-content' }}>
            {build_complexity.level}
          </span>
          <p className="section-body">{build_complexity.reasoning}</p>
        </div>

        {/* Competitive Landscape */}
        <div className="section-card full-width">
          <span className="section-label">Competitive Landscape</span>
          {competitors.length > 0 ? (
            <ul className="competitors-list">
              {competitors.map((c, i) => (
                <li key={i} className="competitor-item">{c}</li>
              ))}
            </ul>
          ) : (
            <p className="no-competitors">✓ No direct competitors found — potentially novel space</p>
          )}
        </div>

        {/* Biggest Risk */}
        <div className="section-card full-width risk-card">
          <span className="section-label">⚠ Biggest Risk</span>
          <p className="section-body">{biggest_risk}</p>
        </div>
      </div>

      {/* Verdict */}
      <div className={`verdict-card ${verdictClass(verdict.decision)}`}>
        <div className="verdict-left">
          <p className="verdict-eyebrow">Overall Verdict</p>
          <p className="verdict-decision">
            {verdictEmoji(verdict.decision)} {verdict.decision}
          </p>
        </div>
        <div className="verdict-right">
          <span className="confidence-label">Confidence</span>
          <span className={`confidence-badge ${confidenceClass(verdict.confidence)}`}>
            {verdict.confidence}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="result-actions">
        <button
          onClick={handleShare}
          className={`share-btn${copied ? ' copied' : ''}`}
        >
          {copied ? '✓ Copied to clipboard!' : '↗ Share Results'}
        </button>
        <button onClick={onReset} className="reset-btn">
          ← Validate Another Idea
        </button>
      </div>
    </div>
  )
}
