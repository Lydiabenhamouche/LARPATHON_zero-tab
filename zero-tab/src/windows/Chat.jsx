import Actions from './Actions'

export default function Chat(props) {
  const chat = props.win.data
  return (
    <>
      <p className="text-sm"><span className="mr-1 inline-block size-3 rounded-full border-2 border-ink bg-mint" />{chat.name} is online</p>
      <p className="mt-2 w-fit rounded-2xl rounded-bl-none border-3 border-ink bg-lilac px-4 py-2">{chat.text}</p>
      <p className="mt-1 text-xs">{chat.date}</p>
      <Actions {...props} />
    </>
  )
}
