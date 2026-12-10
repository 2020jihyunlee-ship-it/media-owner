import type { ReactNode } from 'react'
const drawings: Record<string, ReactNode> = {
  settings: <><path d="m9.8 3 .7-1h3l.7 1 .4 1.8 1.6.9 1.8-.6 1.2.2 1.5 2.6-.4 1.2-1.4 1.2v2l1.4 1.3.4 1.2-1.5 2.6-1.2.2-1.8-.6-1.6.9-.4 1.8-.7 1h-3l-.7-1-.4-1.8-1.6-.9-1.8.6-1.2-.2-1.5-2.6.4-1.2 1.4-1.3v-2L3.7 9.1l-.4-1.2 1.5-2.6L6 5.1l1.8.6 1.6-.9Z"/><circle cx="12" cy="11.4" r="3.1"/></>,
  download: <><path d="M12 3v12m-4.5-4.5L12 15l4.5-4.5M4 16v4h16v-4"/></>,
  upload: <><path d="M12 15V3m-4.5 4.5L12 3l4.5 4.5M4 16v4h16v-4"/></>,
  flag: <><path d="M5 21V4h7l2 2h6v10h-7l-2-2H5" /></>,
  check: <><rect x="3.5" y="4" width="17" height="17" rx="2"/><path d="m7.5 12 3 3 6-7"/></>,
  book: <><path d="M12 6C8 3 5 4 2.5 4.5V19C6 18 9 18 12 20c3-2 6-2 9.5-1V4.5C18 4 15 3 12 6Z"/><path d="M12 6v14"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M2.5 20v-2a6.5 6.5 0 0 1 13 0v2ZM16 5a3 3 0 0 1 0 6m2 3c2.2.3 3.5 2 3.5 4.2V20"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
  calendar: <><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4m9-4v4m-13 3h17M8 14h2m4 0h2"/></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></>,
  heart: <path d="M12 20 3.7 12a5.2 5.2 0 0 1 7.5-7l.8 1 .8-1a5.2 5.2 0 0 1 7.5 7Z"/>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  edit: <><path d="m4 16-1 5 5-1L21 7l-4-4Zm11-11 4 4"/></>,
  plus: <path d="M12 5v14m-7-7h14"/>,
  help: <><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1.2-1.5 2.5m0 3v.2"/></>,
  close: <path d="m6 6 12 12m0-12L6 18"/>,
  shield: <><path d="m12 2 8 4v6c0 4.5-3.5 7.5-8 10-4.5-2.5-8-5.5-8-10V6Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>,
  spark: <><path d="m13 2 1.8 6.5L21 11l-6.2 2.3L13 20l-2-6.7L5 11l6-2.5Z"/><path d="m4 3 .6 2.2L7 6l-2.4.7L4 9l-.6-2.3L1 6l2.4-.8Z"/></>,
  phone: <><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/></>,
}
export function Icon({ name, size = 20, className = '' }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    {drawings[name] || drawings.spark}
  </svg>
}
export function PixelLogo() {
  return <svg viewBox="0 0 32 30" className="pixel-logo" aria-hidden="true" shapeRendering="crispEdges">
    <path fill="#a7eab2" d="M4 2h22v2h3v17h-3v3h-8v3h6v2H7v-2h6v-3H4v-3H1V5h3z"/>
    <path fill="#1b3826" d="M5 6h20v13H5z"/><path fill="#b7f0bf" d="M8 9h3v3H8zm11 0h3v3h-3zm-8 5h8v2h-8z"/>
    <path fill="#89b595" d="M5 21h14v1H5z"/><path fill="#f4d784" d="M22 20h3v2h-3z"/>
  </svg>
}
