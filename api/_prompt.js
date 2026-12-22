const HINTS = {
  fake: 'fakes. Make the fake item very convincing, with one small clue such as a look-alike address.',
  wrong: 'old or draft versions. Make the wrong items look very close to the right one.',
  ad: 'ads. Make the ads very tempting.',
};

// The fields the game shows for each kind of item
const SHAPES = {
  files: '{"name": "file name", "kind": "PDF", "owner": "first name", "date": "Today 09:10", "state": "Approved or Draft", "truth": ""}',
  mail: '{"name": "subject", "sender": "name", "address": "a@b.example", "text": "one sentence", "truth": ""}',
  web: '{"name": "headline", "site": "site name", "url": "site.example/page", "author": "name", "date": "Today", "text": "one sentence", "truth": ""}',
  chat: '{"name": "person", "text": "one sentence", "date": "Just now", "truth": ""}',
};

export function buildPrompt({ round, weakness, app }) {
  return `You write mission ${round} for ZERO TAB, a fast game about finding the right item among digital noise.
The player must find one item in the ${app} app and send it.
${weakness ? `The player keeps falling for ${HINTS[weakness]} Mock them for it in "taunt".` : 'Tease the player in "taunt".'}
Return only JSON:
{"title": "short mission title", "goal": "how to recognise the right item", "taunt": "one short sentence",
 "from": {"app": "chat", "name": "who asks", "text": "the request"},
 "items": [4 items shaped like ${SHAPES[app]}],
 "ads": [2 items shaped like {"title": "", "text": "", "button": ""}]}
Rules:
- "truth" is "correct" for exactly one item, "fake" for at most one, and "irrelevant" for the others.
- Only the correct item matches the goal. The player must be able to tell from what is shown.
- Simple English, student life, safe for teenagers. Invented names. Web and mail domains end in .example.
- Keep every string short (under 90 characters).
- The goal may only use details visible in the items: web items have no email sender and no tags.
- Pick a new situation. Random seed: ${Math.floor(Math.random() * 100000)}`;
}
