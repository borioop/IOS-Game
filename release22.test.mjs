import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,rehab22,resume} from './career.mjs'
import {places22,europe22,objective22,accept,account,upcoming,division,variable22} from './world.mjs'
import {lands as lands18,leagues} from './lands90.mjs'
import {check22,offer22,status22} from './promises22.mjs'
import {chooseStory} from './stories.mjs'
import {timeTogether} from './life.mjs'
import {shopAction} from './shop.mjs'
function player(){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 return c
}
test('domestic cup winners have priority once and the six countries split 40 berths',()=>{
 const {world:w}=player()
 // v95: a career of package 94 in its last summer: twenty-seven leagues, eight countries.
 w.divisions.length=27;w.coeff.length=8;const lands=lands18.slice(0,8)
 // v90: a table of every country that has a league.
 const top=lands.map((n,i)=>w.divisions[leagues.findIndex(l=>l[1]===i&&l[2]===1)])
 const cup=w.events.find(e=>e.name==='Puchar kraju · Polska')
 cup.winner=w.me
 assert.deepEqual(places22(w)[0],[1,2,0])
 const ids=europe22(w,top)
 assert.ok(ids[1].includes(cup.winner))
 assert.equal(new Set(ids.flat()).size,108)
 cup.winner=top[0][0]
 assert.ok(!europe22(w,top)[1].includes(cup.winner))
})
test('league only, three roles, one shared bonus calculation',()=>{
 const c=player(),w=c.world
 w.events[division(w)].stats[w.me+'.0']=[4,5,10,700,1,6]
 for(const [role,n] of [['Napastnik',4],['Pomocnik',5],['Obrońca',6]]){
   c.role=role
   assert.equal(objective22(c).progress,n)
 }
 c.salary=20
 assert.equal(objective22(c).reward,50)
})
test('physio only once per treatable injury, no overdraft, never cures a torn ligament',()=>{
 const c=player(),date=upcoming(c).date
 c.health={injury:'Uraz',until:date+31,bans:{}}
 assert.equal(rehab22(c),false)
 c.cash=10
 assert.ok(rehab22(c))
 assert.equal(c.health.until,date+21)
 assert.equal(account(c).expenses,1)
 assert.equal(rehab22(structuredClone(c)),false)
 c.health={injury:'Uraz',until:null,bans:{}}
 assert.equal(rehab22(c),false)
})
test('alternate offer is exclusive and is not available on loan',()=>{
 const c=player(),o={id:1,salary:10,years:2,bonus:3,fee:2,reaction:-5}
 c.stage='report';c.world.market={offers:[o]}
 assert.equal(variable22({...o,loan:true}),undefined)
 assert.ok(accept(c,0,true))
 assert.ok(!accept(c,0))
 assert.equal(c.cash,2)
 resume(c)
 assert.equal(c.salary,8)
 assert.deepEqual(c.world.terms,{assist:2,win:4})
})
test('promise after reload pays exactly once, listed separately and recorded in finances',()=>{
 const c=player()
 c.story=4001
 assert.ok(chooseStory(c,0))
 assert.match(status22(c),/0 \/ 6/)
 assert.equal(check22(c,{score:[0,0],completedPasses:4}),0)
 const d=JSON.parse(JSON.stringify(c))
 d.seed=42
 const r={seed:42,goals:0,assists:0,success:2,passes:2,completedPasses:2,rating:7,score:[0,0],energyUsed:20}
 assert.ok(settle(d,r))
 assert.equal(d.kept22,1)
 const medals=(r.summary.benefits.find(([name])=>name==='Nagrody za medale')?.[1]||0)
 assert.equal(d.cash,5+medals)
 assert.equal(account(d).other,3)
 assert.equal(r.summary.benefits.reduce((n,[,v])=>n+v,0),5+medals)
 assert.ok(!settle(d,r))
 assert.equal(d.cash,5+medals)
})
test('dates and foundation spending actually resolve promises',()=>{
 const c=player(),r={score:[0,0],summary:{}}
 c.life={since:1,month:12};c.played=4;c.ties[3]=30
 c.story=offer22(c,r)
 assert.equal(c.story,4000)
 chooseStory(c,0)
 for(let i=0;i<2;i++){c.played++;assert.ok(timeTogether(c,0));check22(c,r)}
 assert.equal(c.kept22,1)
 c.season=3;c.cash=100;c.story=4003;chooseStory(c,0)
 assert.ok(shopAction(c,'buyLegacyfoundation'))
 assert.equal(check22(c,r),3)
 assert.equal(c.kept22,2)
})
test('failed promise penalises national trust once, independently of club manager',()=>{
 const c=player(),r={score:[0,0],rating:6}
 c.story=4008;chooseStory(c,0)
 const coach=c.ties[0],trust=c.world.trust
 for(let i=0;i<6;i++)check22(c,r)
 assert.equal(c.ties[0],coach)
 assert.equal(c.world.trust,trust-3)
})
import {target22} from './world.mjs'
import {privateRound,optionsFor,careerMonth} from './life.mjs'
test('target accounts for prior results and exposure and stays fixed during the season',()=>{
 const c=player(),initial=objective22(c).target
 c.archive=[{objective:{progress:4,minutes:800}}]
 const small=target22(c)
 c.archive[0].objective.minutes=2700
 assert.ok(target22(c)>small)
 c.archive[0].objective.progress=15
 assert.ok(target22(c)>initial)
 assert.equal(objective22(c).target,initial)
})
test('anniversary is available only once per year, free evening protects an empty wallet',()=>{
 const c=player()
 c.season=2;c.ties[3]=70
 c.life={since:1,month:careerMonth(c)-12,turn:-1}
 privateRound(c)
 assert.equal(optionsFor(c)[0][5],'anniversary')
 assert.equal(timeTogether(c,1),false)
 assert.ok(timeTogether(c,0))
 c.played++;privateRound(c)
 assert.equal(c.anniversaries22,1)
 assert.ok(!c.life.celebrate22)
})
test('a veteran cannot sign for another year or restart after the final season',()=>{
 const c=player()
 c.stage='report';c.world.end=true;c.age=40;c.world.market={offers:[{id:1,salary:20,fee:10}]}
 assert.equal(accept(c,0),false)
 resume(c)
 assert.equal(c.stage,'report')
 assert.equal(c.age,40)
})
test('new career has 1185 unique achievement thresholds',async()=>{
 const {badges}=await import('./stories.mjs')
 const all=badges(player())
 assert.equal(new Set(all.map(b=>b.id)).size,1185)
})
