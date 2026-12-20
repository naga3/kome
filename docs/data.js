import { nicknameFor } from './nicknames.js'
import { heads, tails, links } from './words.js'

// 15桁の各桁が独立した形質。番号の先頭のゼロも保存する。
export const traits = ['種族','輪郭','差し色','かぶり物','紋','衣装','柄','持ち物','構え','目','口','眉','頬','足','首の角度']
export function newId() {
  const bytes = new Uint8Array(20)
  let id = ''
  while (id.length < traits.length) {
    crypto.getRandomValues(bytes)
    for (const n of bytes) if (n < 250) id += n % 10
  }
  return id.slice(0, traits.length)+'3'
}
export const validId = s => typeof s === "string" && /^\d{15}[23]?$/.test(s)
export function random(id) {
  let n = 7
  for (const digit of id) n = Math.imul(n ^ digit.charCodeAt(0), 16777619)
  return () => {
    n |= 0
    n = n + 0x6D2B79F5 | 0
    let t = Math.imul(n ^ n >>> 15, 1 | n)
    t ^= t + Math.imul(t ^ t >>> 7, 61 | t)
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}
const words = (s,n) => s.split(/\s+/).map(w=>{
  const kana=w.slice(0,n), kanji=w.slice(n)
  if(!/^[ぁ-ん]+$/.test(kana)||!kanji)throw new Error(w)
  return [kana,kanji]
})
// 語の属する風景が袋の色、産地、食味の傾向を決める。
const regions = [
  ['雪解け水が流れ込む','雪代の里 雪見平 白峰盆地 霜野の里','ゆき雪 きた北 しも霜 ふゆ冬 しろ白 ぎん銀 こし越 えち越 むつ陸奥 つる鶴 つや艶 きぬ絹 くま熊 はく白 すず鈴 ふじ富士 さえ冴 えぞ蝦夷 はま浜 しな信 きよ清 ひだ飛騨'],
  ['茜色の夕日が照らす','黄金原 夕穂平 稲守の里 穂波川流域','あき秋 みの美濃 さと里 かが加賀 きん金 いね稲 ほの穂乃 まい舞 あわ阿波 いせ伊勢 とよ豊 なる鳴 はた畑 おく奥 こめ米 たね種 ふく福 さち幸 あか紅 べに紅 たん丹 いよ伊予 せん千 つぶ粒 なご名護 まき牧 こま駒'],
  ['朝霧がゆっくりと晴れる','霞ヶ丘 朝月の里 水鏡平 月見の棚田','つき月 ほし星 あさ朝 きり霧 そら空 くも雲 つゆ露 あお青 にじ虹 あま天 よい宵 ゆう夕 てん天 はれ晴 ひの日乃 てる照 くに国 りく陸 あけ明 かい甲斐 ひい緋衣 さや清 なが長 ふう風'],
  ['清流のせせらぎが聞こえる','水穂郷 清瀬の里 川音平 碧川流域','みず水 うみ海 かわ川 なみ波 しお潮 なぎ凪 せと瀬戸 とき朱鷺 みお澪 いず伊豆 なつ夏 しま島 あめ雨 さわ沢 いけ池 あゆ鮎 りん凛 すみ澄 みや宮 みな水 うら浦 かも鴨 はし橋 たき滝 いと糸 おと音'],
  ['山あいに段々の田が広がる','深緑郷 翠ノ原 風渡の棚田 森ノ沢','もり森 やま山 かぜ風 たに谷 みち道 わか若 あず安曇 ささ笹 たけ竹 まつ松 はぎ萩 くさ草 きそ木曽 とさ土佐 みね峰 すぎ杉 さき咲 ゆず柚子 なえ苗 きの紀乃 しか鹿 かや茅 たか鷹 いわ岩 しば芝 わし鷲'],
  ['春に一面のれんげが咲く','花野盆地 桃ノ木平 紅花の里 夢咲の里','ゆめ夢 はな花 はる春 うめ梅 あい愛 もも桃 うた歌 ひめ姫 こい恋 たま玉 えみ笑 まり毬 こと琴 まゆ繭 きく菊 あす明日 きち吉 みつ蜜 らん蘭 まる丸 にし錦 はつ初 みき美紀 ひな雛 まな愛 つむ紡 りこ莉子']
].map(([land,towns,w])=>({land,towns:towns.split(' '),prefixes:words(w,2)}))
const endings = [
 'ひかり光 あかり灯 しずく雫 かがみ鏡 きらり煌 かすみ霞 しらべ調 ほたる蛍 つばさ翼 あさひ朝日 ひばり雲雀 めぐみ恵 ほのか穂香 のぞみ望 みのり実 ゆたか豊 かおり香 いぶき息吹 あゆみ歩 ひなた日向 ましろ真白 はくじ白磁 しぐれ時雨 しらべ調 ふぶき吹雪 てまり手毬 おぼろ朧 みゆき深雪 つらら氷柱 しらね白根 しらほ白穂',
 'ほまれ誉 こがね黄金 たから宝 ゆたか豊 みのり稔 だより便り びより日和 つづみ鼓 のまいの舞 ごころ心 ごよみ暦 まつり祭 むすび結 そだち育 つぶら粒 ゆかり縁 きらら雲母 つばめ燕 わらべ童 みやび雅 ほなみ穂波 ちから力 おうじ王子 こがね黄金 ひびき響 みらい未来 まひる真昼 まさり勝 さかり盛 みのる実 たわわ豊 めじろ目白',
 'しらべ調 ほたる蛍 きらり煌 ひかり光 あかり灯 かぐら神楽 あおい葵 めぐり巡 すばる昴 かなた彼方 のほしの星 のつきの月 のゆめの夢 のまいの舞 いろは彩 かがや輝 はやて疾風 のどか和 つむぎ紬 ともし灯 あかね茜 ゆうひ夕日 ながれ流 つばめ燕 のそらの空 のにじの虹 みかげ御影 きぼう希望 ひので日出 ちとせ千歳 かざり飾',
 'しずく雫 さやか清 しぶき飛沫 みなも水面 かがみ鏡 なぎさ渚 ほたる蛍 かおり香 こよみ暦 あかり灯 のさとの里 のうたの歌 のかぜの風 あらし嵐 ほのか穂香 ひより日和 いずみ泉 こだま木霊 すずめ雀 あやめ菖蒲 せせら瀬々良 しおん紫苑 さざれ細 こなみ小波 のなみの波 のみずの水 なみき並木 しらせ報 さつき皐月 こはく琥珀',
 'いぶき息吹 はやて疾風 みどり緑 こだま木霊 こまち小町 ゆたか豊 さやか清 かおり香 こずえ梢 もみじ紅葉 むすめ娘 つばき椿 のもりの森 のさちの幸 わかば若葉 なごみ和 あさひ朝日 みやこ都 のつゆの露 おとめ乙女 のやまの山 やまと大和 はるか遥 のくにの国 かえで楓 まどい円居 わたる航 くるみ胡桃 めぐる巡 のおかの丘 やよい弥生',
 'こまち小町 おとめ乙女 むすめ娘 ほのか穂香 ひらり飛 さくら桜 すみれ菫 ひめこ姫子 のはなの花 うらら麗 あやめ菖蒲 つむぎ紬 えがお笑顔 のいろの彩 まどか円 めばえ芽生 つぼみ蕾 かすみ霞 いろは彩 のひめの姫 あそび遊 つばき椿 ひまり陽葵 ほほみ微笑 かのん花音 ひより日和 うさぎ兎 ひめり姫里 かれん可憐 こはる小春 ひいろ緋色 つつじ躑躅'
].map(s=>words(s,3))
const avoid = new Set('こしひかり あきたこまち はえぬき ひとめぼれ ゆめぴりか ゆきほたか ゆきわかまる きぬひかり はなえちぜん ささにしき あきほなみ あきさかり ふくひびき はるみ きぬむすめ ななつぼし あきげしき ゆきひかり ゆめつくし ゆめみずほ ゆめひかり ほしゆたか ほしじるし あきろまん ゆきんこまい みずかがみ さとじまん ふくまる みのにしき はなひかり きたひかり あさひのゆめ あきひかり あきだわら にじのきらめき はれわたり はしりゆき ささみのり ひのひかり ゆめおばこ みえのゆめ あきのうた こしいぶき こしみのり ゆきのせい'.split(' '))
export const matches = (a,b)=>!avoid.has(a+b) && a[1]!==b[0] && !b.includes(a) && !(a[1]==='の'&&b.startsWith('の'))
// 旧番号の辞書と抽選順は固定し、末尾に版を付けた番号だけで追加語を使う。
const expanded = regions.map((reg,i)=>({
  prefixes:reg.prefixes.concat(words(heads[i],2)),
  endings:endings[i].concat(words(tails[i],3),words(links[i],2).map(([b,B])=>['の'+b,'の'+B]))
}))
const allEndings=expanded.flatMap(reg=>reg.endings)
function compatible([a,A],[b,B]){
  // 同じ字が続く「雪こゆき」「稲のいね」などを避ける。
  return matches(a,b) && ![...A].some(c=>B.includes(c)) && !/(.)\1\1/.test(a+b)
}
export function readings(){
  const names=new Set()
  for(const reg of expanded)for(const front of reg.prefixes){
    for(const back of allEndings)if(compatible(front,back))names.add(front[0]+back[0])
  }
  return names
}
function drawWords(theme,pick,r,legacy){
  if(legacy){
    const front=pick(regions[theme].prefixes)
    let back
    do { back=pick(r()<.43 ? endings[theme] : pick(endings)) } while (!matches(front[0],back[0]))
    return [front,back]
  }
  const reg=expanded[theme]
  // 定番の語と新しい語を混ぜ、産地と同じ風景の語を少し優先する。
  const front=pick(r()<.25?regions[theme].prefixes:reg.prefixes)
  let back
  do {
    const roll=r()
    back=pick(roll<.18?endings[theme]:roll<.45?reg.endings:allEndings)
  } while(!compatible(front,back))
  return [front,back]
}
const personalities = [
 ['のんびり屋','田んぼのあぜで、お昼寝するのが日課。'],
 ['お調子者','拍手をもらうと、もう一度田植えをする。'],
 ['しっかり者','毎朝、稲穂の数を端から数えている。'],
 ['照れ屋','褒められると稲穂の後ろに隠れてしまう。'],
 ['食いしん坊','炊飯器の音がすると、三つ先の村からでも飛んでくる。'],
 ['夢見がち','いつか大きなおむすびの中に住みたい。'],
 ['負けず嫌い','かかしとにらめっこを続けて、今年で三年目。'],
 ['世話好き','迷子のカエルを田んぼまで送ってくれる。'],
 ['いたずら好き','お弁当の梅干しを、こっそりふたつに増やす。'],
 ['好奇心旺盛','田んぼに映った雲を、毎日スケッチしている。']
]
export const species = 'お米の妖精 三毛猫 こぐま 雪うさぎ 子ぎつね かえる たぬき 水の精 ひよこ おむすび'.split(' ')
export const objects = '稲穂 しゃもじ 塩むすび お花 番傘 うちわ お団子 かぶ 小旗 風車'.split(' ')
const foods = ['鯛の漬け丼 鶏そぼろ丼 塩さば','炊き込みご飯 五目ちらし お茶漬け','いなり寿司 豆ごはん だし巻き卵','焼きおにぎり 塩むすび お弁当','卵かけご飯 牛すき煮 豚の角煮']
export function variety(id) {
  if(!validId(id)) throw new Error('登録番号を確認してください')
  const digits=id.slice(0,15)
  const g = [...digits].map(Number), r=random(id), pick=arr=>arr[Math.floor(r()*arr.length)]
  const theme=Math.floor(r()*regions.length), reg=regions[theme]
  const [[a,A],[b,B]]=drawWords(theme,pick,r,id.length===15)
  const kana=a+b, form=r()
  const name=form<.43?kana:form<.83?A+b:form<.93||'きらり かがや のどか ともし ひらり いろは つぶら さやか'.includes(b)?kana.replace(/./g,c=>String.fromCharCode(c.charCodeAt(0)+96)):A+B
  const town=pick(reg.towns)
  const flavor=Array.from({length:5},(_,i)=>Math.min(5,Math.max(1,Math.round(1+r()*4+(theme===i ? .65 : 0)))))
  const [sweet,sticky,firm,aroma,shine]=flavor
  const food=pick(foods[sticky-1].split(' '))
  const lead=pick([reg.land+town+'で育った',town+'の農家が'+(8+Math.floor(r()*12))+'年かけて育てた',town+'の小さな試験田で生まれた'])
  const grain=shine>=4?'つややかな':firm>=4?'粒立ちのよい':aroma>=4?'香り豊かな':'ふっくらとした'
  const feel=sticky>=4?'もっちりとした粘り':sticky<=2?'さらりとほどける口当たり':firm>3?'しっかりとした歯ごたえ':'やさしい口当たり'
  const taste=sweet>3?'噛むほどに広がる甘み':sweet===3?'ほのかな甘み':'すっきりした後味'
  const description=lead+grain+'お米です。'+feel+'と、'+taste+'が特長です。'
  const characterName=id.length===16 && id.endsWith('3')
    ? nicknameFor(a,b,pick)
    : {nickname:pick([a,b.replace(/^の/,'')])+pick(['まる','っぺ','たん','ちゃん','丸','すけ','どん','りん','ぽん','吉'])}
  const [nature,habit]=personalities[g[9]]
  const pastimes=[
    '自慢の稲穂で、田んぼの風を測っている。','しゃもじを振って、すずめの合唱を指揮する。','おむすびは、三角に握る派。','田植えの終わった夜に、花を一輪お供えする。','番傘に雨粒が落ちる音が好き。','うちわで酢飯を冷ますのが得意。','お団子は上から食べると決めている。','畑で初めて採れたかぶを大切にしている。','稲刈りの合図は、いつもの小旗で。','風車を頼りに明日の天気を占う。'
  ]
  const story=habit+pastimes[g[7]]
  const rare=Number(digits.slice(-5))
  const special=rare===0?'炊きたて':rare<10?'宇宙米':rare<110?'お米の神様':rare<610?'双子':rare<1610?'黄金の粒':''
  return {id,g,name,kana,town,theme,flavor,description,food,...characterName,nature,story,special,species:species[g[0]],item:objects[g[7]]}
}
