const test = async (body) => {
  const r = await fetch('http://localhost:3000/api/wave', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const d = await r.json();
  console.log(r.status, d.source, d.mission, d.boss, d.taunt);
  console.table(d.popups);
};
await test({ round: 1 });
await test({ round: 5, stats: { fooledBy: { ad: 5 } } });