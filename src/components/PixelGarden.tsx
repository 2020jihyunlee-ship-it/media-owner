// A small pixel garden, drawn on a single shared pixel grid.
export function PixelGarden() {
  const sparkles = [[14,38],[38,67],[56,33],[102,13],[144,29],[172,17],[220,53],[239,26],[242,86],[22,102]]
  return <svg className="pixel-garden" viewBox="0 0 260 140" aria-hidden="true" shapeRendering="crispEdges">
    <defs>
      <g id="p-star" fill="#e9d791"><path d="M2 0h2v2h2v2H4v2H2V4H0V2h2z"/></g>
      <g id="p-bush"><path fill="#274b34" d="M0 16V9h3V5h6V0h7v4h5v7h4v5z"/>
        <path fill="#548b56" d="M3 13V8h5V4h5V1h3v7h4v6z"/>
        <path fill="#87b47f" d="M7 6h4v3H7zm6-5h3v4h-3zm5 9h3v3h-3z"/></g>
      <g id="p-flower"><path fill="#8cc474" d="M3 6h2v9H3zm2 4h4v2H5z"/>
        <path fill="#f2d17a" d="M2 0h4v2h2v3H6v2H2V5H0V2h2z"/><path fill="#bc944b" d="M3 2h2v3H3z"/></g>
    </defs>
    {sparkles.map(([x,y],i)=><use key={x} href="#p-star" transform={`translate(${x} ${y}) scale(${i%3===0?0.7:0.42})`}/>)}
    <path fill="#99ba82" d="M21 105h21v-7h164v4h26v7h-21v6h-34v5H66v-5H39v-5H21z"/>
    <path fill="#426744" d="M22 94h9v-7h20v-5h28v-5h86v3h27v4h22v5h13v5h9v8h-13v6h-22v5h-29v3h-47v4H94v-4H65v-5H45v-6H31v-4h-9z"/>
    <path fill="#77a676" d="M22 92h11v-6h18v-5h29v-4h84v3h28v4h23v5h13v5h8v5h-15v5h-22v5h-29v4h-49v3H95v-4H68v-5H45v-5H30v-4h-8z"/>
    <path fill="#96bc88" d="M31 91h21v-6h28v-4h81v3h25v3h21v5h13v6h-22v5h-31v4h-49v4H94v-4H68v-5H49v-6H31z"/>
    <path fill="#abc99b" d="M35 92h20v3H35zm29-6h20v2H64zm111 12h17v2h-17zm-61 8h15v2h-15z"/>
    <path fill="#4b784e" d="M32 99h8v4h-4v6h-4zm24 6h8v7h-4v5h-4zm121 3h5v8h-5zm28-6h6v7h-6z"/>
    <use href="#p-bush" transform="translate(34 77) scale(.85)"/>
    <use href="#p-bush" transform="translate(183 72) scale(.8)"/>
    <path fill="#526e4e" d="M58 94h10v-3h56v2h16v5h-15v4H77v-3H58zm85 4h14v-3h23v3h9v3h-13v3h-26v-3h-7z"/>
    {/* The mint desktop has a little sprout growing from its case. */}
    <path fill="#20372a" d="M63 41h5v-5h54v3h10v6h4v37h-4v6h-10v4H78v-4H66v-5h-3z"/>
    <path fill="#5c9575" d="M119 40h9v4h6v36h-6v5h-9z"/>
    <path fill="#a5d5ad" d="M66 42h4v-4h49v3h6v39h-4v5H70v-4h-4z"/>
    <path fill="#e0ebc9" d="M70 39h47v3H71v37h-4V43h3z"/>
    <path fill="#75aa8b" d="M71 79h50v5H71zm49-36h4v36h-4z"/>
    <path fill="#456f53" d="M73 46h3v-2h38v2h4v26h-3v3H76v-3h-3z"/>
    <path fill="#274b38" d="M76 48h37v22H76z"/>
    <path fill="#91c7a1" d="M78 48h32v2h3v17h-3v3H78z"/>
    <path fill="#add9b6" d="M79 49h27v2H83v3h-4z"/>
    <path fill="#335d44" d="M84 54h4v6h-4zm18 0h4v6h-4zm-13 8h3v2h6v-2h3v3h-3v2h-6v-2h-3z"/>
    <path fill="#c5d6a4" d="M79 60h6v3h-6zm26 0h6v3h-6z"/>
    <path fill="#4a785e" d="M127 49h5v2h-5zm0 4h5v2h-5zm0 4h5v2h-5zM76 77h17v2H76z"/>
    <path fill="#f5d77e" d="M111 77h5v3h-5z"/>
    <path fill="#619175" d="M88 85h14v6H88z"/><path fill="#acd0a7" d="M80 90h31v3H80z"/>
    <path fill="#3b6649" d="M96 38V26h4v12z"/>
    <path fill="#7faf75" d="M96 31h-6v-3h-5v-5h6v2h5zm3-2v-7h4v-3h9v5h-5v4z"/>
    <path fill="#b8db9b" d="M89 24h5v3h-5zm15-4h7v2h-7z"/>
    <path fill="#3a5d46" d="M69 91h47v3h5v3h4v5H74v-2H61v-4h4v-3h4z"/>
    <path fill="#c0d8b8" d="M70 90h45v3h4v3h3v3H73v-2H63v-2h4v-3h3z"/>
    {[0,1].map(row=><g key={row} fill="#7d9e84">{Array.from({ length: 9 },(_,i)=><rect key={i}
      x={72+i*5-row*2} y={92+row*3} width="3" height="2"/>)}</g>)}
    {/* A pocket-sized golden friend. */}
    <path fill="#765b32" d="M146 62h5v-4h25v4h5v28h-4v5h-24v-3h-7z"/>
    <path fill="#c19b4f" d="M150 63h27v25h-3v5h-22v-4h-4z"/>
    <path fill="#efd080" d="M149 63h4v-3h20v3h4v23h-4v5h-21v-5h-3z"/>
    <path fill="#fae9ab" d="M152 63h19v2h-19zm-2 3h3v17h-3z"/>
    <path fill="#897f4e" d="M154 66h19v13h-19z"/><path fill="#e2dca0" d="M156 68h15v9h-15z"/>
    <path fill="#655d3b" d="M157 70h3v3h-3zm10 0h3v3h-3zm-6 4h5v2h-5z"/>
    <path fill="#977c46" d="M156 81h3v2h2v3h-2v2h-3v-2h-2v-3h2z"/>
    <path fill="#ac7b43" d="M168 84h3v3h-3zm4-4h3v3h-3z"/>
    <path fill="#b9934c" d="M145 72h3v9h-4v-4h-4v-4h-3v-5h4v4zm35 5h4v3h4v5h-4v-3h-4z"/>
    <path fill="#d5b56f" d="M140 68h2v4h-2zm45 12h2v3h-2z"/>
    <path fill="#655d3d" d="M154 92h5v6h-3v3h-7v-4h5zm15 0h4v5h6v4h-8v-3h-2z"/>
    <path fill="#a7d9a8" d="M162 42h4v2h2v-2h4v2h2v5h-2v2h-2v2h-4v-2h-2v-2h-2z"/>
    <use href="#p-flower" transform="translate(201 85) scale(.75)"/>
    <use href="#p-flower" transform="translate(51 93) scale(.65)"/>
    <path fill="#608858" d="M213 94v-5h2v3h2v-6h2v7h-2v2zM79 105v-4h2v2h2v-4h2v5h-2v2z"/>
    <path fill="#bfd69d" d="M186 99h4v2h-4zm-147-5h4v2h-4zm80 14h4v2h-4z"/>
  </svg>
}
