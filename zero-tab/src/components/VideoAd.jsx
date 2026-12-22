import { useEffect, useRef } from 'react'
import Button from './Button'
import Sticker from './Sticker'

const scenes = [
  ['gift', 'Introducing: the Spoon 2!'],
  ['pizza', 'Hungry? Too bad, keep watching.'],
  ['cat', 'This cat has a business course.'],
  ['gem', 'Diamonds. For reasons.'],
]

// A fake 20 second video. The skip button shows up after 5 seconds.
export default function VideoAd({ time, dispatch }) {
  const ref = useRef(null)
  const [icon, line] = scenes[Math.floor(time / 5) % scenes.length]

  // A modal dialog keeps the keyboard inside the ad
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} aria-label="Video ad" onCancel={(e) => e.preventDefault()} className="toon m-auto w-[min(92vw,32rem)] animate-pop rounded-3xl bg-white p-4 backdrop:bg-ink/70">
      <p className="text-xs uppercase">Sponsored video</p>
      <div className="grid-paper my-2 flex h-52 flex-col items-center justify-center gap-3 rounded-2xl border-3 border-ink text-center">
        <div className="animate-float"><Sticker name={icon} size={88} /></div>
        <p className="font-title text-2xl">{line}</p>
      </div>
      <div role="progressbar" aria-label="Video progress" aria-valuenow={time} aria-valuemax={20} className="h-4 overflow-hidden rounded-full border-3 border-ink">
        <div className="h-full bg-tangerine transition-all duration-1000 ease-linear" style={{ width: `${(time / 20) * 100}%` }} />
      </div>
      <div className="mt-3 flex min-h-12 items-center justify-between gap-2">
        <p className="text-sm">{20 - time}s left. Your mission timer is still running!</p>
        {time >= 5
          ? <Button color="sunny" autoFocus onClick={() => dispatch({ type: 'skipVideo' })}>Ignore ad</Button>
          : <p className="text-sm">Ignore in {5 - time}s</p>}
      </div>
    </dialog>
  )
}
