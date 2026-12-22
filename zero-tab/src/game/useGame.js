import { useCallback, useEffect, useReducer } from 'react'
import { loadWave, waveAt } from './ai'
import { ads } from './scenarios'

// How much of the workspace each window uses
export const cost = { app: 10, mail: 10, chat: 10, web: 20, files: 25, ad: 5, security: 5, disk: 5, virus: 5, offline: 5 }
export const capacityOf = (s) => Math.min(100, s.windows.reduce((sum, w) => sum + cost[w.kind], s.diskFull ? 20 : 0))

export const AD_PENALTY = 25
export const VIDEO_EVERY = 20 // one video ad every 20 chat/web/ad clicks

const BEST_KEY = 'zero-tab-best'
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0 } catch { return 0 } }

export const deadlineOf = (s) => Math.max(15, waveAt(s.wave).deadline - (s.level - 1) * 3)

// The request itself also shows up in Chat or Mail
const itemsFor = (wave) => {
  const { from, title, items } = waveAt(wave)
  const request = {
    app: from.app, request: true, text: from.text, date: 'Just now', truth: 'irrelevant',
    ...(from.app === 'mail' ? { name: title, sender: from.name, address: 'lead@pixelco.example' } : { name: from.name }),
  }
  return [request, ...items].map((item, i) => ({ ...item, id: `${wave}-${i}`, wave }))
}

function toast(s, icon, text) {
  return { ...s, uid: s.uid + 1, toasts: [...s.toasts.slice(-2), { id: s.uid + 1, icon, text, life: 6 }] }
}

function openWindow(s, key, kind, data) {
  const z = s.z + 1
  if (s.windows.some((w) => w.key === key))
    return { ...s, z, windows: s.windows.map((w) => (w.key === key ? { ...w, z } : w)) }
  const uid = s.uid + 1
  const win = { uid, key, kind, data, z, x: (uid * 23) % 70, y: (uid * 37) % 45, dx: 0, dy: 0, kept: false }
  return { ...s, uid, z, windows: [...s.windows, win] }
}

const close = (s, uid) => ({ ...s, windows: s.windows.filter((w) => w.uid !== uid) })

function startWave(s, wave) {
  const { from, deadline } = waveAt(wave)
  const next = { ...s, wave, result: null, items: itemsFor(wave) }
  next.timeLeft = deadlineOf(next) || deadline
  return toast(next, from.app === 'mail' ? 'mail' : 'chat', `${from.name}: new request!`)
}

function loseHeart(s, message) {
  return { ...s, hearts: s.hearts - 1, combo: 0, result: { ok: false, message, wait: 4 } }
}

// Counts clicks on chat, web and ads. Every 20th one plays a video ad.
function countClick(s) {
  const clicks = s.clicks + 1
  return { ...s, clicks, video: clicks % VIDEO_EVERY === 0 ? { time: 0 } : s.video }
}

// Opening something from a taskbar app or a list
function openItem(s, { key, kind, data }) {
  let n = openWindow(s, key, kind, data)
  if (data?.id && !n.read.includes(data.id)) n = { ...n, read: [...n.read, data.id] }
  const app = kind === 'app' ? data.app : kind
  return app === 'chat' || app === 'web' ? countClick(n) : n
}

function finish(s) {
  let over = null
  if (s.hearts <= 0) over = 'You lost all three hearts.'
  else if (capacityOf(s) >= 100) over = 'Your screen filled up with too many windows.'
  return { ...s, over, video: over ? null : s.video, best: Math.max(s.best, s.score) }
}

const problems = ['disk', 'virus', 'offline']

// A system problem appears. It stays until you fix it, even if you close its window.
function breakSomething(s, kind) {
  if ((kind === 'disk' && s.diskFull) || (kind === 'virus' && s.virus) || (kind === 'offline' && s.offline)) return s
  const flags = {
    disk: { diskFull: true },
    virus: { virus: { left: 30, scan: null } },
    offline: { offline: { progress: null } },
  }
  const text = { disk: 'Your disk is full.', virus: 'Virus detected!', offline: 'Connection lost.' }
  const cleared = { ...s, deleted: s.deleted.filter((id) => !id.startsWith(`${kind}:`)) }
  return openWindow(toast({ ...cleared, ...flags[kind] }, kind, text[kind]), kind, kind)
}

function systemTick(s) {
  let n = s
  if (n.virus) {
    const left = n.virus.left - 1
    const scan = n.virus.scan === null ? null : Math.min(100, n.virus.scan + 25)
    n = { ...n, virus: { left, scan } }
    if (left <= 0)
      n = toast({ ...n, virus: null, hearts: n.hearts - 1, combo: 0, windows: n.windows.filter((w) => w.kind !== 'virus') }, 'heartbreak', 'The virus won. You lost a heart.')
  }
  if (n.offline && n.offline.progress !== null) {
    const progress = n.offline.progress + 34
    n = progress < 100
      ? { ...n, offline: { progress } }
      : toast({ ...n, offline: null, windows: n.windows.filter((w) => w.kind !== 'offline') }, 'globe', 'You are back online.')
  }
  // One new problem every 22 seconds, starting at 0:15
  if (n.time >= 15 && (n.time - 15) % 22 === 0) n = breakSomething(n, problems[((n.time - 15) / 22) % 3])
  return n
}

function initial() {
  const base = { score: 0, best: readBest(), hearts: 3, combo: 0, done: 0, level: 1, time: 0, windows: [], toasts: [], reported: [], uid: 0, z: 1, paused: false, over: null, diskFull: false, virus: null, offline: null, read: [], clicks: 0, video: null, adsFallen: 0, deleted: [] }
  return startWave(base, 0)
}

function tick(s) {
  let n = { ...s, time: s.time + 1, toasts: s.toasts.map((t) => ({ ...t, life: t.life - 1 })).filter((t) => t.life > 0) }

  // While a video plays, no new pop-ups or problems arrive. The timers keep running.
  if (n.video) {
    const time = n.video.time + 1
    n = { ...n, video: time >= 20 ? null : { time } }
  }
  n = n.video ? n : systemTick(n)

  // Ads arrive faster as the level goes up
  const every = Math.max(4, 10 - n.level)
  if (!n.video && n.time % every === 0) {
    const i = (n.time / every) % ads.length
    n = openWindow(n, `ad-${n.time}`, 'ad', { ...ads[i], id: `ad-${n.time}`, name: ads[i].title })
  }

  if (n.result) {
    const wait = n.result.wait - 1
    return wait > 0 ? { ...n, result: { ...n.result, wait } } : startWave(n, n.wave + 1)
  }
  const timeLeft = n.timeLeft - 1
  return timeLeft > 0 ? { ...n, timeLeft } : loseHeart({ ...n, timeLeft: 0 }, 'Too slow! Time ran out.')
}

function act(s, a) {
  switch (a.type) {
    case 'restart': return initial()
    case 'tick': return s.paused ? s : tick(s)
    case 'pause': return { ...s, paused: !s.paused }
    case 'open': return openItem(s, a)
    case 'skipVideo': return s.video?.time >= 5 ? { ...s, video: null } : s
    case 'delete': return { ...s, deleted: [...s.deleted, ...a.ids] }
    case 'fall': {
      // The player clicked an ad's bait
      const adsFallen = s.adsFallen + 1
      const third = adsFallen % 3 === 0
      const hurt = { ...s, adsFallen, combo: 0, score: Math.max(0, s.score - AD_PENALTY), hearts: third ? s.hearts - 1 : s.hearts }
      const text = third ? `3 ads! -${AD_PENALTY} XP and you lost a heart.` : `You fell for an ad: -${AD_PENALTY} XP`
      return countClick(openWindow(toast(hurt, third ? 'heartbreak' : 'warning', text), a.key, 'ad', a.data))
    }
    case 'focus': return { ...s, z: s.z + 1, windows: s.windows.map((w) => (w.uid === a.uid ? { ...w, z: s.z + 1 } : w)) }
    case 'move': return { ...s, windows: s.windows.map((w) => (w.uid === a.uid ? { ...w, dx: a.dx, dy: a.dy } : w)) }
    case 'keep': return { ...s, windows: s.windows.map((w) => (w.uid === a.uid ? { ...w, kept: !w.kept } : w)) }
    case 'close': return close(s, a.uid)
    case 'scan': return { ...s, virus: s.virus && { ...s.virus, scan: 0 } }
    case 'reconnect': return { ...s, offline: s.offline && { progress: 0 } }
    case 'clean': {
      const fixed = { ...s, windows: s.windows.filter((w) => w.kind !== a.problem) }
      if (a.problem === 'disk') return toast({ ...fixed, diskFull: false, score: s.score + 30 }, 'broom', 'Disk cleaned. +30 XP')
      return toast({ ...fixed, virus: null, score: s.score + 60 }, 'safe', 'Virus removed. +60 XP')
    }
    case 'dismiss': return { ...s, toasts: s.toasts.filter((t) => t.id !== a.id) }

    case 'submit': {
      if (s.result) return toast(s, 'wait', 'Wait for the next mission.')
      if (a.item.wave !== s.wave) return toast(s, 'old', 'That belongs to an old mission.')
      if (a.item.truth !== 'correct')
        return loseHeart(s, a.item.truth === 'fake' ? 'Oh no, that one was fake!' : 'Real, but not what they asked for.')
      const combo = s.combo + 1
      const points = waveAt(s.wave).reward * (combo >= 5 ? 2 : 1) + s.timeLeft * 3
      const done = s.done + 1
      return {
        ...s, combo, done, score: s.score + points, level: 1 + Math.floor(done / 2),
        windows: s.windows.filter((w) => w.data?.id !== a.item.id),
        result: { ok: true, message: `Well done! +${points} XP`, wait: 4 },
      }
    }

    case 'report': {
      const without = { ...s, windows: s.windows.filter((w) => w.data?.id !== a.item.id) }
      if (a.item.truth !== 'fake') return toast({ ...without, combo: 0 }, 'warning', 'That one was not fake. Combo reset.')
      if (s.reported.includes(a.item.id)) return without
      return toast({ ...without, combo: s.combo + 1, score: s.score + 50, reported: [...s.reported, a.item.id] }, 'safe', 'Fake caught! +50 XP')
    }

    case 'trust': {
      const without = close(s, a.uid)
      if (a.item.truth !== 'fake') return toast(without, 'thumb', 'Yes, this one is safe.')
      const hurt = { ...without, hearts: s.hearts - 1, combo: 0, windows: without.windows.filter((w) => w.data?.id !== a.item.id) }
      return toast(hurt, 'heartbreak', 'You trusted a fake!')
    }

    default: return s
  }
}

function reducer(s, a) {
  if (s.over && a.type !== 'restart') return s
  const next = finish(act(s, a))
  if (capacityOf(s) < 70 && capacityOf(next) >= 70 && !next.over) return toast(next, 'warning', 'Screen almost full! Close something.')
  return next
}

export function useGame() {
  const [game, dispatch] = useReducer(reducer, null, initial)

  useEffect(() => {
    if (game.over) return
    const id = setInterval(() => dispatch({ type: 'tick' }), 1000)
    return () => clearInterval(id)
  }, [game.over])

  useEffect(() => {
    try { localStorage.setItem(BEST_KEY, String(game.best)) } catch { /* storage blocked */ }
  }, [game.best])

  // Fetch the next mission early so the player never waits
  useEffect(() => { loadWave(game.wave + 2) }, [game.wave])

  const open = useCallback((key, kind, data) => dispatch({ type: 'open', key, kind, data }), [])
  return { game, dispatch, open }
}
