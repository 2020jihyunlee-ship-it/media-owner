import { PixelPortrait } from './PixelPortrait'

export const emojis = [
  ['🐻', '곰'], ['🐰', '토끼'], ['🐱', '고양이'], ['🦊', '여우'],
  ['🐼', '판다'], ['🐶', '강아지'], ['🐸', '개구리'], ['🌱', '새싹'],
  ['🐥', '병아리'], ['🐨', '코알라'], ['🐯', '호랑이'], ['🐧', '펭귄'],
]
export function Avatar({ emoji, size = 29 }: { emoji: string; size?: number }) {
  if (emoji !== '🐻' && emoji !== '🐰') return <PixelPortrait emoji={emoji} size={size}/>
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" shapeRendering="crispEdges">
    {emoji === '🐻' ? <>
      <path fill="#9b784e" d="M2 3h5v2h10V3h5v6h-2v2h2v8h-3v2H5v-2H2v-8h2V9H2z"/>
      <path fill="#d3b27d" d="M2 4h4v4H2zm16 0h3v4h-3zM5 7h13v3h2v8h-3v2H7v-2H4v-8h1z"/>
      <path fill="#655741" d="M7 11h2v3H7zm9 0h2v3h-2z"/>
      <path fill="#e6d3a9" d="M9 14h6v2h2v2H8v-2h1z"/>
      <path fill="#655741" d="M10 14h4v2h-1v2h-2v-2h-1z"/>
    </> : <>
      <path fill="#d8ddc9" d="M5 1h4v8h5V2h4v10h3v8h-3v2H6v-2H3v-8h2z"/>
      <path fill="#f1efde" d="M5 1h3v10H5zm9 1h3v9h-3zm-8 9h11v2h3v6h-3v2H7v-2H4v-6h2z"/>
      <path fill="#d9b8b0" d="M6 3h2v6H6zm9 1h2v5h-2z"/>
      <path fill="#525b4d" d="M7 13h2v3H7zm8 0h2v3h-2zm-5 4h4v2h-4z"/>
      <path fill="#d6afa6" d="M10 16h4v1h-4z"/>
    </>}
  </svg>
}
