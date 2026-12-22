import { useEffect, useState } from 'react'
import Sticker from '../components/Sticker'

// The PC crashes before the Game Over screen. No flashing, only shaking.
export default function Crash({ reason, onDone }) {
  const [blue, setBlue] = useState(false)

  useEffect(() => {
    const first = setTimeout(() => setBlue(true), 1800)
    const second = setTimeout(onDone, 4500)
    return () => { clearTimeout(first); clearTimeout(second) }
  }, [onDone])

  if (blue)
    return (
      <main role="alert" className="flex flex-1 flex-col items-start justify-center gap-4 bg-blue-800 p-8 text-white sm:px-32">
        <p className="font-title text-8xl">:(</p>
        <p className="text-2xl">Your PC ran into a problem.</p>
        <p>{reason}</p>
        <div className="h-4 w-full max-w-md overflow-hidden rounded-full border-2 border-white">
          <div className="h-full animate-load bg-white" />
        </div>
        <p className="font-mono text-sm">STOP CODE: TOO_MANY_TABS</p>
      </main>
    )

  return (
    <main className="relative flex-1 animate-shake overflow-hidden grayscale-50">
      {Array.from({ length: 14 }, (_, i) => (
        <div key={i} className="toon absolute w-64 animate-pop rounded-2xl bg-white [animation-fill-mode:backwards]" style={{ left: `${(i * 6) % 75}%`, top: `${(i * 13) % 70}%`, animationDelay: `${i * 90}ms` }}>
          <p className="border-b-3 border-ink bg-coral px-3 py-1">System error</p>
          <p className="flex items-center gap-3 p-3"><Sticker name="warning" size={32} />Not responding</p>
        </div>
      ))}
    </main>
  )
}
