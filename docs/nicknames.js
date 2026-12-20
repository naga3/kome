// 語の表記を変えても、数えるのは読みで一度だけ。
function parts(text){
  return text.trim().split(/\s+/).map(word=>{
    const [kana,label=kana]=word.split('/')
    return {kana,label}
  })
}

const short=parts(`
  まる/丸 っぺ たん ちゃん すけ どん りん ぽん きち/吉 くん
  ぴょん まろ ぴー っち りー ちゃま ぽっぽ ころ ぷく もん
  たろう/太郎 じろう/次郎 さぶろう/三郎 べえ ぞう/蔵 た/太 のすけ/之助 きゅん ぼう/坊 わか/若
  ひめ/姫 こ/子 みん ぴこ ぴん っぷ ちゃ りこ りーぬ みー
  にゃん わん ぴよ ちゅん こん くま うさ たぬ けろ ちゅう
  もち まめ つぶ こめ むすび だんご せんべい おこげ しらたま あられ
  まん まるこ/丸子 みつ まさ むね ひこ/彦 すず むぎ のじ/の字 のしん/之進
  ぽよ ぷりん ぽこ ぷー ぺこ ぽんた/ぽん太 ちょこ ぴっぴ ちょん たろ
  こまち っこ ぼん りゅう/龍 てん たま っちょ りあん さま みこ
  じい ばあ せんせい/先生 はかせ/博士 おう/王 との/殿 かみ/神 ふく/福 たいちょう/隊長 きんぐ/キング
`)

// 同じ行の中だけで組み合わせる。前後の区切りはギャラリーでの重複回避にも使う。
const groups=[
  // お米と和菓子
  ['もち まめ つぶ こめ いね きび あわ くり そば ゆず',
   'まる/丸 きち/吉 た/太 すけ/助 べえ/兵衛 ひめ/姫 たろう/太郎 ぞう/蔵 のすけ/之助 まろ'],
  // 丸いもの、ふっくらしたもの
  ['ぽん ぷく ぽこ にこ ころ まる ふく ぺこ ぽわ ぽて',
   'りん たん すけ じい みん きち/吉 ぺい/平 ぼう/坊 ちょ どん'],
  // 田んぼの生き物
  ['ぴよ うさ しば ねこ ことり/小鳥 たぬ けろ いぬ とら かも',
   'た/太 っち まる/丸 ぽん ぴー きち/吉 たろう/太郎 りん すけ まろ'],
  // 昔話の登場人物
  ['ふく/福 きん/金 ぎん/銀 まめ/豆 こめ/米 もち/餅 とら/虎 つる/鶴 うめ/梅 たけ/竹',
   'のじょう/之丞 しろう/四郎 さぶろう/三郎 きちろう/吉郎 ひこ/彦 じろう/次郎 ごろう/五郎 ざえもん/左衛門 のしん/之進 えもん/衛門'],
  // 花や季節を使った名前
  ['ゆい もも さく ゆめ ふう ひな うた すず こと あや',
   'こ/子 か/香 み/美 の/乃 り ね/音 は/葉 ひめ/姫 よ/代 りん'],
  // 里の小さな精霊
  ['はる/春 ほし/星 つき/月 はな/花 そら/空 さと/里 もり/森 みず/水 ゆき/雪 かぜ/風',
   'まる/丸 っこ うさ みこ/巫女 ひめ/姫 すず/鈴 ぼう/坊 たま こまち/小町 わか/若'],
  // 食感や動き
  ['もち ぷち ふわ つや ぴか にじ もこ ほわ さら きら',
   'りん ぽん たん ぴー みん るん っち ぴこ りー っぺ'],
  // 田んぼの縁起もの
  ['ほ/穂 いね/稲 こめ/米 もち/餅 まめ/豆 さと/里 た/田 つぶ/粒 むぎ/麦 わら/藁',
   'のこ/の子 のすず/の鈴 のまい/の舞 のまる/の丸 のじ/の字 のはな/の花 のふく/の福 のかみ/の神 のたね/の種 のほし/の星'],
  // 小さなマスコット
  ['ちび ぷち こゆき/小雪 こつぶ/小粒 ぽち とこ ころ こがね/黄金 ぽこ まろ',
   'たま もち まる ひよ すず ぷく ぴよ うさ ねこ くま']
]
const compound=groups.flatMap(([left,right])=>{
  const ends=parts(right)
  return parts(left).flatMap(a=>ends.map(b=>({
    kana:a.kana+b.kana,
    label:a.label+b.label,
    ending:b.kana
  })))
})

export const suffixes=[...short,...compound]

// 短い愛称もよく出るようにする。前半は品種の読みから取り、表示は6文字まで。
export function nicknameFor(a,b,pick){
  const stems=[a,b.replace(/^の/,'')]
  const pool=pick([short,short,compound,compound,compound])
  for(;;){
    const suffix=pick(pool)
    const stem=pick(stems)
    if(stem.length+suffix.label.length>6 || stem.length+suffix.kana.length>8)continue
    if(stem.at(-1)===suffix.kana[0] || suffix.kana.includes(stem) || stem.endsWith(suffix.kana))continue
    if(stem.endsWith('ん') && suffix.kana.startsWith('っ'))continue
    return {
      nickname:stem+suffix.label,
      nicknameKana:stem+suffix.kana,
      nicknameEnding:suffix.ending??suffix.kana
    }
  }
}
