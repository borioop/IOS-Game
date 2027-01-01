import test from 'node:test'
import assert from 'node:assert/strict'
import {KINDS,TOTAL,build,setupOf} from './scenarios.mjs'
import {onScreen31} from './frame31.mjs'
import {FORMATIONS31,HOME31} from './squad.mjs'
import {offsideAtKick,offsideLine31} from './game.mjs'
import {generate,proceed,fullTime,shape31} from './match.mjs'
import {clock31,at31,tick31,end31,label31} from './clock31.mjs'
import {climate,average31,matchDay31} from './weather.mjs'
import {base31,rating31,goals31} from './ratings31.mjs'
import {rookie,sign,settle,resume,setup,trustNeeded31,bench} from './career.mjs'
import {top54} from './risk54.mjs'
import {teamData,team,division,strength31,watchers31,talk31,split31,package31,accept} from './world.mjs'
import {leagues} from './season26.mjs'
import {leagues as leagues90} from './lands90.mjs'

const id=name=>teamData.findIndex(t=>t[0]===name)
const start=()=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,report:{seed:4242}})
 sign(c,0);c.event=false
 return c
}
// Plays league and cup matches with fixed numbers until the market opens.
function playTo(c,goals,rating,summer=true){
 for(let i=0;i<150;i++){
  c.seed=5e6+c.season*200+i
  const g=Math.floor(goals+(i%7)/7)
  settle(c,{seed:c.seed,rating,score:[g+1,i%2],success:3,goals:g,assists:0,energyUsed:20});delete c.story
  if(c.world.market&&!!c.world.market.summer===summer)return c.world.market
  resume(c)
 }
}

test('the last defender is always on the screen and no visible partner looks offside',()=>{
 for(const [type,k] of KINDS.entries()){
  if(k.name==='chainDeep')continue
  const n=Math.min(k.count,420)
  for(let i=0;i<n;i++){
   const variant=Math.floor((i+.5)*k.count/n),s=build(setupOf(type,variant),variant*7919+5,[i%HOME31.length,i%FORMATIONS31.length])
   if(s.duelPlayers||['corner','penalty'].includes(s.restart))continue
   const where=k.name+' '+variant,seen=onScreen31(s)
   assert.deepEqual(offsideAtKick(s,s.hero),[],where)
   const deepest=[...s.defenders].sort((a,b)=>a.y-b.y)[0]
   if(deepest.y<s.ball.y)assert.ok(seen(deepest,.3),where+' last defender in the picture')
   const line=Math.min(s.ball.y,...s.defenders.filter(p=>seen(p,.3)).map(p=>p.y))
   for(const p of s.mates)if(seen(p,.3))assert.ok(p.y>=Math.min(line,52.5)-.1,where+' partner looks onside')
  }
 }
})
test('the drawn offside line is the one the referee uses',()=>{
 const s=build(setupOf(4,100),3),line=offsideLine31(s),mate=s.mates[0]
 mate.y=line-.2
 assert.ok(offsideAtKick(s,s.hero).includes(mate))
 mate.y=line+.2
 assert.ok(!offsideAtKick(s,s.hero).includes(mate))
 assert.equal(offsideLine31(build(setupOf(6,3),1)),null,'no offside from a corner')
})
test('21 kinds of highlights, twice the setups, and a formation per match',()=>{
 assert.equal(KINDS.length,21)
 assert.ok(TOTAL>40000,'setups '+TOTAL)
 for(const name of ['cross','cutback','rebound','overload','lob','angle','freeCross','cornerHeader'])assert.ok(KINDS.some(k=>k.name===name))
 const shapes=new Set()
 for(let seed=0;seed<200;seed++){
  const shape=shape31(seed)
  shapes.add(shape.join())
  const s=generate(seed,0,8)
  assert.deepEqual(s.shape.slice(0,2),shape)
 }
 assert.equal(shapes.size,HOME31.length*FORMATIONS31.length)
 // A player who may not take free kicks does not take the ones from the side.
 for(let seed=0;seed<400;seed++){
  const s=generate(seed,0,8,0,{free:false,penalty:false})
  assert.ok(!['free','penalty'].includes(s.restart))
 }
})

const run=(seed,limit,score)=>{
 let s=generate(seed,0,limit)
 const ticks=[]
 for(let k=0;k<60;k++){
  ticks.push(s.tick)
  s.phase='end';s.message='Obok bramki'
  if(score)s.score=score.slice()
  const n=proceed(s)
  if(!n)return {ticks,last:s,end:fullTime(s)}
  s=n
 }
}
test('minutes are random, include stoppage time and never leave the match',()=>{
 const last={},first=new Set();let added=0,half=0
 for(let seed=0;seed<900;seed++){
  const {ticks,last:s,end}=run(seed*7919,5+seed%6)
  assert.deepEqual(ticks,ticks.slice().sort((a,b)=>a-b))
  assert.equal(new Set(ticks).size,ticks.length)
  assert.ok(ticks.at(-1)<=end31(s.clock))
  assert.ok(ticks[0]<=38,'the first action comes in the first half')
  last[s.minute]=(last[s.minute]||0)+1
  first.add(ticks[0])
  if(s.minute===90&&s.added)added++
  if(ticks.some(t=>at31(t,s.clock).minute===45&&at31(t,s.clock).added))half++
  assert.equal(end.lines.at(-1).minute,90)
  assert.equal(end.lines.at(-1).added,s.clock.second)
 }
 assert.ok(last[87]<90,'87 is not special: '+last[87])
 assert.ok(added>200&&added<500,'stoppage time finishes: '+added)
 assert.ok(half>60,'first-half stoppage time: '+half)
 assert.ok(first.size>=30)
})
test('the score changes the rhythm: a trailing side gets later chances, a safe side fewer',()=>{
 const late=score=>{
  let n=0
  for(let seed=0;seed<500;seed++)n+=run(seed*104729,7,score).ticks.filter(t=>t>80).length
  return n
 }
 const behind=late([0,1]),ahead=late([4,0])
 assert.ok(behind>ahead*1.15,behind+' > '+ahead)
})
test('match clock converts between ticks and labels',()=>{
 for(let seed=0;seed<60;seed++){
  const clock=clock31(seed)
  assert.ok(clock.first>=1&&clock.first<=5&&clock.second>=2&&clock.second<=8)
  for(let t=1;t<=end31(clock);t++){
   const at=at31(t,clock)
   assert.equal(tick31(at.minute,at.added,clock),t)
  }
 }
 assert.equal(label31({minute:90,added:4}),'90+4′')
 assert.equal(label31({minute:12,added:0}),'12′')
})

test('weather follows the country and the calendar',()=>{
 const count=(country,month,sky)=>{
  let n=0
  for(let i=0;i<700;i++)if(climate(i*31,1+i%90,{country,month,day:1+i%28}).sky===sky)n++
  return n
 }
 for(const month of [3,4,5,6,7,8,9])assert.equal(count('Polska',month,'snow'),0,'no snow in Poland, month '+(month+1))
 assert.ok(count('Polska',0,'snow')>70)
 for(const country of ['Hiszpania','Włochy','Katar','Brazylia'])for(let m=0;m<12;m++)assert.equal(count(country,m,'snow'),0,country)
 assert.ok(count('Anglia',0,'rain')>count('Hiszpania',0,'rain'))
 assert.ok(average31({country:'Polska',month:6})-average31({country:'Polska',month:0})>18)
 assert.ok(average31({country:'Argentyna',month:0})>average31({country:'Argentyna',month:6}))
 for(let i=0;i<300;i++){
  const w=climate(i,20,{country:'Polska',month:3,day:10})
  assert.ok(w.temp>-3&&w.temp<22&&Number.isFinite(w.wind))
 }
 for(const [date,day] of [[10,'2026-08-15'],[75,'2026-09-22'],[161,'2026-11-10'],[230,'2026-12-20'],[377,'2027-03-25'],[508,'2027-06-09'],[578,'2027-07-21']])assert.equal(matchDay31(1,date).toISOString().slice(0,10),day)
 const c=start();c.seed=11
 assert.deepEqual(Object.keys(setup(c).place),['country','month','day'])
 assert.equal(setup(c).place.country,'Polska')
})

test('strength reflects reality in every league and national team',()=>{
 assert.ok(teamData.every((t,i)=>rating31(t[0])>=30&&rating31(t[0])<=97&&(base31[i]===undefined||base31[i]===rating31(t[0]))),'everyone is rated')
 assert.ok(rating31('Argentyna')-rating31('Tunezja')>=15)
 for(const strong of ['Hiszpania','Francja','Anglia','Brazylia'])assert.ok(rating31(strong)>=88,strong)
 const mean=d=>leagues[d][3].reduce((n,i)=>n+base31[i],0)/leagues[d][3].length
 const top=leagues.map((l,d)=>[l,mean(d)])
 for(const [l,m] of top)for(const [k,n] of top)if(l[1]===k[1]&&l[2]<k[2])assert.ok(m>n+5,l[0]+' > '+k[0])
 const [home,away]=[goals31(93,75,0),goals31(75,93,0)]
 assert.ok(home>2.2&&away<.8,'Argentina is a clear favourite against Tunisia')
})
test('old saves get the new strengths once and keep every club playable',()=>{
 const c=start(),w=c.world
 delete w.strength31
 w.power=w.power.map((_,i)=>40+i%30)
 assert.ok(strength31(c))
 const after=w.power.slice()
 assert.ok(w.power.every(v=>v>=1&&v<=99))
 assert.ok(!strength31(c))
 assert.deepEqual(w.power,after)
 assert.ok(w.power[id('Hiszpania')]>w.power[id('Polska')])
})

test('a prolific scorer from the third tier attracts top divisions, honestly on the bench',()=>{
 const c=start(),market=playTo(c,1.4,8.4)
 const divisions=c.world.next||c.world.divisions
 // The offer may come from any country of the world, so the whole list of leagues is asked.
 const tier=o=>leagues90[divisions.findIndex(ids=>ids.includes(o.id))][2]
 assert.ok(market.offers.length>=2)
 const big=market.offers.filter(o=>c.world.power[o.id]>c.world.power[c.world.me]+15)
 assert.ok(big.length,'a much stronger club came')
 assert.ok(big.every(o=>o.role>=1&&o.why))
 assert.ok(market.offers.some(o=>o.role<=1),'someone offers regular football')
 assert.ok(market.offers.every(o=>tier(o)<=3))
 const quiet=start(),few=playTo(quiet,0,5.8)
 for(const o of few.offers)assert.ok(quiet.world.power[o.id]<=quiet.world.power[quiet.world.me]+8,team(o.id))
})
test('one basic offer with a fixed salary; talks can improve it and patience runs out',()=>{
 const c=start(),market=playTo(c,1.4,8.4),o=market.offers[0],before={...o}
 assert.equal(o.mode,undefined)
 assert.equal(package31(c,o).salary,o.salary)
 for(const key of ['salary','bonus','fee','role','years'])talk31(c,0,key)
 assert.ok(['salary','bonus','fee','years'].every(k=>o[k]>=before[k])&&o.role<=before.role)
 assert.ok(o.talk31.patience>=0&&o.talk31.patience<=3)
 const state=JSON.stringify(o)
 assert.ok(!talk31(c,0,'salary'),'a topic is discussed once')
 assert.equal(JSON.stringify(o),state)
 assert.ok(split31(c,0,'loyalty'))
 assert.ok(package31(c,o).salary<o.salary)
 assert.ok(split31(c,0,undefined))
 const salary=o.salary,role=o.role
 accept(c,0,o.mode)
 assert.equal(c.world.market.signed.salary,salary)
 resume(c)
 if(role>=2){
  assert.ok(trustNeeded31(c)>42&&bench(c),'starts among the substitutes')
  c.ties[0]=top54(trustNeeded31(c));c.energy=100
  assert.ok(!bench(c),'and can win a place')
 }
})
test('interest is visible before the window opens',()=>{
 const c=start()
 assert.deepEqual(watchers31(c).clubs,[])
 for(let i=0;i<8;i++){c.seed=700+i;settle(c,{seed:c.seed,rating:8.5,score:[3,0],success:3,goals:2,assists:1,energyUsed:20});delete c.story;resume(c)}
 const {scout,clubs}=watchers31(c)
 assert.ok(scout.output>50&&clubs.length>0)
 assert.ok(clubs.every(x=>x.id!==c.world.me))
})
