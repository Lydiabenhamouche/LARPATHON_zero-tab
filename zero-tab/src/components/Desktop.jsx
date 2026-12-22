// The wallpaper shared by every screen
export default function Desktop({ children }) {
  return (
    <div className="relative flex h-dvh flex-col overflow-hidden grid-paper">
      {children}
    </div>
  )
}
