import { useState } from 'react'
import Button from '../components/Button'
import Sticker from '../components/Sticker'

// Delete every bad file. Partial progress counts, and the player is told what is left.
export default function Checklist({ kind, files, what, button, deleted, dispatch }) {
  const [picked, setPicked] = useState([])
  const [message, setMessage] = useState('')
  const shown = files.filter((f) => !deleted.includes(`${kind}:${f.name}`))
  const toggle = (name) => setPicked((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]))
  const badLeft = shown.filter((f) => f.bad)

  function confirm() {
    if (!picked.length) return setMessage('Tick a file first.')
    const removed = badLeft.filter((f) => picked.includes(f.name))
    const needed = shown.find((f) => !f.bad && picked.includes(f.name))
    const left = badLeft.length - removed.length
    setPicked([])
    if (removed.length) dispatch({ type: 'delete', ids: removed.map((f) => `${kind}:${f.name}`) })
    if (!left) return dispatch({ type: 'clean', problem: kind })
    const done = removed.length ? `${removed.length} deleted. ` : ''
    const keep = needed ? `${needed.name} is needed, so it stays. ` : ''
    setMessage(`${done}${keep}Not enough yet: ${left} ${what} ${left > 1 ? 'files' : 'file'} still here.`)
  }

  return (
    <>
      <p className="text-sm">{badLeft.length > 1 ? <>Delete <b>all {badLeft.length}</b> {what} files.</> : <>Delete the <b>last</b> {what} file.</>}</p>
      <ul className="my-2 space-y-1">
        {shown.map((f) => (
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
      <p role="status" className={message ? 'mb-3 rounded-xl border-2 border-ink bg-coral p-2 text-sm' : ''}>{message}</p>
      <Button color="mint" onClick={confirm}>{button}</Button>
    </>
  )
}
