import { AlarmClock, Brush, Bug, Cat, CircleX, FileText, Flag, Flame, Folder, Gem, Gift, Globe, HardDrive, HeartCrack, History, Hourglass, MessageCircle, PartyPopper, Pin, Pizza, Search, Send, Shield, ShieldCheck, Sparkles, Star, Target, ThumbsUp, TriangleAlert, WifiOff } from 'lucide-react'
import Envelope from './Envelope'

// Every picture in the game: a flat color with a thick dark outline
const icons = {
  alarm: [AlarmClock, '#ffd84d'], broom: [Brush, '#ffd84d'], virus: [Bug, '#7ee2a8'], cat: [Cat, '#ff8a1f'],
  fail: [CircleX, '#ff8d8d'], file: [FileText, '#ffffff'], flag: [Flag, '#ff8d8d'], flame: [Flame, '#ff8a1f'],
  folder: [Folder, '#ff8a1f'], gem: [Gem, '#93c5fd'], gift: [Gift, '#ff8d8d'], globe: [Globe, '#7ee2a8'],
  disk: [HardDrive, '#e9d5ff'], heartbreak: [HeartCrack, '#ff8d8d'], old: [History, '#e9d5ff'], wait: [Hourglass, '#ffd84d'],
  mail: [Envelope, '#ffd84d'], chat: [MessageCircle, '#e9d5ff'], party: [PartyPopper, '#ffd84d'], pin: [Pin, '#ff8d8d'],
  pizza: [Pizza, '#ffd84d'], search: [Search, '#ffffff'], send: [Send, '#ffffff'], shield: [Shield, '#93c5fd'],
  safe: [ShieldCheck, '#7ee2a8'], sparkles: [Sparkles, '#ffd84d'], star: [Star, '#ffd84d'], target: [Target, '#ff8d8d'],
  thumb: [ThumbsUp, '#7ee2a8'], warning: [TriangleAlert, '#ffd84d'], offline: [WifiOff, '#ff8d8d'],
}

export default function Sticker({ name, size = 20, className = '' }) {
  const [Icon, fill] = icons[name]
  return <Icon aria-hidden="true" size={size} fill={fill} color="var(--color-ink)" strokeWidth={2.25} className={`inline-block shrink-0 ${className}`} />
}
