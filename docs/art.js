import { random } from './data.js'
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=(d,fill='none',a='')=>`<path d="${d}" fill="${fill}" ${a}/>`
const at=(x,y,k,s,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">${s}</g>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
export function ear(col='#c49028'){
 const grain=path('M0 0Q-11 -7 -4 -20Q6 -10 0 0Z',col)
 return `<g fill="${col}"><path d="M0 64 Q-23 -70 56 -112" stroke="${col}" stroke-width="2" fill="none"/>${
  each(9,i=>{
    const t=i/10
    return at(-46*t+102*t*t,52-254*t+98*t*t,1-i*.019,at(-2,0,1,grain,-20)+at(3,-6,1,grain,45),-10+7*i)
  })}${at(42,-104,1,grain,68)}</g>`
}
export function logo(){
 return `<svg viewBox="0 0 80 80" aria-hidden="true"><g transform="translate(40 40)">
  <circle r="37" fill="#193f40"/>${at(-22,6,.28,ear('#fff5d8'),-13)}
  <g transform="scale(-1 1)">${at(-22,6,.28,ear('#fff5d8'),-13)}</g>
  ${dot(0,-8,9,'#ecac55')}
  ${path('M-22 11L-5 -3L2 4L10 -3L22 11Q0 34 -22 11Z','#fff5d8')}
  ${path('M-19 11Q0 7 18 14M-16 16Q-3 13 12 19M-8 21L0 21','none','stroke="#193f40" stroke-width="2"')}</g></svg>`
}
const colors=[
 ['#183d60','#447495','#9cbdc8','#df5540','#d8ad60','#f6e3a2'],
 ['#173d41','#326c64','#88aa93','#de4931','#df9a28','#f7ce5d'],
 ['#252e50','#455984','#9999b6','#e68251','#ce9133','#fddc8b'],
 ['#124566','#217977','#80b7b8','#dd6340','#c6ad42','#ffe287'],
 ['#143e31','#427457','#a6bc87','#ea8134','#8fa447','#e4d063'],
 ['#67283a','#a0515a','#dc9992','#bc333c','#d9a44d','#f7da86']
]
function hill(y,amp,col,r,step=20){
 let d='M-10 540'
 for(let x=-10;x<445;x+=step) d+='L'+x+' '+Math.round(y+amp*(.3*r()+Math.sin(x*.032)*.21+Math.cos(x*.018)*.5))
 return path(d+'V555Z',col)
}
function village(x,y,k,dark,light,r){
 const tree=`<path d="M0 0V-40" stroke="${dark}" stroke-width="1.4"/>${path('M0 -59 Q-8 -40 -7 -32L-4 -34L-10 -17L-6 -19L-13 -4H11L5 -19L10 -18L5 -36L7 -33Z',dark)}`
 const house=`<rect x="-18" y="-15" width="38" height="15" fill="${light}" stroke="${dark}"/>
 ${path('M-25 -13L-10 -29H12L25 -13Z',dark)}${path('M-18 -14L-9 -24L-1 -14Z',light)}
 ${each(4,i=>`<rect x="${i*6-7}" y="-11" width="4" height="9" fill="${dark}"/>`)}`
 return at(x,y,k,each(8,i=>at(i*12-54,2,.34+r()*.87,tree))+at(-21,4,.64,house)+at(9,5,1,house))
}
function field(y,dark,a,b,r){
 return path(`M0 ${y-15}Q150 ${y+12} 400 ${y-6}V550H0Z`,a)+
 each(20,i=>{
  const end=i*64-450
  return path(`M240 ${y-3} Q${end} ${y+30} ${end-90} 514H${end+7}Q${end+45} ${y+30} 242 ${y}`,i%3===0?dark:b)
 })+
 each(540,i=>{
  const x=Math.round(r()*400), z=Math.round(r()*100)
  return `M${x} ${y+z}l${i%2?1:-1} -${Math.ceil(1+z*.05)}`
 }).replace(/^(.*)$/,'<path d="$1" stroke="#fff6c8" fill="none" stroke-width="1.25" opacity=".66"/>')
}
const clouds=(x,y,k,c)=>at(x,y,k,path('M-56 0H52Q59 -4 43 -5H30Q27 -11 16 -10Q10 -25 -7 -14Q-11 -9 -13 -8Q-24 -11 -29 -5H-50Q-68 -3 -56 0M-24 4H35L6 7Z',c))
const bird=(x,y,s,c)=>at(x,y,s,path('M-17 -7Q-5 -7 0 1Q5 -6 15 -5Q4 -2 0 6Q-6 -4 -17 -7',c),-13)
function vertical(s,x,y,h,font,fill){
 const step=h/s.length
 return `<g font-size="${font}" fill="${fill}" text-anchor="middle">${[...s].map((ch,i)=>`<text x="${x}" y="${Math.round(y+step*(i+.5)+font*.37)}">${ch}</text>`).join('')}</g>`
}
function gradient(id,stops,vertical=false){
 return `<linearGradient id="${id}" ${vertical?'x2="0" y2="1"':''}>${stops.map(([pos,c,opacity=1])=>`<stop offset="${pos}%" stop-color="${c}" stop-opacity="${opacity}"/>`).join('')}</linearGradient>`
}
const white='#fffdf1', brown='#886a42'
function scenery(theme,r,dark,mid,pale,x,sun){
 const circle=dot(x,260,56,sun)
 const streaks=each(20,i=>path(`M${x-51} ${260+i*3}h${Math.floor(r()*119)}`,'none','stroke="#fff2b0" stroke-width="1.5" opacity=".35"'))
 const sky=`<rect width="400" y="37" height="343" fill="url(#sky)"/>`
 const mountain=hill(321,48,pale,r)+hill(352,30,mid,r,13)+hill(381,32,dark,r,9)
 const haze=clouds(55,244,.93,white)+clouds(339,293,1.2,white)
 const birds=bird(316,156,.7,dark)+bird(340,140,.46,dark)
 switch(theme){
  case 0:
   return sky+circle+path('M0 348L87 198L136 277L240 331L308 226L400 315V393H0Z',pale)+
    path('M49 264L87 198L116 245L97 232L92 263L77 235L71 252L70 239ZM269 281L308 226L346 263L318 250L325 271L306 256L302 271L297 258Z',white)+mountain+
    each(110,()=>dot(400*r(),120+243*r(),r()*2.7+.8,white))
  case 2:
   return sky+each(100,()=>dot(400*r(),45+248*r(),r()*1.7+.4,'#fff2b8'))+
    dot(309,233,43,'#ffdf8f')+mountain+each(38,()=>dot(400*r(),361+44*r(),r()*2+.6,'#ffe085'))
  case 3:
   return sky+circle+streaks+haze+birds+mountain+path('M0 305Q80 260 188 344Q310 398 400 278V459H0Z',mid)+
    each(5,j=>each(6,i=>at(i*90-j%2*45,345+j*17,1,path('M-46 0A46 44 0 0 1 46 0',mid)+each(5,k=>path(`M-${46-k*8} 0a${46-k*8} ${44-k*8} 0 0 1 ${92-k*16} 0`,'none','stroke="#f0eccc" stroke-width="3"')))))
  case 4:
   return sky+circle+birds+mountain+each(32,i=>at(i*13,385+r()*24,.5+r()*1.6,path('M0 -72L-18 -28L-10 -32L-25 0H24L10 -30L17 -27Z',i%3===0?mid:dark)))+
    each(11,i=>at(50+300*r(),198+104*r(),.5+r(),path('M0 0Q-4 -17 25 -20Q28 1 0 0Z',mid),i*31))
  case 5:{
   const sakura=each(5,i=>at(0,0,1,path('M0 2Q-20 -13 -4 -26L0 -22L4 -26Q19 -12 0 2','#f8cbbe','stroke="#b35461" stroke-width="1.2"'),i*72))+dot(0,0,4,'#cf8135')
   return sky+circle+haze+mountain+each(14,i=>at(i%2===0?35+r()*75:295+r()*95,189+r()*161,.4+r()*.92,sakura,i*57))
  }
  default:return circle+streaks+haze+birds+mountain
 }
}

export function bag(m){
 const [dark,mid,pale,sun,amber,gold]=colors[m.theme], r=random(m.id+'bag')
 const bg='#fffbee', xSun=m.g[8]%2?308:92
 const outline='M14 9Q199 14 386 9L385 36Q391 57 390 100L393 401Q394 456 383 482L386 514Q209 521 13 514L16 482Q5 451 8 381L10 119Q7 54 15 35Z'
 const textColor=m.theme===1?'#182e31':dark
 const glyph=Math.min(83,Math.floor(332/m.name.length))
 const grain=ear('#b58223')
 const sky=['#c3dfed',white,'#262c53','#93d3d8','#cfdfaf','#f4d5cf'][m.theme]
 const label=m.theme===2?white:dark
 const details=each(250,i=>{
  const x=r()*435|0, y=r()*295|0
  return `M${x} ${y}h${Math.floor(4+r()*45)}`
 })
 const seal=m.theme===5?'花印':'特選'
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 526" role="img" aria-label="${m.name}の米袋" font-family="'Yu Mincho','Hiragino Mincho ProN','Noto Serif CJK JP',serif" font-weight="900">
 <defs>
 <clipPath id="pack"><path d="${outline}"/></clipPath>
 ${gradient('fold',[[0,brown,.7],[2,white,.1],[3,brown,.27],[6,white,.45],[9,brown,.08],[13,white,.3],[20,white,0],[70,white,0],[85,white,.24],[90,brown,.12],[93,white,.3],[96,brown,.21],[98,white,.45],[100,brown,.7]])}
 ${gradient('ends',[[0,brown,.3],[3,white,0],[6,brown,.19],[8,white,.6],[12,white,0],[82,white,0],[90,'#503219',.18],[93,white,.2],[96,'#473420',.23],[99,white,.4],[100,brown,.36]],true)}
 ${gradient('paper',[[0,'#f5ead0'],[18,'#fffdf3'],[76,bg],[100,'#edd7a3']],true)}
 ${gradient('sky',[[0,sky],[100,m.theme===2?pale:white]],true)}
 <pattern id="stripe" width="4" height="5" patternUnits="userSpaceOnUse"><path stroke="#49331c" opacity=".25" d="M0 0v5"/><path stroke="#fff" opacity=".5" d="M2 0v5"/></pattern>
 </defs>
 <g clip-path="url(#pack)">
 <rect width="400" height="526" fill="url(#paper)"/>
 <path d="${details}" fill="none" stroke="#b8965b" opacity=".08"/>
 ${scenery(m.theme,r,dark,mid,pale,xSun,sun)}
 ${village(68,404,.88,dark,white,r)}${village(342,403,1.14,dark,white,r)}
 ${field(406,mid,amber,gold,r)}
 <g transform="translate(400 0) scale(-1 1)">${at(34,231,1.01,grain,3)}${at(68,268,.76,grain,27)}</g>
 ${at(45,230,.82,grain,6)}
 <path d="M155 34H248L252 355L246 415L239 397L235 423L224 411L213 429L203 417L197 424L183 422L168 427L165 401L153 415Z" fill="${bg}" opacity=".98"/>
 <rect x="98" y="39" width="204" height="36" rx="16" fill="${bg}"/>
 <g fill="${dark}" text-anchor="middle">
 <text x="200" y="69" font-size="20" letter-spacing="4">国 産 精 米</text>
 <path d="M111 61h14m150 0h14" stroke="${dark}" stroke-width="2"/>
 </g>
 ${vertical(m.name,200,73,328,glyph,textColor)}
 ${at(117,107,1,`<rect x="-18" y="-32" width="36" height="64" rx="5" stroke="${sun}" stroke-width="3" fill="${white}"/>${vertical(seal,0,-27,54,23,sun)}`,-6)}
 ${vertical(m.town+'産',277,82,19*(m.town.length+1),16,label)}
 ${at(43,411,.83,grain,13)}${at(19,417,.97,grain,21)}
 <rect y="474" width="400" height="50" fill="${dark}"/>
 <rect y="468" width="400" height="3" fill="${white}"/>
 <rect y="472" width="400" height="3" fill="${dark}"/>
 <rect x="38" y="424" width="69" height="37" rx="5" fill="${dark}"/>
 <text x="73" y="452" font-family="serif" text-anchor="middle" font-size="30" fill="${white}">5<tspan font-size="22"> kg</tspan></text>
 <path d="M0 29H400M0 35H400" stroke="${dark}" stroke-width="3"/>
 <path d="M0 495H400" stroke="${gold}" stroke-width="2"/>
 <path d="M0 0H400V29H0ZM0 495H400V523H0Z" fill="url(#stripe)"/>
 ${each(2,i=>`<g transform="translate(${i*400} 0) scale(${i?-1:1} 1)">${each(13,j=>{
 const y=j<6?31+r()*38:455+r()*31
 const dx=Math.floor(24+r()*85),dy=Math.floor((j<6?1:-1)*r()*60)
 return path(`M9 ${y}l${dx} ${dy}L6 ${y+5}Z`,j%2?'#68492f':'#fff',`opacity="${j%2 ? .07 : .34}"`)
 })}</g>`)}
 <rect width="400" height="525" fill="url(#fold)"/><rect width="400" height="525" fill="url(#ends)"/>
 </g><path d="${outline}" stroke="#7e6649" opacity=".38" fill="none"/></svg>`
}

// 背景用の版画。遠景と田の畝を別々の版に重ねる。
export function landscape(){
 const r=random('sato')
 const far='#e4dbb6',near='#dcd39f', amber='#e0bb60', light='#fbefd0'
 return `<svg viewBox="0 0 1500 540" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
 ${clouds(63,163,1.65,'#ebdca6')}${clouds(149,185,.79,'#ebdca6')}${clouds(1419,268,1.32,'#ebdca6')}
 ${bird(138,99,.82,'#ac9250')}${bird(103,124,.6,'#ac9250')}${bird(159,130,.44,'#ac9250')}
 ${path('M0 226L62 267L112 246L157 271L209 309L348 351L596 421L817 510L1411 369L1500 316V540H0Z',far)}
 ${path('M0 299Q73 280 189 353T513 437L879 530L1500 374V540H0Z',near)}
 ${each(42,i=>at(i*10,377+r()*30,.5+r()*.85,path('M-25 0L-12 -22L-15 -20L0 -62L17 -22L9 -23L26 0','#c5c18a')))}
 ${village(103,397,1.28,'#aaa66c',light,r)}${village(1430,428,.88,'#b9af71',light,r)}
 ${path('M0 394Q305 365 627 510L1500 408V540H0Z','#e8cd7c')}
 ${each(20,i=>path(`M${-710+i*146} 540Q${i*33} 438 510 469L${-570+i*138} 540`,i%2?light:amber))}
 ${each(4,i=>path(`M0 ${394+24*i}Q344 ${374+18*i} 626 526`,'none','stroke="#f7e9bc" stroke-width="6"'))}
 ${each(15,i=>at(14+i*16,481+(i%4)*18,1.5-i*.04,ear('#c49c3e'),i*3-36))}
 <g transform="translate(1500 0) scale(-1 1)">${each(9,i=>at(i*17,484+i%3*25,1.55-i*.08,ear('#ca9f3c'),i*4-24))}</g>
 </svg>`
}
