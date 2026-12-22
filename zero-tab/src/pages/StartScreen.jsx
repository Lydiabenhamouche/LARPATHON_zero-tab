import Sticker from '../components/Sticker'
import Button from '../components/Button'
import Logo from '../components/Logo'

const steps = [
  ['mail', 'Read the mission'],
  ['search', 'Find the right thing and press Send'],
  ['broom', 'Close the junk before your screen fills up'],
]

export default function StartScreen({ best, onPlay }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-7 overflow-y-auto p-4">
      <Logo />
      <ol className="flex flex-wrap justify-center gap-4">
        {steps.map(([icon, text], i) => (
          <li key={text} className="toon w-52 rounded-3xl bg-white p-4 text-center even:rotate-2 odd:-rotate-2">
            <Sticker name={icon} size={44} className="mb-2 !block mx-auto" />
            {i + 1}. {text}
          </li>
        ))}
      </ol>
      <Button color="grape" big onClick={onPlay}>Play Now</Button>
      <p>Best score: {best}</p>
    </main>
  )
}
