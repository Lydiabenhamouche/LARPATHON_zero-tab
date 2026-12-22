import Sticker from '../components/Sticker'
import Button from '../components/Button'
import { recordMistake } from '../game/ai'

// Same buttons for every email, file, article and chat
export default function Actions({ win, dispatch, open }) {
  const item = win.data
  if (item.request) return <p className="mt-3 rounded-xl bg-sunny p-2 text-sm"><Sticker name="pin" size={16} className="mr-1" />This is your mission request.</p>
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <Button color="mint" onClick={() => {
        if (item.truth !== 'correct') recordMistake(item.truth === 'fake' ? 'fake' : 'wrong')
        dispatch({ type: 'submit', item })
      }}><Sticker name="send" size={16} className="mr-1" />Send</Button>
      <Button color="sunny" onClick={() => open(`sec-${item.id}`, 'security', item)}><Sticker name="search" size={16} className="mr-1" />Inspect</Button>
      <Button color="coral" onClick={() => dispatch({ type: 'report', item })}><Sticker name="flag" size={16} className="mr-1" />Report</Button>
      <Button aria-pressed={win.kept} onClick={() => dispatch({ type: 'keep', uid: win.uid })}><Sticker name="pin" size={16} className="mr-1" />{win.kept ? 'Kept' : 'Keep'}</Button>
    </div>
  )
}
