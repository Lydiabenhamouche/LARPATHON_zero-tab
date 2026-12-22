import Button from '../components/Button'
import Sticker from '../components/Sticker'
import Checklist from './Checklist'

const files = [
  { name: 'invoice.pdf.exe', info: 'unknown maker', bad: true },
  { name: 'Budget.xlsx', info: 'by Sam' },
  { name: 'FREE_GAME.scr', info: 'unknown maker', bad: true },
  { name: 'Meeting_notes.docx', info: 'by Lina' },
]

export default function Virus({ virus, dispatch }) {
  const { left, scan } = virus
  return (
    <>
      <p className="flex items-center gap-3"><Sticker name="virus" size={40} className="animate-wiggle" /><span>A virus is loose. Fix it in <b className="text-red-700">{left}s</b> or lose a heart.</span></p>
      {scan === null && <div className="mt-3 text-center"><Button color="coral" onClick={() => dispatch({ type: 'scan' })}>Run virus check</Button></div>}
      {scan !== null && scan < 100 && (
        <div className="mt-3">
          <p>Checking files… {scan}%</p>
          <div role="progressbar" aria-label="Virus check" aria-valuenow={scan} className="h-5 overflow-hidden rounded-full border-3 border-ink">
            <div className="h-full bg-mint transition-all duration-1000 ease-linear" style={{ width: `${scan}%` }} />
          </div>
        </div>
      )}
      {scan === 100 && (
        <>
          <p className="mt-2 text-sm">Check done. Tick the infected files.</p>
          <Checklist files={files} button="Remove virus" onDone={() => dispatch({ type: 'clean', problem: 'virus' })} onWrong={() => dispatch({ type: 'warn', text: 'Not quite. Look at the file endings.' })} />
        </>
      )}
    </>
  )
}
