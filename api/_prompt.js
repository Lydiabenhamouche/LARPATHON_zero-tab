const HINTS = {
  copy: 'fake copies of the file. Make the copies look very close to the real name.',
  ad: 'ads. Make the ads very tempting.',
  chat: 'chat messages. Make the chats feel urgent.',
  fake_x: 'fake close buttons. Make the ads look like system alerts.',
};

export function buildPrompt({ round, weakness }) {
  return `You are the villain of ZERO TAB, a fast arcade game about a student drowning in popups.
Write the text for round ${round}. Players read each popup in one second.
${weakness ? `The player keeps falling for ${HINTS[weakness]} Mock them for it in "taunt".` : 'Tease the player in "taunt".'}
Return only JSON with this shape:
{"target": "exact file name", "copies": [6 strings], "ads": [6 strings], "chats": [6 strings], "taunt": "string"}
Rules:
- target, copies, ads, chats: under 36 characters each.
- copies: look like the target but are all different from it.
- Student life, simple English, funny, safe for teenagers.
- Invented names only. No real people, brands or links.
- Choose a new school situation each time. Random seed: ${Math.floor(Math.random() * 100000)}`;
}
