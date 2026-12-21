import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle} from './career.mjs'
import {styles30,activeStyle30,earnStyle30} from './character.mjs'
import {shopAction} from './shop.mjs'
import {negotiate} from './contracts.mjs'
import {badges} from './stories.mjs'
function player(i){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 c.character20={games:Array.from({length:3},()=>styles30.map((_,n)=>n===i?4:0))}
 return c
}
const win={seed:37,rating:8,score:[2,0],goals:1,shots:2,passes:3,completedPasses:3,assists:1,success:4,wonDuels:4,tackles:2,energyUsed:30,minutes:90}
for(const [i,s] of styles30.entries())test('style cap and single credit · '+s.name,()=>{
 const c=player(i)
 assert.equal(activeStyle30(c),s)
 c.world.tenure=12;c.shop={deals:{0:1}}
 const obj=typeof s.target==='number'?c.ties:c,key=s.target??'morale'
 obj[key]=99
 const r={...win,score:i===5?[2,2]:win.score}
 earnStyle30(c,r,s,false)
 assert.equal(obj[key],100)
 assert.equal(r.style30.delta,1)
 obj[key]=90
 earnStyle30(c,r,s,false)
 assert.equal(obj[key],90)
 assert.equal(c.style30[s.name],1)
})
test('rookie has no style and active leader earns a medal once across reload',()=>{
 assert.equal(activeStyle30(player(-1)),undefined)
 const c=player(0);c.seed=37
 assert.ok(settle(c,{...win}))
 const saved=JSON.parse(JSON.stringify(c))
 assert.equal(saved.report.style30.name,'Lider')
 assert.equal(saved.style30.Lider,1)
 assert.equal(settle(saved,{...win}),false)
 assert.ok(badges(saved).some(b=>b.title==='Premie za styl · Lider · 1'&&b.won))
})
test('styles affect access to brands and add a single-use negotiating card',()=>{
 for(const i of [0,6]){
  const c=player(i);c.ties[2]=24
  assert.equal(!!shopAction(c,'buyDeal0'),i===6)
 }
 const c=player(4);c.world.signedSR=0;c.ties[0]=80
 negotiate(c,'open')
 const cards=c.world.talk.cards
 const n=cards.findIndex(([title])=>title.startsWith('Lojalny'))
 assert.ok(n>=0)
 negotiate(c,'bid','bonus',n)
 assert.equal(cards[n],null)
})
