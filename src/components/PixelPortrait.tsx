// Geometric portraits also work on devices without a colour-emoji font.
const animals: Record<string, { fur: string; edge: string; ear: string; cheeks: string }> = {
  '🐱': { fur: '#eac388', edge: '#aa8558', ear: '#cf9982', cheeks: '#e6d8b6' },
  '🦊': { fur: '#dfaa72', edge: '#a97a51', ear: '#574f42', cheeks: '#e9dfc4' },
  '🐼': { fur: '#dde4d7', edge: '#626f61', ear: '#475649', cheeks: '#e7ecdf' },
  '🐶': { fur: '#d9c6a4', edge: '#9f8d73', ear: '#927753', cheeks: '#eee0c0' },
  '🐨': { fur: '#b0c7bf', edge: '#728c83', ear: '#9daea3', cheeks: '#d8e0ce' },
  '🐯': { fur: '#e3bc76', edge: '#a88b53', ear: '#b49766', cheeks: '#eee1b0' },
}
export function PixelPortrait({emoji, size}: {emoji: string; size: number}) {
  const a = animals[emoji]
  let art
  if (a) art = <>
    <path fill={a.edge} d="M4 7h16v3h2v9h-3v2H5v-2H2v-9h2z"/>
    <path fill={a.fur} d="M4 8h16v9h-3v3H7v-3H4z"/>
    {['🐱','🦊','🐯'].includes(emoji) ? <>
      <path fill={a.fur} d="M3 2h3v2h3v5H3zm12 4h3V3h3v6h-6z"/>
      <path fill={a.ear} d="M4 4h2v2h2v2H4zm13 3h2V5h1v4h-3z"/>
    </> : <path fill={a.ear} d={emoji === '🐶' ? 'M2 5h6v3H6v8H2V5zm14 0h6v11h-4V8h-2z' : 'M1 5h7v6H1zm15 0h7v6h-7z'}/>}
    {emoji === '🐼' && <path fill={a.ear} d="M5 10h5v5H5zm9 0h5v5h-5z"/>}
    {emoji === '🐯' && <path fill="#7b6745" d="M9 7h2v3H9zm4 0h2v3h-2zM3 12h3v2H3zm15 0h3v2h-3z"/>}
    <path fill={a.cheeks} d="M5 15h5v-2h4v2h5v3h-4v2H9v-2H5z"/>
    <path fill="#3f4c3f" d="M7 11h2v3H7zm8 0h2v3h-2zm-5 4h4v2h-1v2h-2v-2h-1z"/>
    {emoji === '🐼' && <path fill="#ecf2e5" d="M7 11h1v1H7zm8 0h1v1h-1z"/>}
  </>
  else if (emoji === '🌱') art = <>
    <path fill="#83b478" d="M11 10h3v9h-3zM4 4h5v2h3v5H8V9H5V7H3V4zm10 1h4V3h5v5h-3v3h-7V7h1z"/>
    <path fill="#b9dba0" d="M4 4h4v2H4zm13 1h4v2h-4z"/>
    <path fill="#bc9770" d="M5 17h14v3h-2v3H7v-3H5z"/><path fill="#d6b68b" d="M5 17h14v2H5z"/>
  </>
  else if (emoji === '🐸') art = <>
    <path fill="#79aa72" d="M3 6h6v3h6V6h6v6h2v7h-4v2H5v-2H1v-7h2z"/>
    <path fill="#c5daa1" d="M4 7h4v5H4zm12 0h4v5h-4zm-9 9h10v4H7z"/>
    <path fill="#354e38" d="M5 8h2v3H5zm12 0h2v3h-2zm-12 7h3v1h8v-1h3v2h-3v1H8v-1H5z"/>
  </>
  else art = <>
    <path fill={emoji === '🐥' ? '#e6c573' : '#698378'} d="M9 3h7v2h4v6h2v7h-4v3H6v-3H2v-7h3V6h4z"/>
    {emoji === '🐧' && <path fill="#dfe4d3" d="M8 8h3v2h2V8h3v5h2v5h-3v2H9v-2H6v-5h2z"/>}
    <path fill="#465044" d="M7 10h2v3H7zm8 0h2v3h-2z"/>
    <path fill="#c79e5b" d="M10 13h5v2h-5zM6 21h4v2H5v-1h1zm8 0h4v1h1v1h-5z"/>
  </>
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" shapeRendering="crispEdges">{art}</svg>
}
