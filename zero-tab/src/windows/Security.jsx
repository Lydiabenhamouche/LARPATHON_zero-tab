import Sticker from '../components/Sticker'
import { recordMistake } from '../game/ai'
import Button from '../components/Button'

// Shows clues. It never says "this is fake": the player decides.
export default function Security({ win, dispatch }) {
  const item = win.data
  const clues = [
    ['Name', item.sender || item.site || item.owner || item.name],
    ['Address', item.address || item.url || (item.app === 'files' ? 'Company drive' : 'Team chat')],
    ['Date', item.date || 'Today'],
  ]
  return (
    <>
      <p>Look closely. Anything strange?</p>
      <dl className="mt-2 rounded-xl bg-lilac p-3">
        {clues.map(([k, v]) => (
          <div key={k} className="flex gap-2"><dt>{k}:</dt><dd className="font-mono break-all">{v}</dd></div>
        ))}
      </dl>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button color="mint" onClick={() => {
          if (item.truth === 'fake') recordMistake('fake')
          dispatch({ type: 'trust', item, uid: win.uid })
        }}><Sticker name="thumb" size={16} className="mr-1" />Trust</Button>
        <Button color="coral" onClick={() => dispatch({ type: 'report', item })}><Sticker name="flag" size={16} className="mr-1" />Report</Button>
      </div>
    </>
  )
}
