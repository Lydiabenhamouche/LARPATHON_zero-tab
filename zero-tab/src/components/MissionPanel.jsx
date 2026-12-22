import Sticker from './Sticker'
import { deadlineOf } from '../game/useGame'
import { aiStatus, waveAt } from '../game/ai'

const severity = { Low: 'bg-mint', Medium: 'bg-sunny', High: 'bg-tangerine', Critical: 'bg-coral' }

export default function MissionPanel({ game }) {
  const task = waveAt(game.wave)
  const total = deadlineOf(game)
  const { result, timeLeft } = game
  const isNew = !result && total - timeLeft < 4
  const urgent = !result && timeLeft <= 10

  return (
    <aside aria-label="Mission" className={`toon m-3 mt-0 shrink-0 rounded-3xl p-3 md:w-72 md:self-start md:p-5 ${result ? (result.ok ? 'bg-mint' : 'bg-coral') : 'bg-white'}`}>
      <div aria-live="polite">
        <p className="flex items-center gap-2 text-sm uppercase">
          <Sticker name={result ? (result.ok ? 'party' : 'fail') : isNew ? 'sparkles' : 'target'} />
          {result ? (result.ok ? 'Mission complete' : 'Mission failed') : isNew ? 'New mission' : 'Active mission'}
        </p>
        <h2 className="font-title text-2xl leading-tight">{result ? result.message : task.title}</h2>
      </div>
      {result ? (
        <p>Next mission in {result.wait}…</p>
      ) : (
        <>
          <p className="mt-1">{task.goal}</p>
          <p className="my-2 flex flex-wrap gap-2 text-sm">
            <span className={`rounded-full border-2 border-ink px-3 ${severity[task.severity]}`}>{task.severity}</span>
            <span className="rounded-full border-2 border-ink bg-lilac px-3">+{task.reward} XP</span>
          </p>
          <p role="timer" className={`font-title text-4xl ${urgent ? 'animate-wiggle text-red-700' : ''}`}>
            {urgent && <Sticker name="alarm" size={30} className="mr-2" />}00:{String(timeLeft).padStart(2, '0')}
          </p>
          <div className="h-4 overflow-hidden rounded-full border-3 border-ink bg-white" aria-hidden="true">
            <div className={`h-full transition-all duration-1000 ease-linear ${urgent ? 'bg-red-600' : 'bg-plum'}`} style={{ width: `${(timeLeft / total) * 100}%` }} />
          </div>
          <p className="mt-2 text-xs uppercase">{task.ai ? 'Mission written by AI' : aiStatus() === 'offline' ? 'Built-in mission (AI not reachable)' : 'Built-in mission'}</p>
          {task.taunt && <p className="mt-2 rounded-xl bg-lilac p-2 text-sm">AI villain: {task.taunt}</p>}
          <p className="mt-2 text-sm"><Sticker name="chat" size={16} className="mr-1" />{task.from.name}: “{task.from.text}”</p>
        </>
      )}
    </aside>
  )
}
