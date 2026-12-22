import Sticker from '../components/Sticker'
// The Mail, Files, Web and Chat apps: a list you can open things from
const icon = { mail: 'mail', files: 'file', web: 'globe', chat: 'chat' }

export default function AppList({ app, items, open, offline, read }) {
  if (app === 'web' && offline) return <p className="flex items-center gap-2"><Sticker name="offline" size={28} />No internet. Reconnect first.</p>
  const list = items.filter((i) => i.app === app)
  if (!list.length) return <p>Nothing new here.</p>
  return (
    <>
      {app === 'web' && <p className="mb-2 rounded-full border-2 border-ink px-3 py-1 text-sm"><Sticker name="search" size={16} className="mr-1" />search results</p>}
      <ul className="space-y-2">
        {list.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => open(item.id, app, item)} className="flex w-full cursor-pointer items-center gap-3 rounded-xl border-3 border-ink p-2 text-left hover:bg-lilac">
              <Sticker name={icon[app]} size={30} />
              <span className="min-w-0">
                <span className="block break-words">{item.name}</span>
                <span className="block text-sm font-medium break-all">{item.sender || item.url || item.date || ''}</span>
              </span>
              {(app === 'mail' || app === 'chat') && !read.includes(item.id) && (
                <span className="ml-auto rounded-full border-2 border-ink bg-coral px-2 text-xs">New</span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
