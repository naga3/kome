// Parts are anchored to the head, shoulders and each hand in a 240 × 240 drawing.
const ink='#38281e', white='#fffdf1', red='#e74b36', gold='#ffbf37', green='#5e9a46', pink='#ffa18b'
const palette=['#dc4229','#247a83','#3764a4','#e99026','#518a40','#dc617a','#825294','#1f4c64','#c64e27','#49a491']
const p=(d,f='none',a='')=>`<path d="${d}" fill="${f}" ${a}/>`
const e=(x,y,w,h,f,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${f}" ${a}/>`
const group=(tr,s,a='')=>`<g transform="${tr}" ${a}>${s}</g>`
const move=(x,y,s,angle=0,scale=1)=>group(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`,s)
const flat=s=>`<g stroke="none">${s}</g>`
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const mirror=s=>s+group('scale(-1 1)',s)
const star='M0 -12L4 -4L13 -3L6 3L8 12L0 8L-8 12L-6 3L-13 -3L-4 -4Z'
function flower(col,n=5) {
  return repeat(n,i=>group('rotate('+i*360/n+')',e(0,-9,6,8,col)))+e(0,0,5,5,gold)
}
function wheat(){
  return p('M0 2 Q-22 -53 13 -66')+p('M-4 -15Q-33 -28 -27 -40Q-7 -32 -4 -15',green)+
  repeat(4,i=>move(-8+i*i,-32-8*i,mirror(move(5,0,e(0,0,4.6,8,gold),39)),i*14))+
  move(10,-66,e(0,0,5,9,gold),50)
}
function prop(i,c){
 const stem=p('M0 4V-40')
 return [
  ()=>wheat(),
  ()=>p('M-3 3L-4 -25C-32 -60 22 -74 13 -36L4 -25L3 3Z',white),
  ()=>move(0,-13,p('M-25 5Q-8 -34 5 -25Q21 -16 26 5Q29 20 0 20Q-31 20 -25 5Z',white)+p('M-9 18V1H9V18Z',ink)),
  ()=>stem+p('M0 -14Q-21 -17 -17 -29Q0 -26 0 -14',green)+move(0,-43,flower(pink),0,1.16),
  ()=>stem+p('M-32 -39Q0 -82 32 -39Z',red)+p('M-15 -39Q0 -77 15 -39',gold),
  ()=>stem+e(0,-37,22,23,white)+flat(move(0,-38,p(star,c))),
  ()=>stem+e(0,-55,11,11,pink)+e(0,-36,11,11,white)+e(0,-17,11,11,'#a6c55a'),
  ()=>move(0,-18,mirror(p('M0 -11Q-31 -44 -9 -39L0 -30Z',green))+p('M0 -18Q22 -22 18 -1Q16 13 0 18Q-30 -13 -13 -16Z',white)),
  ()=>p('M5 4V-58')+p('M5 -53L-32 -58V-27L5 -23Z',white)+e(-13,-41,8,8,c,'stroke="none"'),
  ()=>stem+move(0,-41,repeat(4,j=>group('rotate('+j*90+')',p('M0 0L-15 -20L6 -25Z',j%2?gold:c)))+e(0,0,5,5,white))
 ][i]()
}
function cap(i,c){
 return [
 ()=>mirror(p('M0 0Q-30 6 -29 -16Q-6 -21 0 0',green))+p('M0 0Q-6 -28 19 -25Q24 -6 0 0','#90be53'),
 ()=>p('M-36 2L-41 -26L-19 -14L0 -35L19 -14L41 -26L36 2Z',gold)+e(0,-14,5,6,c),
 ()=>mirror(p('M0 0 Q-50 26 -42 -10Q-38 -41 0 0',c))+e(0,0,10,10,gold),
 ()=>p('M-54 0Q0 -53 54 0Q0 17 -54 0','#ffd679')+mirror(p('M-28 -3L-9 -19'))+p('M0 -20V0'),
 ()=>move(-4,-6,flower(pink),-9,1.35)+move(14,3,flower(white),14,.78),
 ()=>p('M-40 8Q-36 -44 5 -27Q30 -25 33 8Z',c)+e(0,-29,6,5,gold)+p('M-32 3Q48 -14 48 5Q43 14 -32 10',white),
 ()=>p('M-45 7Q-30 -44 30 -21L43 7Z',c)+p('M-26 -30L0 -11L26 -30L16 -5L0 3L-17 -6Z',gold),
 ()=>group('rotate(64) scale(.67)',wheat())+group('rotate(-40) scale(.56)',wheat()),
 ()=>p('M-38 0Q-27 -37 0 -30Q36 -27 39 0Z',c)+e(-7,-31,9,9,white)+p('M-40 0Q0 -10 40 0V12Q0 5 -40 12Z',gold),
 ()=>p('M-22 8Q-40 -36 0 -26Q39 -31 23 8Z',c)+e(0,-29,6,5,gold)+p('M-25 2H25V10H-25Z',gold)
 ][i]()
}
function emblem(i,c) {
 return [
  ()=>p(star,c),()=>e(0,0,10,10,c),()=>p('M0 -13L12 0L0 13L-12 0Z',c),
  ()=>flower(c),()=>p('M0 12C-29 -5 -5 -19 0 -8C7 -19 29 -5 0 12',c),
  ()=>mirror(p('M0 -9L12 10L0 6Z',c)),()=>mirror(e(6,0,5,10,c)),
  ()=>p('M-13 5L-5 -8L0 -2L6 -11L14 5Z',c),()=>p('M0 -13Q18 9 0 12Q-18 9 0 -13',c),()=>flower(c,7)
 ][i]()
}
function face(g){
 const [kind,,,,,,,,,eyes,mouth,brow,cheek]=g
 const dark='#30221e'
 const eye=[
  e(0,0,4,8,dark),p('M-8 2Q0 -10 8 2'),e(0,0,6,8,dark),p('M-7 3Q0 -1 7 1'),
  e(0,0,5,5,dark),e(0,0,7,10,dark),p('M-7 -6L6 0L-7 5'),
  p('M-7 0Q0 -5 7 0'),e(0,0,5,8,dark)+p('M-3 -4L-8 -8'),e(0,0,7,7,dark)
 ][eyes]+([2,5,8,9].includes(eyes)?flat(e(-2,-3,2.7,2.7,'white')):'')
 const mouths=[
  p('M-8 1Q0 11 8 1'),p('M-10 0Q0 23 10 0Z',pink),mirror(p('M0 0Q-3 10 -11 4')),
  e(0,5,4,5,red),p('M-9 0Q0 6 9 0Q3 21 -5 13Z',pink),p('M-6 5Q0 1 6 5'),
  p('M-6 2H6'),p('M-8 1Q-4 10 8 0'),p('M-11 2Q-6 9 0 4Q6 9 11 2'),
  p('M-10 0Q0 -4 10 0Q0 18 -10 0Z',white)
 ]
 const spacing=[28,31,32,29,31,36,30,31,31,28][kind]
 const cheeks=flat(e(-44,10,8+cheek%4,4+Math.floor(cheek/4)*2,pink))+
   (cheek%2?p('M-47 11l2 -4m4 4l2 -4','none','stroke="#ed755a" stroke-width="2"'):'')
 const nose=[1,2,3,4,6].includes(kind)?e(0,0,4,2.4,ink):''
 return (kind===6?mirror(move(-30,1,e(0,0,20,17,'#c18a62','stroke="none"'),-22)):'')+
  ([2,4,6].includes(kind)?flat(e(0,6,21,15,white)):'')+
  mirror(cheeks+move(-spacing,-3,eye)+move(-spacing,-21,p('M-5 1Q0 '+(-brow%3*2)+' 5 0'),brow*6-26))+
  move(0,4,nose+(kind===8?p('M-11 2Q0 -9 11 2Q0 '+(9+mouth*1.5)+' -11 2',gold):mouths[mouth]),0,.95)
}
function head(g,c,base,shine){
 const [kind,shape,,,symbol]=g
 const ear=[
  '',p('M-59 -15Q-80 -88 -25 -46',base)+flat(p('M-54 -30L-55 -50L-36 -40',pink)),
  e(-48,-39,23,23,base)+flat(e(-48,-39,13,13,'#f6cb8a')),
  move(-32,-45,e(0,0,15,39,base)+flat(e(0,0,7,29,pink)),-19),
  p('M-61 -12L-65 -67L-17 -41Z',base)+flat(p('M-57 -30L-58 -54L-31 -36Z',white)),
  e(-39,-41,24,23,base)+flat(e(-39,-44,12,12,'#bbeb7d')),
  e(-48,-39,19,19,ink)+flat(e(-48,-39,10,10,pink)),
  move(-58,-32,p('M-6 2Q-23 -8 -8 -19Q7 -8 -6 2','#81dcf4'),-20),
  p('M-58 0Q-84 -7 -66 18L-51 24',base),
  ''
 ][kind]
 const w=[64,67,64,65,63,70,67,62,68,73][kind], round=shape*2.6
 const path=kind===7?'M0 -69 C-12 -32 -63 -28 -63 12 Q-63 55 0 55 Q63 55 63 12 C63 -28 12 -32 0 -69Z':
  kind===9?'M-72 16Q-26 -74 0 -59Q25 -71 72 16Q79 57 0 55Q-79 57 -72 16Z':
  `M0 -55 C${w-round} -55 ${w+round/2} -17 ${w} 13 C${w-3} 48 34 55 0 55C-34 55 -${w-3} 48 -${w} 13C-${w+round/2} -17 -${w-round} -55 0 -55Z`
 const mask=kind===1?flat(p('M-59 -18Q-48 -49 -6 -52Q-24 -15 -59 -18','#f1a044')+p('M8 -52Q39 -52 54 -32Q20 -24 8 -52',ink)):
  kind===4?flat(mirror(p('M-62 6Q-37 2 0 26V51Q-57 48 -62 6',white))):
  kind===9?p('M-24 51V34Q0 27 24 34V51',ink):''
 return mirror(ear)+p(path,base)+flat(p('M-58 25Q0 63 58 25Q45 53 0 53Q-43 53 -58 25',shine,'opacity=".22"'))+mask+
  move(0,6,face(g))+
  move(0,-48,cap(g[3],c),g[3]%2?5:-5)+
  move(0,-33,emblem(symbol,g[3]===2?white:gold),0,.47)
}
function jacket(g,c){
 const style=g[5], pattern=g[6], alt=palette[(g[2]+4)%10]
 const coat=style===5?white:c, trim=style===5?c:white
 const hem=style%2?48:41
 const motifs=mirror(repeat(3,k=>move(-28+k*8,18+(k%2)*9,emblem(pattern,trim),0,.32)))
 const collars=[
   mirror(p('M-29 0L0 24V33L-38 5Z',trim)),
   mirror(p('M-30 1L-35 21L0 12L0 1Z',trim)),
   p('M-36 5Q0 37 36 5L26 1H-26Z',gold),
   mirror(p('M-27 0L-23 35H-15L-19 0Z',trim)),
   p('M-30 0L0 29L30 0Z',alt),p('M-38 6H38V18H-38Z',gold),
   p('M-24 0V29H24V0Z',trim),mirror(p('M-30 0Q-16 31 0 8V0Z',trim)),
   p('M-26 0L16 34L26 29L-14 0Z',trim),p('M-33 0Q0 52 33 0Z',trim)
 ]
 return p(`M-31 -9L-${hem} 33Q0 48 ${hem} 33L31 -9Z`,coat)+collars[style]+flat(motifs)+
   p('M-43 30Q0 40 43 30L44 39Q0 50 -44 39Z',style%2?alt:ink)+e(0,29,10,10,gold)+move(0,29,emblem(g[4],c),0,.47)
}
export function mascot(m){
 const {g,special}=m
 const [kind,shape,color,,,,,item,pose,,,,,feet,angle]=g
 const c=palette[color], base=special==='黄金の粒'?gold:[white,'#fff5db','#e3a469',white,'#ffa52f','#93d66c','#e5b47c','#96e1f4','#ffde58',white][kind]
 const y=108+(shape%4)*2
 const leg=mirror(move(-21-feet%4*2,206-Math.floor(feet/4)*3,e(0,0,17,12,feet%2?c:base),feet*5-21))
 const arm=(dir,deg)=>{
   const x=dir*(38+Math.cos(deg)*29), h=170+Math.sin(deg)*29
   return move(dir*36,170,group('scale('+dir+' 1)',move(0,0,p('M-6 -12L23 -15L22 14L-6 10Z',c),deg*57.296)))+
    (dir<0?move(x,h,prop(item,c),-16+pose,item===4 ? .83 : 1):'')+move(x,h,e(0,0,12,11,base))
 }
 const aura= special==='お米の神様'?e(0,108,98,98,'#ffe484'):special==='宇宙米'?e(0,108,106,30,'#c5b7ff'):special==='炊きたて'?mirror(p('M-68 49C-90 31 -59 28 -74 10')):''
 const body=aura+leg+move(0,160,jacket(g,c))+arm(1,[.4,-.4,-1,1,-.7,.1,1.5,0,-1.45,.85][pose])+
  move(0,y,group('scale('+(1+(shape-4.5)*.02)+' 1)',head(g,c,base,'#bf722c')),(angle-4.5)*1.6)+arm(-1,(pose%5)*.25-.5)
 const svg=move(120,0,body)
 return `<g stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">${special==='双子'?move(-5,47,svg,-4,.59)+move(106,38,svg,4,.59):svg}</g>`
}
export const portrait=(m)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="${m.nickname}">${mascot(m)}</svg>`
