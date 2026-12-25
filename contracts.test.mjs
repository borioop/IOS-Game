import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle} from './career.mjs'
import {eligibility,negotiate,premiums} from './contracts.mjs'
function player(){
 const c=Object.assign(rookie('Jan Lis','Obrońca',4),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 return c
}
test('new star unlocks a signed assist clause, settled once',()=>{
 let c=player()
 assert.ok(eligibility(c))
 c.played=5;c.history=Array(5).fill({rating:7});c.ties[0]=80
 negotiate(c,'open')
 negotiate(c,'bid','assist',0)
 negotiate(c,'bid','years',0)
 c=JSON.parse(JSON.stringify(c))
 assert.equal(c.world.talk.changes.years,undefined)
 negotiate(c,'accept')
 assert.ok(eligibility(c))
 c.seed=9
 const r={seed:9,goals:0,assists:1,score:[1,0],success:1}
 assert.ok(settle(c,r));assert.equal(settle(c,r),false)
 assert.equal(c.cash-(r.summary.benefits.find(([name])=>name==='Nagrody za medale')?.[1]||0),3)
})
test('failed talks never modify pay and impose a cooldown',()=>{
 const c=player();c.played=5;c.history=Array(5).fill({rating:7});c.ties[0]=75
 negotiate(c,'open')
 for(let i=0;i<3;i++)negotiate(c,'bid','salary',i)
 assert.equal(c.world.talk,undefined)
 assert.equal(c.world.retry,9)
 assert.equal(c.salary,2)
 assert.equal(c.ties[0],65)
})
test('clean sheet and victory pay independently',()=>{
 const c=player()
 c.world.terms={clean:1,win:2}
 assert.equal(premiums(c,{assists:0,score:[1,0]}),3)
 assert.equal(premiums(c,{assists:0,score:[0,0]}),1)
 c.role='Pomocnik'
 assert.equal(premiums(c,{assists:0,score:[1,0]}),2)
})
