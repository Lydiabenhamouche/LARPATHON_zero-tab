import { useEffect, useState } from 'react'
import { loadWave, resetWaves } from './game/ai'
import Desktop from './components/Desktop'
import GameScreen from './pages/GameScreen'
import StartScreen from './pages/StartScreen'

function readBest() {
  try { return Number(localStorage.getItem('zero-tab-best')) || 0 } catch { return 0 }
}

export default function App() {
  const [playing, setPlaying] = useState(false)

  // Ask for the first AI mission while the player reads the start screen
  useEffect(() => { loadWave(1) }, [])

  const play = () => {
    resetWaves()
    setPlaying(true)
  }

  return (
    <Desktop>
      {playing ? <GameScreen /> : <StartScreen best={readBest()} onPlay={play} />}
    </Desktop>
  )
}
