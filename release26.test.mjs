import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle} from './career.mjs'
import {loyalty26,forecast26,accept,advance,account} from './world.mjs'
const offer={id:0,salary:10,bonus:3,years:2,fee:2,reaction:-5}
function setup(){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 return c
}
test('forecast includes fee once, loyalty only after 12 club appearances and frozen relationship boosts',()=>{
 const c=setup()
 assert.equal(loyalty26(c,{...offer,loan:true}),undefined)
 assert.equal(loyalty26(c,offer).terms.loyalty26,30)
 c.kept22=8;c.arcs21={6:{trust:60}};c.shop={staff:{agent:2}}
 const l=loyalty26(c,offer)
 assert.equal(l.terms.loyalty26,44)
 assert.equal(forecast26(l,6),53)
 assert.equal(forecast26(l,12),148)
 assert.equal(forecast26(l,24),250)
 assert.equal(offer.salary,10)
})
test('signing records one move and one fee, carries terms to destination',()=>{
 const c=setup()
 c.stage='report';c.world.market={offers:[offer]}
 assert.ok(accept(c,0,'loyalty'))
 assert.equal(accept(c,0),false)
 assert.equal(c.moves26.length,1)
 assert.equal(account(c).fees,2)
 advance(c)
 assert.equal(c.salary,8)
 assert.equal(c.world.terms.loyalty26,30)
})
test('twelfth club appearance credits loyalty exactly once after reload',()=>{
 for(const tenure of [10,11,12]){
 const c=setup()
 c.world.terms={loyalty26:30};c.world.tenure=tenure;c.seed=42
 const d=JSON.parse(JSON.stringify(c))
 const r={seed:42,goals:0,assists:0,passes:1,completedPasses:1,rating:7,score:[0,0],energyUsed:20,success:1}
 assert.ok(settle(d,r))
 const bonus=tenure===11?30:0
 assert.equal(r.summary.benefits.find(([k])=>k.includes('Lojalność'))?.[1]||0,bonus)
 assert.equal(account(d).wages,d.salary+bonus)
 assert.ok(!settle(d,r))
 assert.equal(account(d).wages,d.salary+bonus)
 }
})
