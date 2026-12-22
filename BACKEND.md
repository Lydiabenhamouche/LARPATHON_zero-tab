# Zero Tab: backend report

## Idea
An arcade game about digital overload. Catch the right file while popups, ads, copies and chat messages flood the screen. An AI "villain" sends more of what fools you.

## Architecture
React game -> `POST /api/wave` (Vercel function) -> Gemini API -> check -> game rules -> wave.
If Gemini fails, is slow (7 s) or returns bad data, a backup wave is used.

## Design choices
- **AI writes text, code owns the rules.** Timing, difficulty, costs and the correct answer are set by code.
- **Adaptive.** The game reports what fooled the player; the next wave has more of it.
- **Safe.** The API key stays on the server, and only numbers and known names from the request reach the prompt.
- **No database.** The high score stays in the browser (localStorage).

## API: POST /api/wave
Request (send totals for the current run):

    { "round": 2, "stats": { "fooledBy": { "ad": 3, "chat": 0, "copy": 1, "fake_x": 0 } } }

Response:

    {
      "source": "ai",
      "round": 2,
      "mission": "Catch project_FINAL.pdf!",
      "taunt": "Free pizza again?",
      "timeLimit": 24,
      "boss": null,
      "targetId": "r2-3",
      "popups": [ { "id": "r2-0", "kind": "ad", "label": "Win a phone", "cost": 8, "delayMs": 0 } ]
    }

## Rules for the front end
- Show each popup after `delayMs`. Each open popup adds `cost` to the workspace bar. 100 = game over.
- Catch the popup whose id is `targetId`: round won.
- Catch a `copy` or run out of time: lose 1 heart. Count a wrong catch in `fooledBy.copy`.
- Clicking an `ad` or `chat` instead of swiping it: count it in `fooledBy`.
- `fake_x`: its X button opens two more popups. Count it in `fooledBy.fake_x`.
- `file` and `copy` must look identical, or the answer is visible.
- `boss`: `mom`, `group_chat` or `update`, every 5th round.
- Ask for the next wave while the player sees the round result, to hide loading.

## AI and tools used
Google Gemini API (default model `gemini-3.5-flash-lite`) for wave text. Vercel serverless functions. Claude helped write the backend.

## Run and deploy
1. Copy `api/`, `package.json`, `.gitignore`, `.env.example` to the repo root. Keep `"type": "module"` if the React app has its own `package.json`.
2. Get a key in Google AI Studio.
3. In Vercel, import the repo, add `GEMINI_API_KEY`, then deploy.
4. Test:

        curl -X POST https://YOUR-APP.vercel.app/api/wave -H "Content-Type: application/json" -d '{"round":1}'

`"source": "ai"` means Gemini works. `"fallback"` means check the Vercel logs.

## Limits
The endpoint is public with no rate limit. The answer is visible to someone who inspects the network. Both are acceptable for a hackathon demo.
