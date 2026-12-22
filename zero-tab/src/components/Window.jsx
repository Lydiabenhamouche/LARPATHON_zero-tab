import Sticker from './Sticker'
import { X } from 'lucide-react'
import { useRef } from 'react'

// The one window shell that every popup and app reuses
export default function Window({ win, title, icon, color, width, dispatch, children }) {
  const ref = useRef(null)
  const drag = useRef(null)

  // Move the window but never let it leave the desktop
  function moveBy(dx, dy, start) {
    const { box, area, from } = start
    const x = Math.min(Math.max(dx, area.left - box.left), area.right - box.right)
    const y = Math.min(Math.max(dy, area.top - box.top), area.bottom - box.bottom)
    dispatch({ type: 'move', uid: win.uid, dx: from.dx + x, dy: from.dy + y })
  }
  const measure = () => ({
    box: ref.current.getBoundingClientRect(),
    area: ref.current.parentElement.getBoundingClientRect(),
    from: { dx: win.dx, dy: win.dy },
  })

  function onKeyDown(e) {
    const step = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, -30], ArrowDown: [0, 30] }[e.key]
    if (!step) return
    e.preventDefault()
    moveBy(...step, measure())
  }

  return (
    <section
      ref={ref}
      aria-label={title}
      onPointerDown={() => dispatch({ type: 'focus', uid: win.uid })}
      onKeyDown={(e) => e.key === 'Escape' && dispatch({ type: 'close', uid: win.uid })}
      className="toon absolute flex max-h-[95%] max-w-[calc(100%-1rem)] animate-pop flex-col overflow-hidden rounded-2xl bg-white"
      style={{
        width,
        zIndex: win.z,
        left: `max(8px, calc((100% - ${width}px) * ${win.x / 100}))`,
        top: `${win.y / 2}%`,
        transform: `translate(${win.dx}px, ${win.dy}px)`,
      }}
    >
      <header className={`flex items-center border-b-3 border-ink ${color}`}>
        <div
          tabIndex={0}
          aria-label={`${title}. Drag or use arrow keys to move.`}
          onKeyDown={onKeyDown}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { ...measure(), px: e.clientX, py: e.clientY }
          }}
          onPointerMove={(e) => drag.current && moveBy(e.clientX - drag.current.px, e.clientY - drag.current.py, drag.current)}
          onPointerUp={() => (drag.current = null)}
          className="flex flex-1 cursor-grab touch-none items-center gap-2 px-3 py-2 font-extrabold select-none"
        >
          <Sticker name={icon} />{title}{win.kept && <Sticker name="pin" size={16} />}
        </div>
        <button type="button" aria-label={`Close ${title}`} onClick={() => dispatch({ type: 'close', uid: win.uid })} className="m-1 grid size-10 cursor-pointer place-items-center rounded-full border-3 border-ink bg-white hover:bg-coral">
          <X size={18} strokeWidth={4} />
        </button>
      </header>
      <div className="overflow-y-auto p-4">{children}</div>
    </section>
  )
}
