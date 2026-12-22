import Button from '../components/Button'
import Logo from '../components/Logo'

export default function GameOver({ game, onRestart }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-4 text-center">
      <Logo text="Game Over" color="text-coral" />
      <div className="toon animate-pop rounded-3xl bg-white px-10 py-5">
        <p role="alert" className="text-lg">{game.over}</p>
        <p className="mt-2 font-title text-4xl">{game.score} XP</p>
        <p>Best: {game.best} · Missions done: {game.done}</p>
      </div>
      <Button color="grape" big onClick={onRestart} autoFocus>Play Again</Button>
    </main>
  )
}
