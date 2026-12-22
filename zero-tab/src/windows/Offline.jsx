import Button from '../components/Button'
import Sticker from '../components/Sticker'

export default function Offline({ offline, dispatch }) {
  return (
    <div className="text-center">
      <Sticker name="offline" size={56} />
      <p className="my-2">No internet. The Web app will not load.</p>
      {offline.progress === null
        ? <Button color="sunny" onClick={() => dispatch({ type: 'reconnect' })}>Reconnect</Button>
        : <p role="status">Reconnecting…</p>}
    </div>
  )
}
