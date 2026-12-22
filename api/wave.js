import { buildPrompt } from './_prompt.js';
import { cleanContent } from './_validate.js';
import { randomFallback } from './_fallback.js';
import { buildWave, readInput } from './_rules.js';

async function askModel(model, key, prompt) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
      signal: AbortSignal.timeout(5000),
    },
  );
  if (!res.ok) throw new Error(`Gemini error ${res.status}`);
  const data = await res.json();
  return JSON.parse(data.candidates[0].content.parts[0].text);
}

async function askAI(prompt) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY is missing');
  const first = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  try {
    return await askModel(first, key, prompt);
  } catch (err) {
    console.error(`${first} failed: ${err.message}. Trying another model.`);
    return askModel('gemini-3.1-flash-lite', key, prompt);
  }
}
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });

  let body = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  const input = readInput(body);

  let content;
  let source = 'ai';
  try {
    content = cleanContent(await askAI(buildPrompt(input)));
  } catch (err) {
    console.error('Using backup wave:', err.message);
    content = randomFallback();
    source = 'fallback';
  }
  return res.status(200).json({ source, ...buildWave(input, content) });
}
