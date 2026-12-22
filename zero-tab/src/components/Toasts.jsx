import Sticker from './Sticker'
export default function Toasts({ toasts, dispatch }) {
  return (
    <div role="status" className="pointer-events-none absolute right-3 bottom-24 z-[9999] flex w-64 flex-col gap-2">
      {toasts.map((t) => (
        <button key={t.id} type="button" onClick={() => dispatch({ type: 'dismiss', id: t.id })} className="toon pointer-events-auto flex animate-pop cursor-pointer items-center gap-2 rounded-2xl bg-white p-3 text-left text-sm">
          <Sticker name={t.icon} size={28} />{t.text}
        </button>
      ))}
    </div>
  )
}
