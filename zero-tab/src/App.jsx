import { useState } from 'react'
import Desktop from './components/Desktop'
import GameScreen from './pages/GameScreen'
import StartScreen from './pages/StartScreen'

function readBest() {
  try { return Number(localStorage.getItem('zero-tab-best')) || 0 } catch { return 0 }
}

export default function App() {
  const [playing, setPlaying] = useState(false)

  return (
    <Desktop>
      {playing ? <GameScreen /> : <StartScreen best={readBest()} onPlay={() => setPlaying(true)} />}
    </Desktop>
  )
}
