import { createLucideIcon } from 'lucide-react'

// Lucide's mail icon hides its flap when filled, so the flap is drawn last here
export default createLucideIcon('Envelope', [
  ['rect', { x: '2', y: '4', width: '20', height: '16', rx: '2', key: 'body' }],
  ['path', { d: 'm22 7-10 6L2 7', fill: 'none', key: 'flap' }],
])
