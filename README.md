# Zero Tab

**Play:** https://zerotabgame.dev

We try to finish one task, but popups, messages and lookalike files keep stealing our focus. Zero Tab turns this into a game: find the right item and send it before time runs out, while ads and system problems fill your screen.

## AI
Google Gemini writes new missions during the game and uses the player's mistakes to shape the next ones. Our code checks each mission and sets the timing and rewards. If the AI fails, built-in missions keep the game running.

## Built with
React, Vite, Tailwind CSS, Vercel Functions and the Gemini API. We used Claude to help write code.

## Run locally
1. Copy `.env.example` to `.env` and add your Gemini key.
2. Terminal 1: `node --env-file=.env local.js`
3. Terminal 2: `cd zero-tab`, `npm install`, `npm run dev`

Team: Fighters
