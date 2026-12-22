const colors = {
  grape: 'bg-grape text-white',
  white: 'bg-white text-ink',
  mint: 'bg-mint text-ink',
  coral: 'bg-coral text-ink',
  sunny: 'bg-sunny text-ink',
}

export default function Button({ color = 'white', big, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`toon cursor-pointer rounded-full font-extrabold transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-none ${big ? 'px-10 py-3 font-title text-3xl' : 'min-h-11 px-4 text-sm'} ${colors[color]} ${className}`}
      {...props}
    />
  )
}
