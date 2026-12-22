// Talks to our backend. AI missions wait in a queue until the game needs them.
import { ads, waves } from './scenarios'

const fooledBy = { fake: 0, wrong: 0, ad: 0 }
let queue = []
let chosen = []
let loading = false

// 'waiting' until the backend answers, then 'ai' or 'offline'
let status = 'waiting'
export const aiStatus = () => status

export const recordMistake = (kind) => { fooledBy[kind] += 1 }

// Mission number n: an AI one if it is ready, otherwise a built-in one.
// The choice is remembered so a mission never changes while you play it.
export function waveAt(n) {
  chosen[n] ??= queue.shift() || waves[n % waves.length]
  return chosen[n]
}

export const resetWaves = () => { chosen = [] }

export async function loadWave(round) {
  if (loading || queue.length > 0) return
  loading = true
  try {
    const res = await fetch('/api/wave', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ round, stats: { fooledBy } }),
    })
    const { wave, reason } = await res.json()
    status = wave ? 'ai' : 'offline'
    if (reason) console.warn('No AI mission:', reason)
    if (wave) {
      queue.push({ ...wave, ai: true })
      const icons = ['gift', 'pizza', 'cat', 'gem']
      wave.ads.forEach((ad) => ads.push({ ...ad, icon: icons[ads.length % icons.length], truth: 'irrelevant' }))
    }
  } catch {
    status = 'offline'
    // No backend: the built-in missions are used
  } finally {
    loading = false
  }
}
