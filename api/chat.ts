import type { VercelRequest, VercelResponse } from '@vercel/node';

// Proxy for the portfolio chatbot. The browser builds the prompt and tools
// (src/lib/chat-agent.ts); this function adds the Groq key, which must never
// ship in the client bundle, and falls back across free-tier models when one
// is rate-limited or unavailable.

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'llama-3.3-70b-versatile'];
const MAX_MESSAGES = 40;
const MAX_TOKENS = 1000;

// Only the portfolio itself (and local dev) may use this endpoint.
const ALLOWED_ORIGIN = /^https:\/\/(riyatiwari|riya-tiwarii-portfolio(-[a-z0-9-]+)?)\.vercel\.app$|^http:\/\/localhost(:\d+)?$/;

// Worth trying the next model: rate limits, outages, or a model being retired.
const shouldFallBack = (status: number, body: string) =>
  status === 429 || status === 404 || status >= 500 || (status === 400 && /model|decommission/i.test(body));

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const origin = req.headers.origin;
  if (origin && !ALLOWED_ORIGIN.test(origin)) {
    return res.status(403).json({ error: 'Origin not allowed' });
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GROQ_API_KEY not configured' });
  }

  const { messages, tools, tool_choice, temperature, max_tokens, reasoning_effort } = req.body ?? {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  let last = { status: 502, text: JSON.stringify({ error: 'AI service unreachable' }) };
  for (const model of MODELS) {
    const body: Record<string, unknown> = {
      model,
      messages: messages.slice(-MAX_MESSAGES),
      temperature: typeof temperature === 'number' ? temperature : 0.5,
      max_tokens: Math.min(Number(max_tokens) || MAX_TOKENS, MAX_TOKENS),
    };
    // reasoning_effort is only understood by the gpt-oss models.
    if (reasoning_effort && model.startsWith('openai/gpt-oss')) body.reasoning_effort = reasoning_effort;
    if (Array.isArray(tools)) {
      body.tools = tools;
      if (tool_choice) body.tool_choice = tool_choice;
    }

    try {
      const groqRes = await fetch(GROQ_URL, {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const text = await groqRes.text();
      if (groqRes.ok) {
        res.setHeader('X-Chat-Model', model);
        return res.status(200).setHeader('Content-Type', 'application/json').send(text);
      }
      console.error(`Groq ${model} error:`, groqRes.status, text.slice(0, 300));
      last = { status: groqRes.status, text };
      if (!shouldFallBack(groqRes.status, text)) break;
    } catch (error) {
      console.error(`Groq ${model} unreachable:`, error instanceof Error ? error.message : error);
    }
  }

  // Pass Groq's status through so the client's 400 fallbacks still work.
  return res.status(last.status).setHeader('Content-Type', 'application/json').send(last.text);
}
