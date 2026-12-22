import Sticker from '../components/Sticker'
import Actions from './Actions'

export default function FileView(props) {
  const file = props.win.data
  const rows = [['Type', file.kind], ['Owner', file.owner], ['Changed', file.date], ['Status', file.state]]
  return (
    <>
      <div className="text-center"><Sticker name="file" size={64} /></div>
      <h3 className="text-center font-extrabold break-all">{file.name}</h3>
      <dl className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-lilac p-3">
        {rows.map(([k, v]) => (
          <div key={k}><dt className="text-xs uppercase">{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <Actions {...props} />
    </>
  )
}
