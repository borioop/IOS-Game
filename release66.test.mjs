import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {rookie,sign} from './career.mjs'
import {todo51} from './todo51.mjs'
import {spend37} from './kin37.mjs'
import {room38,keys38} from './room38.mjs'
import {days58,day58,note58} from './day58.mjs'
import {create,act,update,landing33,drops66} from './game.mjs'
import {CHIP66,kick} from './physics.mjs'
import {impact} from './contact.mjs'
import {packs63,shopPage63} from './shop63.mjs'
import {say44,set44} from './lang44.mjs'
const file=n=>readFileSync(new URL(n,import.meta.url),'utf8')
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

// ---- one kick for a shot and a pass
const flight=(kind,x)=>{const s=create(0);s.mates=[];s.defenders=[];s.players=[s.hero,s.keeper];assert.ok(act(s,{kind,...x}));const b=s.ball;return [b.vx,b.vy,b.vz,b.spin,b.bend,b.dip,b.flutter].map(v=>Math.round(v*1e6)/1e6)}
test('v66: the same pull and the same touch give the same flight, whatever the kick is called',()=>{
 for(const power of [.15,.35,.5,.7,.95])for(const lift of [.05,.3,.44,.46,.7,1])for(const spin of [-.6,0,.3]){
  const x={angle:.12,power,lift,spin};assert.deepEqual(flight('pass',x),flight('shot',x),JSON.stringify(x))
 }
})
test('v66: the harder the pull, the faster the ball, with no step between a calm pass and a strike',()=>{
 const pace=power=>Math.hypot(...flight('shot',{angle:0,power,lift:.1,spin:0}).slice(0,3)),all=Array.from({length:51},(_,i)=>pace(i/50))
 all.slice(1).forEach((v,i)=>assert.ok(v>all[i]&&v-all[i]<1.4,i+': '+all[i]+' '+v))
 assert.ok(all[5]<7&&all[50]>30)
 // From six tenths of the pull it is the strike the game has always had.
 for(const p of [.6,.8,1])assert.ok(Math.abs(Math.hypot(...['vx','vy','vz'].map(k=>kick({x:0,y:18,z:.11},{power:p,skill:1})[k]))-(10+24*p))<1e-9)
})
test('v66: a touch under the ball chips a shot over the keeper who came out, and one on his line gets back',()=>{
 const chip=(out,power)=>{const s=create(0);s.mates=[];s.defenders=[];s.players=[s.hero,s.keeper];Object.assign(s.hero,{x:0,y:20});Object.assign(s.ball,{x:0,y:19.45});s.keeper.y=out
  act(s,{kind:'shot',angle:0,power,lift:.6});assert.ok(s.loft33);for(let i=0;i<1200&&s.phase!=='end';i++)update(s,1/120);return s.score[0]}
 const range=Array.from({length:30},(_,i)=>.25+i*.012),goals=out=>range.filter(p=>chip(out,p)).length
 assert.ok(goals(9)>=3,goals(9)+' over the keeper');assert.ok(goals(1.1)<=2,goals(1.1)+" past one on his line")
})
test('v66: the ring on the grass is where the chip drops, also in front of the goal',()=>{
 for(const power of [.25,.4,.6]){
  const s=create(0);s.mates=[];s.defenders=[];s.players=[s.hero,s.keeper];s.keeper.x=20;Object.assign(s.hero,{x:0,y:40});Object.assign(s.ball,{x:0,y:39.45})
  const spot=landing33(s,.3,power);act(s,{kind:'pass',angle:.3,power,lift:.6})
  let before=0;for(let i=0;i<900&&!(s.ball.vz>before&&i>20);i++){before=s.ball.vz;update(s,1/120)}
  assert.ok(Math.hypot(s.ball.x-spot.x,s.ball.y-spot.y)<2.2,power+' '+JSON.stringify([s.ball.x,s.ball.y,spot.x,spot.y]))
 }
 const s=create(0);Object.assign(s.ball,{x:0,y:18});assert.ok(drops66(s,0,20)&&!drops66(s,0,14)&&!drops66(s,0,34)&&!drops66(s,.6,20))
})
test('v66: the ball on the screen is one and the same for both, and grass under it still counts as a touch',()=>{
 const ball={x:0,y:0,r:100,still:true},at=(kind,x,y)=>impact({kind,power:.5,under:true},ball,x,y)
 for(const [x,y] of [[0,0],[30,60],[-20,95],[10,125]])assert.deepEqual({...at('shot',x,y),kind:0},{...at('pass',x,y),kind:0})
 assert.ok(at('shot',0,125).lift>CHIP66&&!at('shot',0,150)&&!at('shot',0,-110))
 const text=file('strikeView.mjs');assert.doesNotMatch(text,/· podanie|kind==='pass'/)
})
test('v66: the packs in the shop hold 30, 120 and 360 match wages, in both languages',()=>{
 const c=make();c.salary=500
 assert.deepEqual(packs63.map(p=>p.wages),[30,120,360]);assert.deepEqual(packs63.map(p=>p.name),['30 pensji','120 pensji','360 pensji']);assert.deepEqual(packs63.map(p=>p.plan),['4,99 zł','14,99 zł','29,99 zł'])
 const html=shopPage63(c,{goods:[],pro:false,price:()=>''},{cashLabel:n=>n+' zł',art:()=>'',polish:true,escape:t=>t})
 for(const p of packs63)assert.ok(html.includes('<span>'+p.name),p.name)
 const apple=file('ios/products.mjs');for(const n of [30,120,360])assert.ok(apple.includes(n+' pensji')&&apple.includes(n+' match wages'),n)
 set44('en','PLN');try{for(const n of [30,120,360])assert.equal(say44(n+' pensji'),n+' match wages');assert.equal(say44('najkorzystniej'),'best value');assert.equal(say44('PODCINKA W BRAMKĘ'),'CHIP INTO THE GOAL')}finally{set44('pl','PLN')}
})
