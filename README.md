# AI Product Idea Validator

Validate your AI product idea in seconds. Get an honest, structured assessment across 7 dimensions — problem clarity, market signal, AI fit, build complexity, competitive landscape, biggest risk, and a clear verdict.

## Quick start (local)

```bash
# 1. Install dependencies
npm install

# 2. Set your Anthropic API key
cp .env.example .env
# Edit .env and add your key from https://console.anthropic.com/

# 3. Start the app (Vite frontend + API server in parallel)
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Deploy to Vercel

### Option A — Vercel CLI (recommended)

```bash
npm install -g vercel
vercel
```

When prompted, add your environment variable:

```
ANTHROPIC_API_KEY = sk-ant-...
```

Or set it in the Vercel dashboard under **Project → Settings → Environment Variables**.

### Option B — GitHub + Vercel dashboard

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Set `ANTHROPIC_API_KEY` in Environment Variables.
4. Click **Deploy**.

---

## Deploy to Netlify

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

For the API route, you'll need to move `api/validate.js` to `netlify/functions/validate.js` and adjust the fetch URL in the frontend to `/.netlify/functions/validate`. Vercel is the simpler path for full-stack.

---

## Project structure

```
ai-idea-validator/
├── api/
│   └── validate.js        # Vercel serverless function (Anthropic API call)
├── src/
│   ├── App.jsx             # App shell + state
│   ├── index.css           # All styles
│   └── components/
│       ├── IdeaForm.jsx    # Input form
│       └── ResultCard.jsx  # Results display
├── server.js               # Local Express server (mirrors api/validate.js)
├── vite.config.js          # Vite config — proxies /api to localhost:3001
├── vercel.json             # Vercel deployment config
└── .env.example            # Environment variable template
```

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | ✅ | Your Anthropic API key |

---

Built with React, Vite, and the Anthropic Claude API.
