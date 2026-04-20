// Local development server — mirrors the Vercel serverless function at /api/validate
import 'dotenv/config'
import express from 'express'
import handler from './api/validate.js'

const app = express()
app.use(express.json())

app.post('/api/validate', (req, res) => handler(req, res))

// Health check
app.get('/api/health', (_req, res) => res.json({ ok: true }))

const PORT = process.env.API_PORT ?? 3001
app.listen(PORT, () => {
  console.log(`\n  API server ready at http://localhost:${PORT}`)
  console.log(`  ANTHROPIC_API_KEY: ${process.env.ANTHROPIC_API_KEY ? '✓ set' : '✗ NOT SET — add it to .env'}\n`)
})
