# Zero Tab: backend report

## Idea
A game about digital overload. Find and send the right file, mail, page or message while ads and system problems flood the screen. An AI "villain" sends more of what fools you.

## Architecture
React game -> `POST /api/wave` (Vercel function) -> Gemini API -> check -> game rules -> wave.
If Gemini fails, a second model is tried; if that fails too, built-in missions are used.

## Design choices
- **AI writes text, code owns the rules.** Reward, deadline and difficulty are set by code, and every AI mission is checked (exactly one correct item).
- **Adaptive.** The game reports what fooled the player; the next wave has more of it.
- **Safe.** The API key stays on the server, and only numbers and known names from the request reach the prompt.
- **No database.** The high score stays in the browser (localStorage).

## API: POST /api/wave
Request:

    { "round": 3, "stats": { "fooledBy": { "fake": 2, "wrong": 0, "ad": 1 } } }

Response: `{ "source": "ai", "wave": { title, goal, taunt, from, items, ads, severity, reward, deadline } }`.
If the AI fails: `{ "source": "fallback", "wave": null }` and the game uses its built-in missions.

The game loads the next mission early (`zero-tab/src/game/ai.js`), so the player never waits.

## AI and tools used
Google Gemini API (default model `gemini-3.5-flash-lite`) for wave text. Vercel serverless functions. Claude helped write the backend.

## Run and deploy
Local: `node --env-file=.env local.js`, then `cd zero-tab && npm install && npm run dev`.
Deploy: import the repo in Vercel (root directory = repo root), add `GEMINI_API_KEY`. `vercel.json` builds the front end.

## Limits
The endpoint is public with no rate limit, and answers are visible in the network tab. Fine for a hackathon demo.
