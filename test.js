const res = await fetch('http://localhost:3000/api/wave', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ round: 3, stats: { fooledBy: { fake: 2 } } }),
});
console.log(res.status, JSON.stringify(await res.json(), null, 2));
