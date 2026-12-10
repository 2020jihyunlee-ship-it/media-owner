// Daytime scenery behind the original pixel characters.
export function Meadow() {
  return <svg className="meadow" viewBox="0 0 560 132" preserveAspectRatio="none"
    shapeRendering="crispEdges" aria-hidden="true">
    <defs>
      <g id="meadow-cloud">
        <path fill="#d4e7e6" d="M0 12h4V8h6V5h6V2h11v3h6v4h7v3h4v4H0z"/>
        <path fill="#fffef5" d="M0 11h4V7h6V4h6V1h11v3h6v4h7v3h4v3H0z"/>
      </g>
      <g id="meadow-flower"><path fill="#76a568" d="M3 5h1v5H3zM1 7h2v1H1z"/>
        <path fill="#fff9d5" d="M2 1h3v2h2v2H5v2H2V5H0V3h2z"/><path fill="#eabc4e" d="M2 3h3v2H2z"/></g>
      <g id="meadow-grass" fill="#8cb976"><path d="M0 3h1v2h2V1h1v4h2V3h1v3H1V5H0z"/></g>
      <g id="meadow-fence" fill="#f7f7dd"><path d="M0 4h39v3H0zm0 6h39v2H0z"/>
        {[1,13,25,37].map(x=><path key={x} d={`M${x} 2h1V0h2v2h1v13h-4z`}/>)}</g>
      <g id="meadow-tree">
        <path fill="#9a9168" d="M13 20h5v21h-5z"/><path fill="#998e5c" d="M8 24h3v4h4v3h-5v-3H8z"/>
        <path fill="#89af76" d="M0 15h3v-5h4V5h5V2h8v3h5v6h4v6h3v7h-4v4H9v-3H3v-3H0z"/>
        <path fill="#a5c58b" d="M1 14h3V9h4V5h5V2h7v4h4v8h3v6h-5v4H8v-2H3v-3H1z"/>
        <path fill="#bbd69a" d="M7 11h4V7h6v3h-4v4H7zm11 8h5v2h-5z"/>
      </g>
    </defs>
    <use href="#meadow-cloud" transform="translate(155 15) scale(.62)" opacity=".85"/>
    <use href="#meadow-cloud" transform="translate(262 32) scale(1.03)"/>
    <use href="#meadow-cloud" transform="translate(369 11) scale(.72)"/>
    <use href="#meadow-cloud" transform="translate(478 29) scale(.86)"/>
    <g transform="translate(508 8)">
      <path fill="#ffdc78" d="M5 0h10v2h4v4h2v10h-3v4h-4v1H5v-3H2v-3H0V6h2V2h3z"/>
      <path fill="#fff4b8" d="M4 5h2V3h7v2H7v2H4z"/>
      <path fill="#e9c46b" d="M8 -5h3v3H8zm15 12h3v2h-3zM-5 9h3v2h-3zm21 13h2v3h-2z"/>
    </g>
    <path fill="#d3e6c3" d="M0 115h30v-2h43v-2h57v4h46v2h39v-8h22v-5h17v-5h11v-3h17v-5h17v-4h22v-4h31v3h24v5h21v6h26v-3h21v-6h23v-4h13v-5h29v-5h17v-4h24v3h10v58H0z"/>
    <path fill="#bdd8b1" d="M0 121h47v-3h51v-2h56v3h55v-3h38v-5h22v-5h29v-4h26v-5h25v-5h38v3h30v4h25v4h19v-5h18v-6h25v-6h16v-4h26v-5h16v55H0z"/>
    <use href="#meadow-tree" transform="translate(530 57) scale(1.28)"/>
    <use href="#meadow-tree" transform="translate(544 77) scale(.74)"/>
    <use href="#meadow-fence" transform="translate(282 95) scale(.74)"/>
    <use href="#meadow-fence" transform="translate(473 98) scale(.88)"/>
    <path fill="#c0db98" d="M0 113h18v2h32v2h42v3h56v2h47v-2h31v-3h28v-3h23v-3h36v-4h31v-3h42v-3h47v2h32v3h43v3h43v-2h19v25H0z"/>
    <path fill="#afd08a" d="M0 124h24v-2h29v1h36v3h46v1h65v-2h36v-3h38v-3h53v-4h52v1h42v3h29v2h40v-2h45v-4h25v17H0z"/>
    <path fill="#d4e7b4" d="M343 112h21v1h-21zm-59 6h19v1h-19zm150-8h13v1h-13zm47 5h19v1h-19zM45 120h9v1h-9z"/>
    {[[9,115,.7],[17,118,.5],[104,125,.48],[240,118,.65],[274,115,.5],[310,112,.7],[462,109,.62],[505,117,.65],[511,115,.45],[546,120,.5]].map(([x,y,s]) =>
      <use key={x} href="#meadow-flower" transform={`translate(${x} ${y}) scale(${s})`}/>)}
    {[[5,123],[44,117],[91,123],[153,126],[203,124],[253,116],[291,113],[327,109],[371,118],[429,114],[498,124],[525,111],[547,125]].map(([x,y]) =>
      <use key={x} href="#meadow-grass" transform={`translate(${x} ${y}) scale(.65)`}/>)}
  </svg>
}
