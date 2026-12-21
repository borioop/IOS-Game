import test from 'node:test'
import assert from 'node:assert/strict'
import {sign,rookie,settle,resume} from './career.mjs'
import {selection,upcoming,accept,account} from './world.mjs'
import {leagues} from './season26.mjs'
import {budgetAction,mature27} from './savings23.mjs'
import {badges,collect} from './stories.mjs'
import {legacy27,lockerSeal27} from './records27.mjs'
function player(origin=0){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{origin,nationality:0,trial:4,stage:'offer'})
 sign(c,0);c.event=false
 return c
}
test('all 21 domestic divisions gate selection by tier, never by season or country',()=>{
 const c=player()
 c.history=Array.from({length:5},()=>({rating:8,kind:'league'}))
 for(const [, ,tier,ids] of leagues){
   c.world.me=ids[0]
   for(const season of [1,2,12]){
     c.season=season
     assert.equal(selection(c)==='',tier<3)
   }
 }
 c.world.me=leagues.find(l=>l[2]===2)[3][0]
 c.history[0].rating=7.9
 assert.ok(selection(c))
 c.ability.fill(100)
 assert.equal(selection(c),'')
})
test('investment locks principal, snapshots boosts and settles exactly once',()=>{
 const c=player()
 c.savings23={balance:20,rate:0}
 c.shop={staff:{},life:{foundation:1},deals:{0:1}}
 assert.ok(budgetAction(c,'startFund'))
 assert.equal(budgetAction(c,'withdraw'),false)
 assert.equal(budgetAction(c,'startFund'),false)
 c.played=9
 assert.equal(mature27(c),0)
 const d=JSON.parse(JSON.stringify(c))
 d.shop.deals={};d.seed=57
 const r={seed:57,rating:7,goals:0,assists:0,score:[0,0],success:1,energyUsed:20}
 assert.ok(settle(d,r))
 assert.equal(r.summary.benefits.find(x=>x[0]==='Program sponsorski')[1],1.2)
 assert.equal(account(d).other,1.2)
 assert.equal(d.savings23.balance,20)
 assert.equal(mature27(d),0)
})
test('older histories populate medals, records and permanent locker awards',()=>{
 const c=player()
 c.history=Array.from({length:12},()=>({season:1,team:'Klub',score:[2,0],goals:1,assists:1,kind:'league',rating:9}))
 collect(c)
 assert.ok(badges(c).find(b=>b.id==='Seria zwycięstw-12').won)
 assert.match(legacy27(c),/12 G/)
 assert.match(lockerSeal27(c),/svg/)
})
import {draw27,europeStatus27,europe22,standings} from './world.mjs'
import {europe,teams,countries} from './season26.mjs'
test('national group calendar unchanged, no international fixtures for third tier',()=>{
 const c=player(),w=c.world
 for(const t of w.events.filter(t=>t.letter)){
  assert.deepEqual(w.calendar.filter(([,i])=>w.events[i]===t).map(([d])=>d).slice(0,6),[38,48,98,108,158,168])
 }
 assert.ok(selection(c))
})
test('league phase draw balances pots, associations, opponents and venues across seeds',()=>{
 const ids=europe[0][1]
 for(let seed=0;seed<50;seed++){
  const days=draw27(ids,seed)
  assert.equal(days.length,8)
  for(const d of days)assert.equal(new Set(d.flat()).size,36)
  for(const id of ids){
   const games=days.flat().filter(p=>p.includes(id))
   const rivals=games.map(p=>p.find(x=>x!==id))
   assert.equal(new Set(rivals).size,8)
   const nations=rivals.map(x=>teams[x][3])
   assert.ok(!nations.includes(teams[id][3]))
   assert.ok(nations.every(n=>nations.filter(x=>x===n).length<=2))
   for(const side of [0,1])assert.deepEqual(games.filter(p=>p[side]===id).map(p=>Math.floor(ids.indexOf(p[1-side])/9)).sort(),[0,1,2,3])
  }
 }
})
test('winter status follows elimination and byes, summer status reads upcoming entries after reload',()=>{
 const c=player(),w=c.world,t=w.events.find(t=>t.kind==='world'),id=t.ids[0]
 w.market={summer:false}
 assert.equal(europeStatus27(c,id).active,true)
 t.alive=[]; t.round=8
 assert.equal(europeStatus27(c,id).stage,'Odpadł')
 t.byes=[id]
 assert.equal(europeStatus27(c,id).stage,'Awans do 1/8 finału')
 w.entries=[[],[id],[]];w.market.summer=true
 const d=JSON.parse(JSON.stringify(c))
 assert.equal(europeStatus27(d,id).label,europe[1][0])
 assert.equal(europeStatus27(d,id).season,'2027/28')
 assert.equal(europeStatus27(d,w.me).index,-1)
})
test('title holders qualify across relegation, with unique European fields',()=>{
 const c=player(),w=c.world
 const cups=w.events.filter(t=>t.kind==='world')
 const top=countries.map((n,i)=>w.divisions[leagues.findIndex(l=>l[1]===i&&l[2]===1)])
 cups[0].winner=w.me;cups[1].winner=europe[1][1][1];cups[2].winner=europe[2][1][1]
 const pools=europe22(w,top)
 assert.equal(new Set(pools.flat()).size,108)
 assert.ok(pools[0].includes(w.me)&&pools[0].includes(cups[1].winner)&&pools[1].includes(cups[2].winner))
})
test('play-off and round of 16 preserve rank pairs and return legs',()=>{
 const c=player(),w=c.world
 for(let j=0;j<90;j++){
  c.seed=700+j
  assert.ok(settle(c,{seed:c.seed,goals:0,assists:0,score:[0,1],rating:6,success:1,energyUsed:20}))
  delete c.story
  if(w.end)break
  resume(c)
 }
 const t=w.events.find(t=>t.kind==='world'),order=standings(t)
 const rank=id=>Math.floor(order.indexOf(id)/2)
 assert.equal(t.games.length,189)
 for(let i=0;i<8;i++){
   const [low,high]=t.games[144+i]
   assert.equal(rank(low)+rank(high),15)
   assert.deepEqual(t.games[152+i].slice(0,2),[high,low])
   const [challenger,seed]=t.games[160+i]
   assert.ok([low,high].includes(challenger))
   assert.equal(rank(high)+rank(seed),7)
   assert.deepEqual(t.games[168+i].slice(0,2),[seed,challenger])
 }
})
