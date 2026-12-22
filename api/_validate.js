const FIELDS = {
  files: ['name', 'kind', 'owner', 'date', 'state'],
  mail: ['name', 'sender', 'address', 'text'],
  web: ['name', 'site', 'url', 'author', 'date', 'text'],
  chat: ['name', 'text', 'date'],
};

const text = (value, max = 120) => {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Missing text from AI');
  return value.trim().slice(0, max);
};

// Throws if the AI's mission would break the game
export function cleanContent(raw, app) {
  const items = (Array.isArray(raw?.items) ? raw.items : []).slice(0, 5).map((item) => {
    const clean = { app, truth: item?.truth };
    for (const field of FIELDS[app]) clean[field] = text(item?.[field]);
    if (!['correct', 'irrelevant', 'fake'].includes(clean.truth)) throw new Error('Bad truth label');
    return clean;
  });
  if (items.length < 3) throw new Error('Not enough items');
  if (items.filter((i) => i.truth === 'correct').length !== 1) throw new Error('Need exactly one correct item');

  return {
    title: text(raw.title, 50),
    goal: text(raw.goal, 100),
    taunt: text(raw.taunt, 90),
    from: {
      app: raw.from?.app === 'mail' ? 'mail' : 'chat',
      name: text(raw.from?.name, 30),
      text: text(raw.from?.text),
    },
    items,
    ads: (Array.isArray(raw.ads) ? raw.ads : []).slice(0, 2).map((ad) => ({
      title: text(ad?.title, 40),
      text: text(ad?.text, 60),
      button: text(ad?.button, 20),
    })),
  };
}
