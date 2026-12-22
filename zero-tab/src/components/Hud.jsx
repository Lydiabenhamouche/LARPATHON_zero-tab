import Sticker from './Sticker'
import { Heart, Pause } from 'lucide-react'
import { capacityOf } from '../game/useGame'
import Button from './Button'

export default function Hud({ game, onPause, open }) {
  const used = capacityOf(game)
  const bar = used >= 70 ? 'bg-coral' : used >= 40 ? 'bg-sunny' : 'bg-mint'
  const clock = `${Math.floor(game.time / 60)}:${String(game.time % 60).padStart(2, '0')}`

  const alerts = [
    game.virus && ['virus', `Virus ${game.virus.left}s`],
    game.diskFull && ['disk', 'Disk full +20%'],
    game.offline && ['offline', 'Offline'],
  ].filter(Boolean)

  return (
    <header className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
      <p className="toon rounded-full bg-white px-4 py-1">Score <b>{game.score}</b> · Best {game.best}</p>
      <p className="toon rounded-full bg-white px-4 py-1">Level {game.level} · {clock}</p>
      {game.combo >= 3 && <p className="toon animate-wiggle rounded-full bg-sunny px-4 py-1"><Sticker name="flame" className="mr-1" />Combo x{game.combo}</p>}

      {game.adsFallen > 0 && <p className="toon rounded-full bg-coral px-4 py-1">Ads clicked {game.adsFallen % 3 || 3}/3</p>}
      {alerts.map(([kind, label]) => (
        <Button key={kind} color="coral" onClick={() => open(kind, kind)}><Sticker name={kind} className="mr-1" />{label}</Button>
      ))}

      <div className="flex min-w-52 flex-1 items-center gap-2">
        <span>Screen {used}%</span>
        <div role="meter" aria-label="Screen space used" aria-valuenow={used} aria-valuemin={0} aria-valuemax={100} className="h-5 flex-1 overflow-hidden rounded-full border-3 border-ink bg-white">
          <div className={`h-full transition-all ${bar}`} style={{ width: `${used}%` }} />
        </div>
      </div>

      <div className="flex" role="img" aria-label={`${game.hearts} of 3 hearts left`}>
        {[1, 2, 3].map((n) => (
          <Heart key={n} size={32} className={n <= game.hearts ? 'fill-red-600' : 'fill-white opacity-50'} />
        ))}
      </div>
      <Button onClick={onPause} aria-label="Pause game"><Pause size={18} /></Button>
    </header>
  )
}
