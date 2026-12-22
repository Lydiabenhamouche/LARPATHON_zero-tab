const text = (value, max) => {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Bad text from AI');
  return value.trim().slice(0, max);
};

function list(value, banned = '') {
  if (!Array.isArray(value)) throw new Error('Bad list from AI');
  const seen = new Set([banned.toLowerCase()]);
  const out = [];
  for (const item of value) {
    if (typeof item !== 'string') continue;
    const clean = item.trim().slice(0, 40);
    if (clean && !seen.has(clean.toLowerCase())) {
      seen.add(clean.toLowerCase());
      out.push(clean);
    }
  }
  if (out.length < 3) throw new Error('Not enough items from AI');
  return out;
}

export function cleanContent(raw) {
  const target = text(raw?.target, 40);
  return {
    target,
    // Built here so the mission always names the right file.
    mission: `Catch ${target}!`,
    copies: list(raw.copies, target),
    ads: list(raw.ads),
    chats: list(raw.chats),
    taunt: text(raw.taunt, 90),
  };
}
