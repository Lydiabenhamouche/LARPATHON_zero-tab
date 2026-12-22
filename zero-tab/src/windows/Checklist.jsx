import { useState } from 'react'
import Button from '../components/Button'
import Sticker from '../components/Sticker'

// Tick the bad files (and only those), then confirm
export default function Checklist({ files, button, onDone, onWrong }) {
  const [picked, setPicked] = useState([])
  const toggle = (name) => setPicked((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]))
  const right = files.every((f) => Boolean(f.bad) === picked.includes(f.name))

  return (
    <>
      <ul className="my-2 space-y-1">
        {files.map((f) => (
          <li key={f.name}>
            <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border-2 border-ink px-2 has-checked:bg-sunny">
              <input type="checkbox" className="size-5 accent-grape" checked={picked.includes(f.name)} onChange={() => toggle(f.name)} />
              <Sticker name="file" />
              <span className="flex-1 break-all">{f.name}</span>
              <span className="text-xs">{f.info}</span>
            </label>
          </li>
        ))}
      </ul>
      <Button color="mint" onClick={right ? onDone : onWrong}>{button}</Button>
    </>
  )
}
