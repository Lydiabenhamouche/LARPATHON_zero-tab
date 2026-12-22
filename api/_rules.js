// The code owns the rules. The AI only writes text.
const KINDS = ['copy', 'ad', 'chat', 'fake_x'];
const COST = { file: 6, copy: 6, ad: 8, chat: 5, fake_x: 8 };
const BOSSES = ['mom', 'group_chat', 'update'];

const clamp = (n, min, max) => Math.min(max, Math.max(min, Math.floor(Number(n)) || min));

export function readInput(body) {
  const fooled = body?.stats?.fooledBy || {};
  let weakness = null;
  let worst = 0;
  for (const kind of KINDS) {
    const count = clamp(fooled[kind], 0, 999);
    if (count > worst) [weakness, worst] = [kind, count];
  }
  return { round: clamp(body?.round, 1, 99), weakness };
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildWave({ round, weakness }, c) {
  const timeLimit = Math.max(12, 26 - round);
  const junkCount = Math.min(6 + round * 2, 20);
  const copyCount = Math.min(2 + Math.floor(round / 2) + (weakness === 'copy' ? 2 : 0), c.copies.length);

  const items = shuffle(c.copies).slice(0, copyCount).map((label) => ({ kind: 'copy', label }));
  const ads = shuffle(c.ads);
  const chats = shuffle(c.chats);
  const base = ['ad', 'chat', 'fake_x'];
  for (let i = 0; i < junkCount; i++) {
    const kind = weakness && weakness !== 'copy' && i % 2 === 0 ? weakness : base[i % 3];
    const pool = kind === 'chat' ? chats : ads;
    items.push({ kind, label: pool[i % pool.length] });
  }

  const mixed = shuffle(items);
  // The real file shows up somewhere in the first 60% of the popups.
  mixed.splice(Math.floor(Math.random() * mixed.length * 0.6), 0, { kind: 'file', label: c.target });

  const gap = Math.floor((timeLimit * 1000 * 0.6) / mixed.length);
  const popups = mixed.map((p, i) => ({
    id: `r${round}-${i}`,
    ...p,
    cost: COST[p.kind],
    delayMs: i * gap,
  }));

  return {
    round,
    mission: c.mission,
    taunt: c.taunt,
    timeLimit,
    boss: round % 5 === 0 ? BOSSES[(round / 5 - 1) % BOSSES.length] : null,
    targetId: popups.find((p) => p.kind === 'file').id,
    popups,
  };
}
