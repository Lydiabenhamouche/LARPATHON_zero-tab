import Sticker from '../components/Sticker'
import Button from '../components/Button'
import { ads } from '../game/scenarios'
import { recordMistake } from '../game/ai'

export default function Ad({ win, dispatch, open }) {
  const ad = win.data
  // Clicking the bait opens yet another ad
  const bait = () => {
    recordMistake('ad')
    const next = ads[win.uid % ads.length]
    open(`more-${win.uid}`, 'ad', { ...next, id: `more-${win.uid}`, name: next.title })
  }
  return (
    <div className="text-center">
      <p className="text-left text-xs uppercase">Sponsored</p>
      <div className="animate-wiggle"><Sticker name={ad.icon} size={60} /></div>
      <h3 className="font-title text-2xl leading-tight text-plum">{ad.title}</h3>
      <p>{ad.text}</p>
      <div className="mt-3 flex justify-center gap-2">
        <Button color="sunny" onClick={bait}>{ad.button}</Button>
        <Button color="coral" onClick={() => dispatch({ type: 'report', item: ad })}><Sticker name="flag" size={16} className="mr-1" />Report</Button>
      </div>
    </div>
  )
}
