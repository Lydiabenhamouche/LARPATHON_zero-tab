import Sticker from '../components/Sticker'
import Checklist from './Checklist'

const files = [
  { name: 'temp_cache.tmp', info: '4 GB', bad: true },
  { name: 'Proposal_FINAL_v2_APPROVED.pdf', info: '2 MB' },
  { name: 'old_installer(3).exe', info: '6 GB', bad: true },
  { name: 'Team_photos', info: '1 GB' },
]

export default function DiskFull({ dispatch, deleted }) {
  // Space comes back with each junk file deleted
  const freed = files.filter((f) => f.bad && deleted.includes(`disk:${f.name}`)).reduce((sum, f) => sum + parseInt(f.info), 0)
  return (
    <>
      <p className="flex items-center gap-3"><Sticker name="disk" size={40} /><span>Not enough space on disk C:. You need <b>10 GB</b>, you have <b>{freed} GB</b>.</span></p>
      <div className="my-2 h-4 overflow-hidden rounded-full border-3 border-ink bg-red-600" aria-hidden="true">
        <div className="h-full bg-mint transition-all" style={{ width: `${freed * 10}%` }} />
      </div>
      <Checklist kind="disk" files={files} what="junk" button="Delete ticked files" deleted={deleted} dispatch={dispatch} />
    </>
  )
}
