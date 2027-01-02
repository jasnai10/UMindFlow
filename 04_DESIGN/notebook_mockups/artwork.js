
'use strict'
// Dibujos originales de la maqueta. Todos se generan en el equipo.
const paths = {
  left:'m14 6-6 6 6 6',right:'m10 6 6 6-6 6',down:'m6 10 6 6 6-6',up:'m6 14 6-6 6 6',
  next:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',close:'m6 6 12 12M6 18 18 6', plus:'M5 12h14M12 5v14',minus:'M4 12h16',
  book:'M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM4 18q0-2 2-2h13M8 3v13m4-9h4',
  folder:'M2 18V6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z',
  folderOpen:'M3 18 2 6q0-2 2-2h5l3 3h7q2 0 2 2M3 20l2-9h18l-2 9Z',
  sheet:'M5 21V3h9l5 5v13H5Zm8-18v6h6m-10 4h6m-6 4h5',
  panel:'M4 3.5h16q2 0 2 2v13q0 2-2 2H4q-2 0-2-2v-13q0-2 2-2ZM9 4v16',
  clock:'M4 7a9 9 0 1 1-1 8M3 3v6h6m3-2v5l4 2', check:'m4 12 5 5L20 6',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  arrowUp:'M12 20V4m-6 6 6-6 6 6',help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 5 2l-2 2v1m0 3v.1',
  export:'M12 3v12m-5-5 5 5 5-5M3 15v4q0 1 2 1h14q2 0 2-1v-4',
  focus:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',
  typeset:'M4 4h16M4 20h16M5 15l4-7 4 7m-7-2h6m3-3h5m-5 4h4',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon:'M21 14a9.4 9.4 0 1 1-11-11 9 9 0 0 0 11 11Z',
  delete:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7',
  pencil:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',code:'m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18',
  undo:'M9 5 3 11l6 6M3 11h10q7 0 7 8',redo:'m15 5 6 6-6 6m6-6H11q-7 0-7 8',
  list:'M8 6h13M8 12h13M8 18h13M3 6h.6M3 12h.6M3 18h.6',align:'M3 5h18M3 10h13M3 15h18M3 20h10',
  link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
  quote:'M9 8H3v6h5q0 3-4 4M21 8h-6v6h5q0 3-4 4',
  image:'M3 3h18v18H3ZM3 18l6-6 3 3 4-5 5 6M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z',
  attach:'M20 10 10 20a5 5 0 1 1-7-7L14 2a3.5 3.5 0 1 1 5 5L9 17a2 2 0 1 1-3-3l8-8',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  mic:'M9 6a3 3 0 1 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0m-7 7v4m-3 0h6',
  noMic:'M9 5a3 3 0 0 1 6 0v6M9 9v3a3 3 0 0 0 5 2M5 11a7 7 0 0 0 11 6m3-5v-1m-7 7v4m-3 0h6M3 3l18 18',
  sound:'M3 10v4M7.5 5v14M12 2v20m4.5-15v10M21 9v6',
  pause:'M8 5v14m8-14v14',play:'M6 4v16l13-8Z',stop:'M5 5h14v14H5Z',
  chat:'M5 3h14q3 0 3 3v10q0 3-3 3H9l-6 3v-6L2 6q0-3 3-3Zm2 6h10M7 13h6',
  shield:'M12 2Q6 5 3 5v6q0 8 9 11 9-3 9-11V5q-3 0-9-3ZM8 12l3 3 5-6',
  split:'M10 6 6 2 2 6m4-4v17m8-1 4 4 4-4m-4 4V5',
  compare:'M3 4h18v16H3zM12 2v20m-6-13h3m6 6h3',pin:'M8 3h8l-1 7 4 5H5l4-5-1-7Zm4 12v7',
  copy:'M9 8h12v13H9ZM5 16H3V3h11v2',
  light:'M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4Zm1 4h4',
  save:'M4 3h13l4 4v14H3V3ZM8 3v6h8V3m-9 18v-8h10v8',
  warn:'m12 3 10.5 18h-21ZM12 10v4m0 3v.1',
  circle:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7 12l3 3 7-7',
  bookmark:'M6 3h12v18l-6-4-6 4Z', spark:'M10 3Q10 12 1 12q9 0 9 9 0-9 9-9-9 0-9-9Zm9-2v6m-3-3h6',
  pen:'m3 21 8-8M3 21l3-12 9-4 4 4-4 9zM14 4l3-3 6 6-3 3z',
  table:'M3 4h18v16H3ZM3 9h18M3 15h18M9 9v11m6-11v11'
}
const repeat = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
function icon(name,size=18){
  const shape=name==='mentor'? repeat(9,i=>`<ellipse cx="12" cy="7.3" rx="3.45" ry="6" transform="rotate(${i*40} 12 12)" stroke-width="1.32"/>`):
    name==='more'?repeat(3,i=>`<circle cx="${5+7*i}" cy="12" r="1.65" stroke="none" fill="currentColor"/>`):
    `<path d="${paths[name]}" />`
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`
}
function mark(){
  return `<svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect width="36" height="36" rx="10" fill="#5953df"/><path d="M6 11q8 0 12 6v11q-5-5-12-5Z" fill="#fff"/><path d="M30 11q-8 0-12 6v11q5-5 12-5Z" fill="#d2d2ff"/><path d="M18 14C13 9 16 6 24 5q0 5-6 9" fill="#bdf4fe"/></svg>`
}
// Líneas tangentes al campo en el plano de dos cargas opuestas de igual magnitud.
function dipole(id){
  const a=127, center=354, mid=125
  const lines=[], heads=[]
  for(let deg=0;deg<180;deg+=18){
    const t=deg*Math.PI/180
    let x=-a+17*Math.cos(t),y=17*Math.sin(t)
    const pts=[]
    while(x<0 && x>-376 && y<145 && pts.length<850){
      pts.push([x,y])
      const d1=Math.hypot(x+a,y)**3,d2=Math.hypot(x-a,y)**3
      let ex=(x+a)/d1-(x-a)/d2,ey=y/d1-y/d2
      const step=1.3/Math.hypot(ex,ey)
      x+=step*ex;y+=step*ey
    }
    if(x>=0)pts.push([0,y])
    for(const sx of [1,-1])for(const sy of deg===0?[1]:[1,-1]){
      const point=([u,v])=>[(center+u*sx).toFixed(1),(mid+v*sy).toFixed(1)]
      const path=pts.filter((p,i)=>i%3===0||i===pts.length-1).map(point).join(' ')
      lines.push(`<polyline points="${path}"/>`)
      const j=Math.floor(pts.length*(deg<65?.49:.54))
      const here=point(pts[j]),next=point(pts[j+2])
      const angle=Math.atan2((next[1]-here[1])*sx,(next[0]-here[0])*sx)*180/Math.PI
      heads.push(`<path transform="translate(${here}) rotate(${angle})" d="M5 0-4-3-2 0-4 3Z"/>`)
    }
  }
  return `<svg class="field" viewBox="0 0 708 250" role="img" aria-label="Dipolo. Las líneas de campo salen de la carga positiva, a la izquierda, y entran en la negativa, a la derecha. P marca el punto medio.">
    <defs>
      <pattern id="dots${id}" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".84" fill="var(--dots)"/></pattern>
      <linearGradient id="fade${id}"><stop stop-color="white" stop-opacity=".04"/><stop offset=".17" stop-color="white"/><stop offset=".83" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity=".04"/></linearGradient>
      <mask id="edges${id}"><rect width="708" height="250" fill="url(#fade${id})"/></mask>
      ${['warm','cold'].map((color,i)=>`<radialGradient id="${color}${id}"><stop stop-color="${i?'#7164ed':'#fb8758'}" stop-opacity=".22"/><stop offset="1" stop-color="${i?'#7164ed':'#fb8758'}" stop-opacity="0"/></radialGradient>`).join('')}
    </defs>
    <rect width="708" height="250" fill="var(--fig)"/>
    <rect width="708" height="250" fill="url(#dots${id})"/>
    <circle cx="227" cy="125" r="150" fill="url(#warm${id})"/><circle cx="481" cy="125" r="150" fill="url(#cold${id})"/>
    <g mask="url(#edges${id})"><g stroke="var(--lineField)" stroke-width="1.22" fill="none">${lines.join('')}</g><g fill="var(--arrow)">${heads.join('')}</g></g>
    <path d="M354 0v250" stroke="var(--muted)" stroke-dasharray="4 5" stroke-width="1.2"/>
    <circle cx="354" cy="125" r="5.5" stroke="var(--fig)" stroke-width="2.5" fill="var(--ink)"/>
    <g fill="var(--ink)" font-family="Georgia, serif" font-weight="bold" font-style="italic" font-size="19" stroke="var(--fig)" stroke-width="5" paint-order="stroke"><text x="364" y="115">P</text></g>
    ${[227,481].map((x,i)=>`<g transform="translate(${x},125)"><circle r="20" fill="${i?'#5c57dc':'#ee724d'}" stroke="var(--fig)" stroke-width="3"/><path d="M-7 0h14${i?'':'M0-7V7'}" stroke-width="2.6" stroke-linecap="round" stroke="white"/></g>`).join('')}
  </svg>`
}
function orb(){
  return `<svg viewBox="0 0 300 190" width="100%" class="orb" aria-label="Visualización simulada de la voz" role="img"><defs><linearGradient id="voice"><stop stop-color="#6f96ff"/><stop offset=".46" stop-color="var(--purple)"/><stop offset=".75" stop-color="#9072fb"/><stop offset="1" stop-color="#32cacc"/></linearGradient></defs><g fill="none" stroke="url(#voice)" stroke-width=".95">${repeat(52,i=>{
    const t=i/52
    return `<path opacity="${.47+.23*Math.cos(6.28*t)}" d="M${150-91*Math.cos(t*2)} ${96+44*Math.sin(t*4)} ${repeat(241,k=>{
      const r=k*Math.PI/120,s=2*t
      const dx=94*Math.cos(r+s)+11*Math.sin(4*r+s),dy=62*Math.sin(r)+19*Math.cos(3*r+2*s)
      return `${k?'L':'M'}${(150+dx).toFixed(1)},${(95+dy).toFixed(1)}`
    })}Z"/>`
  })}</g></svg>`
}

