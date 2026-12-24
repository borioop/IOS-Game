import test from 'node:test'
import assert from 'node:assert/strict'
import {value35} from './growth35.mjs'
import {rookie,offers,settle,sign,activity,setup,ranking,resume,welcome,fixtures} from './career.mjs'
import {generate,advanceMatch} from './match.mjs'
function player(goals=0){
 const c=rookie('Jan','Napastnik',8)
 c.seed=0
 settle(c,{goals,assists:0,success:0,seed:0,score:[goals,0]})
 return c
}
test('trial always yields an offer, better results yield three',()=>{
 assert.equal(offers(player()).length,1)
 assert.equal(offers(player(2)).length,3)
})
test('training and dressing room change the match setup',()=>{
 const c=player();sign(c,1)
 const before=setup(c)
 welcome(c,true);welcome(c,true)
 assert.equal(c.ties[1],60)
 activity(c,1);activity(c,1)
 assert.ok(setup(c).attrs.strength>before.attrs.strength)
 assert.equal(c.energy,82);assert.equal(c.ability[1],16);assert.equal(value35(c,1),16.45)
 assert.ok(setup(c).limit>before.limit)
})
test('a season of ten matches credits each wage just once across reloads',()=>{
 let c=player(2);sign(c,0);welcome(c,false)
 for(let i=0;i<10;i++){
   c.seed=i
   const r={seed:i,score:[1,0],goals:1,success:0,assists:0}
   assert.ok(settle(c,r))
   c=JSON.parse(JSON.stringify(c))
   assert.equal(settle(c,r),false)
   if(i<9)resume(c)
 }
 assert.equal(ranking(c)[0].pts,30)
 assert.equal(c.cash,30)
 assert.equal(c.goals,10)
 assert.equal(new Set(Array.from({length:5},(_,i)=>fixtures(i)).flat().map(x=>x.sort().join())).size,15)
 resume(c)
 assert.equal(c.age,17)
 assert.equal(c.season,2)
})
test('short trial includes four highlights with chronological commentary',()=>{
 let s=generate(133,0,4)
 for(let i=1;i<=3;i++){
   const prev=s.minute
   s=advanceMatch(s)
   assert.ok(s.feed.every(l=>l.minute>=prev&&l.minute<=s.minute))
 }
 assert.ok(s.final)
})
test('bench appearances begin with a substitution and keep match time',()=>{
 const c=player();sign(c,1);welcome(c,false)
 const cfg=setup(c)
 let s=generate(72,0,cfg.limit,cfg.entry)
 assert.ok(s.minute>46&&s.minute<=90)
 assert.ok(s.feed.every(l=>l.minute<=s.minute))
 assert.ok(s.feed.some(x=>x.text.includes('ławki')))
 while(!s.final){
   const tick=s.tick
   s=advanceMatch(s)
   assert.ok(s.tick>tick)
 }
 assert.ok(s.tick<=90+s.clock.first+s.clock.second)
})
test('twenty seasons of reports, choices and saves preserve season and career totals',async()=>{
 const {chooseStory}=await import('./stories.mjs')
 let c=player(2);sign(c,0);welcome(c,false)
 for(let i=0;i<200;i++){
  c.seed=i
  const report={seed:i,score:[1,1],goals:1,assists:0,success:1,energyUsed:33}
  assert.ok(settle(c,report))
  if(c.story!=null)chooseStory(c,i%2)
  resume(c)
  c=JSON.parse(JSON.stringify(c))
  assert.ok(c.energy>=0&&c.energy<=100)
  assert.ok(c.ability.every(x=>x>=1&&x<=100))
 }
 assert.equal(c.history.length,200)
 assert.equal(c.archive.length,20)
 assert.equal(c.archive.reduce((s,a)=>s+a.goals,0),c.goals)
 assert.ok(c.age===36&&c.season===21)
})
test('team meal is usable once between matches even after reloading',()=>{
 let c=player();sign(c,1);welcome(c,false)
 activity(c,5)
 const energy=c.energy
 c=JSON.parse(JSON.stringify(c))
 activity(c,5)
 assert.equal(c.energy,energy)
 c.seed=654
 settle(c,{seed:654,score:[0,0],goals:0,assists:0,success:0})
 resume(c)
 const before=c.energy
 activity(c,5)
 assert.equal(c.energy,before-12)
})
