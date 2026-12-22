import { Folder, Globe, MessageCircle } from 'lucide-react'
import Envelope from './Envelope'

export const apps = {
  mail: { label: 'Mail', Icon: Envelope, color: 'bg-sunny' },
  files: { label: 'Files', Icon: Folder, color: 'bg-tangerine' },
  web: { label: 'Web', Icon: Globe, color: 'bg-mint' },
  chat: { label: 'Chat', Icon: MessageCircle, color: 'bg-lilac' },
}

export default function Taskbar({ open }) {
  return (
    <nav aria-label="Apps" className="flex shrink-0 justify-center gap-3 border-t-3 border-ink bg-white p-3">
      {Object.entries(apps).map(([id, { label, Icon, color }], i) => (
        <button key={id} type="button" onClick={() => open(`app-${id}`, 'app', { app: id })} className={`toon flex min-h-14 w-20 cursor-pointer flex-col items-center justify-center rounded-2xl text-sm transition hover:-translate-y-1 ${color}`}>
          <Icon size={24} strokeWidth={2.25} fill="white" aria-hidden="true" />
          {label} <span className="sr-only">(key {i + 1})</span>
        </button>
      ))}
    </nav>
  )
}
