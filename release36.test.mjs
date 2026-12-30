import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {careerPage,photoNames} from './bundle.mjs'
import {eventArt} from './panorama.mjs'
import {stories} from './stories.mjs'
import {styles30} from './character.mjs'
import {threads,contextArt} from './episodes.mjs'
import {optionsFor,privateArt36} from './life.mjs'
import {shopPanel} from './shop.mjs'
import {rookie,sign} from './career.mjs'
const player=()=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 return c
}
const files=photoNames(),source=readdirSync(new URL('.',import.meta.url)).filter(f=>f.endsWith('.mjs')&&!f.endsWith('.test.mjs')).map(f=>readFileSync(new URL(f,import.meta.url),'utf8')).join('\n')
test('every photo is used and every name in the code has a photo',()=>{
 for(const n of files)assert.ok(/^((z|temat|dzien|obietnica)-|k-(rzecz|but|napoj|sztab))\d+$/.test(n)||source.includes("'"+n+"'"),n+' is never shown')
 for(const [,n] of source.matchAll(/(?:panorama|art36)\('([\w-]+)'\)?/g))if(!n.endsWith('-')&&!n.startsWith('n-'))assert.ok(files.includes(n)||/^k-(rzecz|but|napoj|sztab)$/.test(n)&&files.includes(n+'0'),n)
 const page=careerPage('null')
 for(const n of files)assert.ok(page.includes('.a-'+n+'{'),n)
 // Names in the list of low subjects must exist too.
 for(const [,n] of /const low=\[(.*?)\]/.exec(readFileSync(new URL('bundle.mjs',import.meta.url),'utf8'))[1].matchAll(/'([^']+)'/g))assert.ok(files.includes(n),n)
})
test('two different questions never share a photo',()=>{
 const seen=new Map(),saga=id=>Math.floor((id-3000)/10)
 for(const [id,text] of stories){
  const pic=eventArt(id)
  if(typeof pic==='string')assert.ok(files.includes(pic),id+' '+pic)
  // Parts of one story and variants of one question belong together.
  const story=id>=6000?'v'+Math.floor((id-6000)/10):id>=5000?'k'+Math.floor((id-5000)/10):id>=4100?'p'+Math.floor((id-4100)/2):id>=4000?'p'+(id-4000):id>=3000?'s'+saga(id):id>=2000?'t'+Math.floor((id-2000)/3):text
  assert.ok(!seen.has(pic)||seen.get(pic)===story,pic+': '+seen.get(pic)+' and '+story)
  seen.set(pic,story)
 }
 assert.ok(seen.size>=150,String(seen.size))
 assert.equal(new Set(threads.map(t=>t[1])).size,threads.length)
 assert.equal(new Set(styles30.map(s=>s.art)).size,8)
 assert.ok(!Object.values(contextArt).some(([,pic])=>pic==null))
})
test('each way to spend time together has its own photo',()=>{
 assert.equal(new Set(Object.values(privateArt36)).size,Object.keys(privateArt36).length)
 const lives=[{},{since:1,celebrate22:true},{since:1,engaged:true},{since:1},{since:1,home:true}]
 for(const life of lives)for(const points of [30,70,90])for(let played=0;played<4;played++)
  for(const [name,,,,,kind] of optionsFor({life,ties:[0,0,0,points],age:24,season:6,played,salary:10}))
   assert.ok(kind==='meet'||files.includes(privateArt36[name]),name)
})
test('the shop shows photos only, for all three sponsors of a place as well',()=>{
 const seen=new Map()
 for(const tier of [0,1,2]){
  const c=player()
  c.season=20;c.cash=1e7;c.highStar=tier*3;c.shop={wear:0,pairs:{1:{left:1}},life:{estate:1,arrears35:1},staff:{},deals:{},arrears35:5}
  const html=shopPanel(c)
  assert.ok(!html.includes('<svg')&&!html.includes('undefined'))
  for(const [,pic,full] of html.matchAll(/<div class="friendly (?:offerPic )?([^>]+)"><strong>([^<]+)/g)){
   // Better versions of the same thing share its photo.
   const name=full.replace(/ I{2,3}$| • (Pro|Ekspert)$/,'').replace(/^Sesja • .*/,'Sesja')
   assert.ok(!seen.has(pic)||seen.get(pic)===name||pic.endsWith('a-k-sztab7')&&name.startsWith('Szewc'),pic+': '+seen.get(pic)+' and '+name)
   seen.set(pic,name)
  }
 }
 assert.ok([...seen.values()].filter(n=>n.includes(' • ')).length>=12)
})
