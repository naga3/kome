import {test} from 'node:test'
import assert from 'node:assert/strict'
import {variety,readings,traits,random,validId,newId} from './docs/data.js'
import {bag} from './docs/art.js'
import {portrait} from './docs/mascot.js'

test('全候補の読みがひらがな5文字で、除外品種を含まない',()=>{
 const names=readings()
 assert.equal(names.size,110395)
 for(const name of ['さくみのり','すわさやか','さとのみね','ゆきかざね','ゆらこゆき'])assert.ok(names.has(name),name)
 for(const name of names)assert.match(name,/^[ぁ-ん]{5}$/)
 for(const name of ['こしひかり','ささにしき','きぬひかり','こしいぶき'])assert.ok(!names.has(name))
})
test('先頭のゼロを含め番号で復元できる',()=>{
 const sample=variety('070058704940137')
 assert.equal(sample.name,'あきほまれ')
 assert.deepEqual(sample,variety(sample.id))
 for(const [id,name] of Object.entries({
   '550014229381174':'くさこずえ','111111111111132':'ゆきなぎさ',
   '111111111111202':'菊かすみ','111111111111182':'さわしぶき',
   '0700587049401372':'岩こだま'
 }))assert.equal(variety(id).name,name)
 for(const invalid of ['01234567890123','1'.repeat(16),'00123abc','<svg>'])assert.throws(()=>variety(invalid))
 for(let i=0;i<100;i++){
   const id=newId()
   assert.match(id,/^\d{15}2$/)
   assert.ok(validId(id))
   assert.deepEqual(variety(id).g,variety(id.slice(0,15)).g)
 }
})
test('各桁の変化がキャラの描画内容に反映される',()=>{
 const original='070058704940137'
 for(let k=0;k<traits.length;k++){
   const drawings=new Set()
   for(let v=0;v<10;v++){
     const m=variety(original.slice(0,k)+v+original.slice(k+1))
     assert.equal(m.g[k],v)
     drawings.add(portrait(m))
   }
   assert.equal(drawings.size,10,traits[k])
 }
})
test('固定乱数で1万品種の食味・名前と1000組の画像を検査',()=>{
 const r=random('rice-test'),names=readings(),samples=new Set()
 for(let i=0;i<10000;i++){
   const id=String(Math.floor(r()*1e15)).padStart(15,'0')+'2'
   const m=variety(id)
   assert.ok(names.has(m.kana))
   assert.ok(m.flavor.every(f=>Number.isInteger(f)&&f>0&&f<6))
   assert.ok(m.name.length<=5)
   if(i>=1000)continue
   const svg=portrait(m)
   assert.doesNotMatch(svg+bag(m),/undefined|NaN|Infinity|null/)
   samples.add(svg)
 }
 assert.equal(samples.size,1000)
})
