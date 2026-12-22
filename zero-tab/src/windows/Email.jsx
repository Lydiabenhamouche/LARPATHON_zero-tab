import Actions from './Actions'

export default function Email(props) {
  const mail = props.win.data
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full border-3 border-ink bg-lilac font-title text-xl">{mail.sender[0]}</span>
        <p>{mail.sender}<span className="block text-sm font-medium break-all">{mail.address}</span></p>
      </div>
      <h3 className="mt-3 text-lg font-extrabold">{mail.name}</h3>
      <p className="font-medium">{mail.text}</p>
      <Actions {...props} />
    </>
  )
}
