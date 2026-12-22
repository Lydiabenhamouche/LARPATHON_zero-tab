import { useCallback, useEffect, useState } from 'react'
import VideoAd from '../components/VideoAd'
import { resetWaves } from '../game/ai'
import Crash from './Crash'
import Button from '../components/Button'
import Hud from '../components/Hud'
import MissionPanel from '../components/MissionPanel'
import Taskbar, { apps } from '../components/Taskbar'
import Toasts from '../components/Toasts'
import Window from '../components/Window'
import { useGame } from '../game/useGame'
import DiskFull from '../windows/DiskFull'
import Offline from '../windows/Offline'
import Virus from '../windows/Virus'
import Ad from '../windows/Ad'
import AppList from '../windows/AppList'
import Article from '../windows/Article'
import Chat from '../windows/Chat'
import Email from '../windows/Email'
import FileView from '../windows/FileView'
import Security from '../windows/Security'
import GameOver from './GameOver'

// One entry per window style
const styles = {
  mail: { title: 'Mail', icon: 'mail', color: 'bg-sunny', width: 380, Body: Email },
  files: { title: 'File', icon: 'folder', color: 'bg-tangerine', width: 380, Body: FileView },
  web: { title: 'Web page', icon: 'globe', color: 'bg-mint', width: 480, Body: Article },
  chat: { title: 'Chat', icon: 'chat', color: 'bg-lilac', width: 360, Body: Chat },
  ad: { title: 'AMAZING!!!', icon: 'star', color: 'bg-coral', width: 290, Body: Ad },
  disk: { title: 'Storage error', icon: 'warning', color: 'bg-coral', width: 360, Body: DiskFull },
  virus: { title: 'Security alert', icon: 'virus', color: 'bg-coral', width: 360, Body: Virus },
  offline: { title: 'Network error', icon: 'offline', color: 'bg-coral', width: 300, Body: Offline },
  security: { title: 'Security check', icon: 'shield', color: 'bg-white', width: 320, Body: Security },
}

// Messages and mails the player has not opened yet
const unreadCounts = (game) => {
  const count = (app) => game.items.filter((i) => i.app === app && !game.read.includes(i.id)).length
  return { mail: count('mail'), chat: count('chat') }
}

export default function GameScreen() {
  const { game, dispatch, open } = useGame()
  const [crashed, setCrashed] = useState(false)
  const showGameOver = useCallback(() => setCrashed(true), [])

  // Keyboard shortcuts: 1-4 open apps, P pauses
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key.toLowerCase() === 'p') return dispatch({ type: 'pause' })
      const id = Object.keys(apps)[Number(e.key) - 1]
      if (id && !game.paused && !game.video) open(`app-${id}`, 'app', { app: id })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dispatch, open, game.paused, game.video])

  const restart = () => {
    setCrashed(false)
    resetWaves()
    dispatch({ type: 'restart' })
  }

  if (game.over && !crashed) return <Crash reason={game.over} onDone={showGameOver} />
  if (game.over) return <GameOver game={game} onRestart={restart} />

  if (game.paused)
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-6">
        <h2 className="font-title text-6xl">Paused</h2>
        <Button color="grape" big autoFocus onClick={() => dispatch({ type: 'pause' })}>Resume</Button>
      </main>
    )

  return (
    <>
      <Hud game={game} onPause={() => dispatch({ type: 'pause' })} open={open} />
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <MissionPanel game={game} />
        <main aria-label="Desktop" className="relative min-h-0 flex-1">
          {game.windows.map((win) => {
            if (win.kind === 'app') {
              const { app } = win.data
              return (
                <Window key={win.uid} win={win} dispatch={dispatch} title={apps[app].label} icon={{ mail: 'mail', files: 'folder', web: 'globe', chat: 'chat' }[app]} color={apps[app].color} width={380}>
                  <AppList app={app} items={game.items} open={open} offline={game.offline} read={game.read} />
                </Window>
              )
            }
            const { Body, ...style } = styles[win.kind]
            return (
              <Window key={win.uid} win={win} dispatch={dispatch} {...style}>
                <Body win={win} dispatch={dispatch} open={open} virus={game.virus} offline={game.offline} deleted={game.deleted} />
              </Window>
            )
          })}
        </main>
      </div>
      <Toasts toasts={game.toasts} dispatch={dispatch} />
      <Taskbar open={open} unread={unreadCounts(game)} />
      {game.video && <VideoAd time={game.video.time} dispatch={dispatch} />}
    </>
  )
}
