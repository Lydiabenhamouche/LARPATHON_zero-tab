// The code owns the rules. The AI only writes the story.
const LEVELS = [
  { severity: 'Low', reward: 50, deadline: 45 },
  { severity: 'Medium', reward: 100, deadline: 40 },
  { severity: 'High', reward: 200, deadline: 35 },
  { severity: 'Critical', reward: 350, deadline: 30 },
];
const APPS = ['files', 'mail', 'web', 'chat'];
const KINDS = ['fake', 'wrong', 'ad'];

const count = (n) => Math.min(999, Math.max(0, Math.floor(Number(n)) || 0));

export function readInput(body) {
  const round = Math.max(1, Math.min(99, count(body?.round)));
  let weakness = null;
  let worst = 0;
  for (const kind of KINDS) {
    const n = count(body?.stats?.fooledBy?.[kind]);
    if (n > worst) [weakness, worst] = [kind, n];
  }
  return { round, weakness, app: APPS[Math.floor(Math.random() * APPS.length)] };
}

export function buildWave({ round }, content) {
  const items = [...content.items].sort(() => Math.random() - 0.5);
  return { ...content, items, ...LEVELS[Math.min(LEVELS.length - 1, Math.floor((round - 1) / 2))] };
}
