export default function Logo({ text = 'Zero tab', color = 'text-white' }) {
  return (
    <h1 className={`animate-float text-center font-title text-7xl [-webkit-text-stroke:12px_var(--color-ink)] [paint-order:stroke_fill] sm:text-9xl ${color}`}>
      {text}
    </h1>
  )
}
