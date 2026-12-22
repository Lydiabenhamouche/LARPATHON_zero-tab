import { Folder, Globe, MessageCircle } from 'lucide-react'
import Envelope from './Envelope'

export const apps = {
  mail: { label: 'Mail', Icon: Envelope, color: 'bg-sunny' },
  files: { label: 'Files', Icon: Folder, color: 'bg-tangerine' },
  web: { label: 'Web', Icon: Globe, color: 'bg-mint' },
  chat: { label: 'Chat', Icon: MessageCircle, color: 'bg-lilac' },
}

export default function Taskbar({ open, unread }) {
  return (
    <nav aria-label="Apps" className="flex shrink-0 justify-center gap-3 border-t-3 border-ink bg-white p-3">
      {Object.entries(apps).map(([id, { label, Icon, color }], i) => (
        <button key={id} type="button" onClick={() => open(`app-${id}`, 'app', { app: id })} className={`toon relative flex min-h-14 w-20 cursor-pointer flex-col items-center justify-center rounded-2xl text-sm transition hover:-translate-y-1 ${color}`}>
          <Icon size={24} strokeWidth={2.25} fill="white" aria-hidden="true" />
          {label} <span className="sr-only">(key {i + 1})</span>
          {unread[id] > 0 && (
            <span key={unread[id]} className="absolute -top-3 -right-3 grid size-7 animate-pop place-items-center rounded-full border-3 border-ink bg-red-600 text-xs text-white">
              {unread[id]}<span className="sr-only"> unread</span>
            </span>
          )}
        </button>
      ))}
    </nav>
  )
}
