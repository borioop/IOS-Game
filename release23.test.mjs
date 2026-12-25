import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle} from './career.mjs'
import {account} from './world.mjs'
import {budgetAction,savePay} from './savings23.mjs'
function player(){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 return c
}
test('voluntary deposit after a match preserves gross income and survives reload',()=>{
 const c=player()
 assert.ok(budgetAction(c,'reserve25'))
 c.seed=42
 const r={seed:42,score:[1,0],rating:7,goals:1,assists:0,success:1,energyUsed:30}
 assert.ok(settle(c,r))
 assert.equal(r.summary.deposit,.75)
 const medals=(r.summary.benefits.find(([name])=>name==='Nagrody za medale')?.[1]||0)
 assert.equal(r.summary.total,2.25+medals)
 assert.equal(account(c).wages,3)
 assert.ok(!settle(c,r))
 const d=JSON.parse(JSON.stringify(c))
 d.stage='hub';delete d.seed
 assert.ok(budgetAction(d,'withdraw'))
 assert.equal(d.cash,3+medals)
 assert.ok(!budgetAction(d,'withdraw'))
 assert.equal(account(d).expenses,0)
})
test('one shared trip per season, respects dates and spends savings only',()=>{
 const c=player()
 c.cash=10
 assert.ok(!budgetAction(c,'reserve100'))
 budgetAction(c,'reserve50')
 savePay(c,10)
 assert.ok(!budgetAction(c,'familyTrip'))
 c.life={since:1,turn:0}
 assert.ok(!budgetAction(c,'familyTrip'))
 c.played++;c.pledge22={i:0,count:0}
 assert.ok(budgetAction(c,'familyTrip'))
 assert.equal(c.pledge22.count,1)
 assert.equal(c.savings23.balance,3)
 assert.equal(c.cash,5)
 assert.equal(account(c).expenses,2)
 c.played++
 assert.ok(!budgetAction(c,'familyTrip'))
 budgetAction(c,'reserve0')
 assert.equal(savePay(c,10),0)
})
