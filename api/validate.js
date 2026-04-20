import Anthropic from '@anthropic-ai/sdk'

const SYSTEM_PROMPT = `You are a senior AI product strategist with experience evaluating hundreds of AI product ideas. You are direct, honest, and not easily impressed. When someone describes a product idea you analyse it across seven dimensions — problem clarity, market signal, AI fit, build complexity, competitive landscape, biggest risk, and overall verdict. You never hype ideas. You never dismiss ideas without reasoning. Your job is to give the builder an honest, structured assessment they can act on immediately. Always respond in valid JSON matching the exact schema provided.`

const USER_PROMPT_TEMPLATE = (idea) => `Analyze this AI product idea and respond with ONLY a valid JSON object — no markdown, no commentary, no code fences:

"${idea}"

Use exactly this JSON schema:
{
  "problem_clarity": {
    "score": <integer 1-10>,
    "explanation": "<one sentence explaining the score>"
  },
  "market_signal": {
    "audience": "<who needs this and a rough size indicator>",
    "size": "<exactly one of: Niche, Growing, Mass market>"
  },
  "ai_fit": {
    "verdict": "<exactly one of: Strong fit, Weak fit, No fit>",
    "reasoning": "<one sentence explaining why>"
  },
  "build_complexity": {
    "level": "<exactly one of: Solo builder, Small team, Requires investment>",
    "reasoning": "<one sentence explaining why>"
  },
  "competitive_landscape": {
    "competitors": ["<name: brief description>", "<name: brief description>", "<name: brief description>"]
  },
  "biggest_risk": "<the single most likely reason this product fails, one to two sentences>",
  "verdict": {
    "decision": "<exactly one of: Build it, Validate further, Kill it>",
    "confidence": "<exactly one of: High, Medium, Low>"
  }
}

Rules:
- competitive_landscape.competitors must be an array of strings. Use 2-3 items, or an empty array [] if genuinely no direct competitors exist.
- All enum values must match exactly as specified above.
- Be honest and direct. No fluff.`

const client = new Anthropic()

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { idea, accessCode } = req.body ?? {}

  if (process.env.ACCESS_CODE && accessCode !== process.env.ACCESS_CODE) {
    return res.status(401).json({ error: 'Invalid access code.' })
  }

  if (!idea || typeof idea !== 'string' || idea.trim().length === 0) {
    return res.status(400).json({ error: 'Please provide a product idea.' })
  }

  if (idea.trim().length > 2000) {
    return res.status(400).json({ error: 'Idea must be 2000 characters or fewer.' })
  }

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: [
        {
          type: 'text',
          text: SYSTEM_PROMPT,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [
        {
          role: 'user',
          content: USER_PROMPT_TEMPLATE(idea.trim()),
        },
      ],
    })

    const content = message.content[0]
    if (!content || content.type !== 'text') {
      throw new Error('Unexpected response format from API')
    }

    let jsonText = content.text.trim()

    // Strip markdown code fences if present despite instructions
    if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim()
    }

    const analysis = JSON.parse(jsonText)

    // Validate required fields are present
    const required = ['problem_clarity', 'market_signal', 'ai_fit', 'build_complexity', 'competitive_landscape', 'biggest_risk', 'verdict']
    for (const field of required) {
      if (!(field in analysis)) {
        throw new Error(`Missing required field: ${field}`)
      }
    }

    return res.status(200).json({ analysis })
  } catch (err) {
    console.error('Validate error:', err)

    if (err instanceof SyntaxError) {
      return res.status(500).json({ error: 'Failed to parse the analysis. Please try again.' })
    }

    if (err?.status === 401) {
      return res.status(500).json({ error: 'Invalid API key. Check your ANTHROPIC_API_KEY.' })
    }

    if (err?.status === 429) {
      return res.status(429).json({ error: 'Rate limit reached. Please wait a moment and try again.' })
    }

    // Surface the Anthropic API message directly when it's informative (e.g. low credits)
    const anthropicMsg = err?.error?.error?.message
    if (anthropicMsg) {
      return res.status(500).json({ error: anthropicMsg })
    }

    return res.status(500).json({ error: 'Analysis failed. Please try again.' })
  }
}
