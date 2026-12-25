import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle} from './career.mjs'
import {shopAction} from './shop.mjs'
import {careerMonth,timeTogether} from './life.mjs'
const player=()=>({...rookie('Jan Lis','Napastnik',9),stage:'hub',club:0,cash:1000,salary:2})
test('seven paid models have distinct prices, after unlocking, and scale with career',()=>{
 function prices(level,salary){
  return Array.from({length:7},(_,i)=>{
   const c=player()
   c.ability.fill(level);c.ability[4]=Math.max(25,level);c.salary=salary;c.played=10;c.goals=7;c.assists=3
   assert.ok(shopAction(c,'buyBoot'+(i+1)))
   return Math.round((1000-c.cash)*100)
  })
 }
 const start=prices(15,2)
 assert.equal(new Set(start).size,7)
 for(const premium of [prices(70,2),prices(15,8)])assert.ok(premium.every((v,i)=>v>start[i]))
})
test('relationship starts in the month of the first date and spans season boundaries',()=>{
 const c=player();c.week=17;c.age=18;c.shop={...c.shop,life:{personal:2,durability:40}}
 assert.ok(timeTogether(c,0))
 const month=c.life.month
 c.season++;c.week=0
 assert.equal(careerMonth(c)-month,6)
})
test('match report keeps MVP and both sides across a save',()=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false;c.seed=17
 settle(c,{seed:17,score:[3,0],goals:3,assists:0,success:3,minutes:90,rating:9,manOfMatch:true})
 const r=JSON.parse(JSON.stringify(c.report))
 assert.deepEqual(r.mvp,{name:c.name,club:r.sides[0],number:c.number})
 assert.notEqual(...r.sides)
})
