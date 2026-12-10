// Small pixel illustrations for the three parts of the diary.
export function DiaryStamp({ kind }: { kind: number }) {
  return <svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" shapeRendering="crispEdges">
    {kind === 0 ? <>
      <path fill="#8a784a" d="M7 3h2v2h1v22H7z"/>
      <path fill="#bf9650" d="M10 5h14v2h4v2h-2v3h-2v2h3v3h-6v-1H10z"/>
      <path fill="#efc253" d="M10 4h13v2h4v2h-3v3h-3v2h4v2h-5v-1H10z"/>
      <path fill="#ffe4a1" d="M11 5h9v2h-9z"/>
      <path fill="#8aa76c" d="M3 27h4v-2h4v2h4v2H3z"/>
      <path fill="#a5bc85" d="M4 24h2v3H4zm9 1h2v3h-2z"/>
    </> : kind === 1 ? <>
      <path fill="#709c6b" d="M4 6h24v21h-2v2H6v-2H4z"/>
      <path fill="#fffdf1" d="M6 10h20v15H6z"/>
      <path fill="#a0bc86" d="M5 6h22v5H5z"/>
      <path fill="#57715b" d="M9 3h3v6H9zm11 0h3v6h-3z"/>
      <path fill="#90b275" d="M9 17h3v3h3v-3h3v-3h3v-2h3v4h-3v3h-3v3h-3v3h-3v-3H9z"/>
    </> : <>
      <path fill="#5e8d9f" d="M2 6h10v1h3v2h3V7h3V6h9v19h-9v1h-3v2h-4v-2h-3v-1H2z"/>
      <path fill="#b4d6e3" d="M3 6h8v1h4v16h-4v-1H3z"/>
      <path fill="#f7f7e7" d="M5 5h6v1h4v15h-4v-1H5zm12 2h3V5h7v15h-7v1h-3z"/>
      <path fill="#9fb9bd" d="M7 9h5v2H7zm0 4h5v2H7zm13-4h5v2h-5zm0 4h5v2h-5z"/>
      <path fill="#e3af74" d="M21 4h3v8l-2-1h-1z"/>
    </>}
  </svg>
}
