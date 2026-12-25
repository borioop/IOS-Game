import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle} from './career.mjs'
import {account} from './world.mjs'
import {closeSavings65} from './savings65.mjs'
import {badges} from './stories.mjs'
function player(){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 return c
}
// v65: savings left the game. Money from an older save returns exactly once.
test('savings of an older save come back to the account once, with a running profit',()=>{
 const c=player();c.cash=10
 c.savings23={balance:30.5,rate:25,trips:2,plan27:{base:20,rate:6,gain:1.2,due:99}}
 Object.assign(account(c),{deposits:40,withdrawals:9.5});const other=account(c).other||0
 c.badgeBook={...c.badgeBook,'Rodzinne wyjazdy-1':true,'Wpłaty do rezerwy w zł-500':true,'Wygrane mecze-5':true}
 assert.equal(closeSavings65(c),31.7);assert.equal(c.cash,41.7);assert.equal(account(c).other,other+1.2)
 assert.ok(!('savings23' in c)&&!('deposits' in account(c))&&!('withdrawals' in account(c)))
 assert.deepEqual(Object.keys(c.badgeBook).filter(k=>/Rodzinne|rezerwy/.test(k)),[]);assert.ok(c.badgeBook['Wygrane mecze-5'])
 for(let i=0;i<3;i++)assert.equal(closeSavings65(c),0)
 assert.equal(c.cash,41.7)
 for(const x of [null,undefined,{},player()])assert.equal(closeSavings65(x),0)
})
test('a save closed on the pay screen shows the whole pay, and nothing is put aside any more',()=>{
 const c=player();c.seed=42
 const r={seed:42,score:[1,0],rating:7,goals:1,assists:0,success:1,energyUsed:30}
 assert.ok(settle(c,r));assert.ok(!('deposit' in r.summary))
 const total=r.summary.total,cash=c.cash
 // The same evening in the older version: a quarter of 4 went to savings.
 r.summary.deposit=1;r.summary.total=total-1;c.cash=cash-1;r.summary.after.cash=c.cash;c.savings23={balance:1,rate:25}
 closeSavings65(c);assert.equal(c.cash,cash);assert.equal(r.summary.total,total);assert.equal(r.summary.after.cash,cash);assert.ok(!('deposit' in r.summary))
 assert.ok(!badges(c).some(b=>/Rodzinne wyjazdy|rezerwy/.test(b.id)))
})
