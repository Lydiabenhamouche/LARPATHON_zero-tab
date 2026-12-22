import Sticker from '../components/Sticker'
import Checklist from './Checklist'

const files = [
  { name: 'temp_cache.tmp', info: '4 GB', bad: true },
  { name: 'Proposal_FINAL_v2_APPROVED.pdf', info: '2 MB' },
  { name: 'old_installer(3).exe', info: '6 GB', bad: true },
  { name: 'Team_photos', info: '1 GB' },
]

export default function DiskFull({ dispatch }) {
  return (
    <>
      <p className="flex items-center gap-3"><Sticker name="disk" size={40} />Disk C: has 0 MB left.</p>
      <div className="my-2 h-4 rounded-full border-3 border-ink bg-red-600" />
      <p className="text-sm">Tick the junk. Keep what people need.</p>
      <Checklist files={files} button="Delete junk" onDone={() => dispatch({ type: 'clean', problem: 'disk' })} onWrong={() => dispatch({ type: 'warn', text: 'Check again: junk only, all of it.' })} />
    </>
  )
}
