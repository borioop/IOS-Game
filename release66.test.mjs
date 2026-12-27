import {products,tongues} from './ios/products.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {rookie,sign} from './career.mjs'
import {todo51} from './todo51.mjs'
import {spend37} from './kin37.mjs'
import {room38,keys38} from './room38.mjs'
import {days58,day58,note58} from './day58.mjs'
import {packs63,shopPage63} from './shop63.mjs'
import {say44,set44} from './lang44.mjs'
const make=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);Object.assign(c,{event:false,age:20,cash:9000,energy:90,played:14,salary:900});return c}
const evening=c=>todo51(c).find(x=>x.id==='life')
test('one free evening: the family, a teammate or a course, never two of them',()=>{
 for(const [who,n] of [['family',0],['friend',0],['study',0],['room',2]]){
  const c=make();room38(c);assert.equal(evening(c).name,'Wieczór');assert.equal(evening(c).state,'open')
  assert.ok(spend37(c,who,n),who);assert.equal(evening(c).state,'done',who)
  for(const [other,k] of [['family',0],['friend',0],['study',0],['room',1]])assert.ok(!spend37(c,other,k),who+' then '+other)
 }
})
test('an evening with a teammate or with books counts for the task of the day, and the task says so',()=>{
 const t=days58.find(t=>t.id==='wieczor');assert.match(t.how,/kolegą z drużyny/);assert.doesNotMatch(t.goal,/bliskimi/)
 const c=make();let day=new Date(2027,0,4,12);for(let i=0;i<60&&day58(c,day).id!=='wieczor';i++)day=new Date(+day+864e5)
 assert.equal(day58(c,day).id,'wieczor');assert.ok(spend37(c,'room',0));assert.equal(note58(c,'evening',undefined,day).done,true)
})
test('the three ways stand behind one question in the club',()=>{
 const hub=readFileSync(new URL('hub.mjs',import.meta.url),'utf8')
 assert.match(hub,/ties33\(\)\+coachPanel40\(\)\+roomLink66\(\)\+trust64\(\)/);assert.match(hub,/eve66==='druzyna'\?roomPanel38\(\):eve66==='nauka'\?study:/)
 assert.equal(keys38.length,5)
})

test('v66: the packs in the shop hold 30, 120 and 360 match wages, in both languages',()=>{
 const c=make();c.salary=500
 assert.deepEqual(packs63.map(p=>p.wages),[30,120,360]);assert.deepEqual(packs63.map(p=>p.name),['30 pensji','120 pensji','360 pensji']);assert.deepEqual(packs63.map(p=>p.plan),['4,99 zł','14,99 zł','29,99 zł'])
 const html=shopPage63(c,{goods:[],pro:false,price:()=>''},{cashLabel:n=>n+' zł',art:()=>'',polish:true,escape:t=>t})
 for(const p of packs63)assert.ok(html.includes('<span>'+p.name),p.name)
 const packs=products.filter(p=>p.type==='CONSUMABLE');assert.deepEqual(packs.map(p=>p.words.pl[0]),['30 pensji','120 pensji','360 pensji']);assert.deepEqual(packs.map(p=>p.words.en[0]),['30 match wages','120 match wages','360 match wages'])
 for(const l of tongues)for(const [i,n] of [30,120,360].entries()){assert.ok(l==='id'?packs[i].words[l][0]==='Gaji '+n+' laga':packs[i].words[l][0].startsWith(n+' '),l);assert.ok(packs[i].words[l][0].length<=30&&packs[i].words[l][1].length<=45,l)}
 set44('en','PLN');try{for(const n of [30,120,360])assert.equal(say44(n+' pensji'),n+' match wages');assert.equal(say44('najkorzystniej'),'best value')}finally{set44('pl','PLN')}
})
