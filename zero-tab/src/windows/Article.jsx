import Sticker from '../components/Sticker'
import Actions from './Actions'

export default function Article(props) {
  const page = props.win.data
  return (
    <>
      <p className="rounded-full border-2 border-ink bg-gray-100 px-3 py-1 text-sm break-all"><Sticker name="globe" size={16} className="mr-1" />{page.url}</p>
      <p className="mt-3 text-sm">{page.site}</p>
      <h3 className="font-title text-2xl leading-tight">{page.name}</h3>
      <p className="text-sm font-medium">By {page.author} · {page.date}</p>
      <p className="mt-2 font-medium">{page.text}</p>
      <Actions {...props} />
    </>
  )
}
