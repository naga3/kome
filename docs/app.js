import { variety, validId, newId, species } from './data.js?v=3'
import { bag, landscape, logo, ear } from './art.js'
import { portrait } from './mascot.js'

const $=id=>document.getElementById(id)
const icons={
 book:'M12 6Q6 2 2 5V20Q6 17 12 21Q17 17 22 20V5Q17 2 12 6V21',
 help:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 13 12 14m0 3v.2',
 sprout:'M12 22V12Q12 2 22 3Q22 12 12 12Q10 5 2 6Q2 15 12 15M6 22Q12 18 18 22',
 pin:'M20 10Q20 15 12 22Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 rice:'M2 11H22Q21 20 12 20Q3 20 2 11M4 11Q2 7 7 6Q9 2 13 5Q16 4 18 7Q21 7 20 11M8 21H16M9 8v.3m5-.5v.3',
 download:'M12 3V16M7 11L12 16L17 11M3 16V21H21V16',
 link:'M9 15L15 9M11 6L14 3a5 5 0 0 1 7 7l-4 4a5 5 0 0 1-6 0M13 18L10 21a5 5 0 0 1-7-7l4-4a5 5 0 0 1 6 0',
 heart:'M12 21Q2 14 2 9C2 3 9 1 12 7C15 1 22 3 22 9Q22 14 12 21Z',
 shuffle:'M3 6H7C11 6 13 18 17 18H21M18 15L21 18L18 21M3 18H6Q8 18 10 15M14 9Q16 6 18 6H21M18 3L21 6L18 9',
 close:'M5 5L19 19M19 5L5 19'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" class="icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
$('mark').innerHTML=logo()
$('land').innerHTML=landscape()
$('ears').innerHTML=`<svg viewBox="-45 -136 173 208"><g transform="rotate(-16)">${ear()}</g><g transform="translate(26 9) rotate(13)">${ear()}</g></svg>`
const sample='070058704940137'
const pretty=id=>id.match(id.length===16?/.{4}/g:/.{5}/g).join('-')
const load=key=>{try{return JSON.parse(localStorage.getItem('kome-'+key)).filter(validId)}catch{return []}}
const save=(key,data)=>{try{localStorage.setItem('kome-'+key,JSON.stringify(data));return true}catch{return false}}
let favorites=load('favorites'), recent=load('recent'), current, timer
function toast(s){
 $('toast').textContent=s
 $('toast').classList.add('show')
 clearTimeout(timer)
 timer=setTimeout(()=>$('toast').classList.remove('show'),2500)
}
function dialog(title,html){
 $('title').textContent=title
 $('contents').innerHTML=html
 $('dialog').showModal()
 $('dialog').scrollTop=0
}
$('dialog').onclick=e=>{
 if(e.target!==$('dialog'))return
 const {left,top,right,bottom}=e.target.getBoundingClientRect()
 if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)e.target.close()
}
function heart(){
 const liked=favorites.includes(current.id)
 $('favorite').setAttribute('aria-pressed',liked)
 $('favorite').setAttribute('aria-label',liked?'お気に入りから外す':'図鑑にお気に入り登録')
}
function score(n,i){
 const key=['甘み','粘り','硬さ','香り','つや'][i]
 const bars=Array.from({length:5},(_,j)=>`<ellipse rx="4.7" ry="7.9" fill="${j<n?'#cf9324':'#e8dfc7'}" transform="translate(${8+17*j} 9) rotate(33)"/>`).join('')
 return `<div>${key}<svg role="img" aria-label="5段階で${n}" viewBox="0 0 84 18">${bars}</svg></div>`
}
function render(){
 const id=location.hash.slice(1)
 current=variety(validId(id)?id:sample)
 const m=current
 $('bag').innerHTML=bag(m)
 $('mascot').innerHTML=portrait(m)
 $('bubble').textContent=m.nickname+'です！'
 $('number').textContent='品種登録番号  '+pretty(m.id)
 $('name').textContent=m.name
 $('kana').textContent=m.name===m.kana?'':m.kana
 $('town').innerHTML=icon('pin')+m.town+'産'
 $('description').textContent=m.description
 $('taste').innerHTML=m.flavor.map(score).join('')
 $('food').innerHTML=icon('rice')+'おすすめの食べ方<span>'+m.food+'</span>'
 document.title=m.name+'｜全国お米品種開発研究所'
 recent=[m.id,...recent.filter(x=>x!==m.id)].slice(0,50)
 save('recent',recent)
 heart()
}
function select(id){
 $('dialog').close()
 if(location.hash!=='#'+id)history.pushState(null,'','#'+id)
 render()
 if(scrollY>40)window.scrollTo(0,0)
}
window.onpopstate=()=>{$('dialog').close();render()}
$('favorite').onclick=()=>{
 const adding=!favorites.includes(current.id)
 favorites=adding?[current.id,...favorites]:favorites.filter(x=>x!==current.id)
 const saved=save('favorites',favorites)
 heart()
 toast((adding?'お気に入りに登録しました':'お気に入りから外しました')+(saved?'':'（この画面のみ）'))
}
$('generate').onclick=()=>{
 const last=recent.slice(0,10).map(variety)
 // 同じ銘柄の語やキャラの語尾が続いたときは引き直す。番号からの復元には影響しない。
 for(let i=0;i<12;i++){
   const id=newId(), {kana,nicknameEnding}=variety(id)
   if(i===11 || last.every(m=>m.kana.slice(0,2)!==kana.slice(0,2) && m.kana.slice(2)!==kana.slice(2) && m.nicknameEnding!==nicknameEnding)){
     select(id)
     break
   }
 }
}
$('profile').onclick=()=>{
 const m=current
 const reading=m.nicknameKana && m.nicknameKana!==m.nickname ? '<small>'+m.nicknameKana+'</small>' : ''
 dialog('公式キャラクター',`<div class="bio">${portrait(m)}<h3>${m.nickname}</h3>${reading}<p>${m.special?'【'+m.special+'】 ':''}${m.species} ／ ${m.nature}<br>${m.story}<br>好きな食べ物は${m.food}。</p><button class="line" id="png">キャラ画像を保存</button></div>`)
 $('png').onclick=()=>download(portrait(m),m.nickname,1200,1200)
}
$('about').onclick=()=>dialog('研究所について',`<p>全国お米品種開発研究所は、架空のお米とご当地キャラを生み出す遊び場です。</p><p>「新品種を開発する」を押すと、ひらがな2文字と3文字を組み合わせたお米が誕生します。キャラに触れると自己紹介が読めます。</p><p>銘柄の読みは110,395通り。キャラ名の語尾は「ぽん」「こめ太郎」「雪うさ」など、読みの異なる1,000種類です。キャラは15項目がそれぞれ10通りあり、組み合わせは計算上1,000兆通りです。角度や表情のわずかな違いも含みます。</p><p>品種図鑑にはこの端末で見た直近50品種と、お気に入りが残ります。リンクや品種登録番号を使えば別の端末でも再現できます。</p><p>品種、産地、食味、登録番号はすべて架空です。実在の名称と一致する場合があります。</p>`)
function card(id,showBrand){
 const m=variety(id)
 return `<button class="entry" data-id="${id}">${portrait(m)}<span>${showBrand?m.name:m.nickname}</span></button>`
}
function choose(e){
 const btn=e.target.closest('[data-id]')
 if(btn)select(btn.dataset.id)
}
$('contents').onclick=choose
$('roster').onclick=choose
function collection(){
 dialog('品種図鑑',`<label for="code">品種登録番号から探す</label><form id="lookup"><input id="code" type="text" inputmode="numeric" placeholder="16桁（旧版は15桁）" required><button class="line">開く</button></form>
 <h3>お気に入り</h3>${favorites.length?'<div class="saved">'+favorites.map(id=>card(id,true)).join('')+'</div>':'<p>ハートを押すと、ここに登録されます。</p>'}
 <h3>最近見た品種</h3><div class="saved">${recent.map(id=>card(id,true)).join('')}</div>`)
 $('code').oninput=()=>$('code').setCustomValidity('')
 $('lookup').onsubmit=e=>{
   e.preventDefault()
   const id=$('code').value.normalize('NFKC').replace(/[-\s]/g,'')
   if(validId(id))select(id)
   else{$('code').setCustomValidity('末尾が2か3の16桁、または旧版の15桁を入力してください');$('code').reportValidity()}
 }
}
$('collection').onclick=collection
$('number').onclick=()=>{collection();$('code').focus()}
function roster(){
 // 登録番号の先頭は種族。各系統から1体ずつ生成する。
 const used=new Set()
 const ids=species.map((_,kind)=>{
   let id,ending
   do {
     id=kind+newId().slice(1)
     ending=variety(id).nicknameEnding
   } while(used.has(ending))
   used.add(ending)
   return id
 })
 for(let i=ids.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   const tmp=ids[i]
   ids[i]=ids[j]
   ids[j]=tmp
 }
 $('roster').innerHTML=ids.map(id=>card(id,false)).join('')
}
$('shuffle').onclick=roster
$('share').onclick=async()=>{
 const url=location.href.split('#')[0]+'#'+current.id
 try{await navigator.clipboard.writeText(url);toast('リンクをコピーしました')}
 catch{dialog('リンクをコピー','<input id="url" readonly>');$('url').value=url;$('url').select()}
}
async function download(svg,name,w,h){
 const src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
 try{
   const img=new Image()
   img.src=src
   await img.decode()
   const canvas=document.createElement('canvas')
   canvas.width=w;canvas.height=h
   canvas.getContext('2d').drawImage(img,0,0,w,h)
   const png=await new Promise(resolve=>canvas.toBlob(resolve))
   const a=document.createElement('a')
   a.download=name+'.png';a.href=URL.createObjectURL(png)
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }catch{alert('画像を作れませんでした。もう一度お試しください。')}
 finally{URL.revokeObjectURL(src)}
}
$('download').onclick=()=>download(bag(current),current.name,1200,1578)
render()
roster()
