import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,setup} from './career.mjs'
import {shopPanel,shopAction,shopSetup,shopRound} from './shop.mjs'
const player=()=>({...rookie('Jan','Napastnik',9),club:0,stage:'hub',salary:2,bonus:1,cash:100,energy:50})
const result={goals:0,score:[0,0]}
test('Price follows salary, pre-match use has a cap and halftime stock survives reload',()=>{
  let c=player()
  assert.ok(shopAction(c,'buyDrink0'))
  assert.equal(c.energy,70)
  assert.equal(c.cash,99.3)
  assert.equal(shopAction(c,'buyDrink1'),false)
  assert.ok(shopAction(c,'buyStock'))
  c=JSON.parse(JSON.stringify(c))
  assert.equal(shopSetup(c,setup(c)).inventory.drinks,1)
  shopRound(c,{...result,drinkUsed:true})
  assert.equal(shopSetup(c,setup(c)).inventory.drinks,0)
  assert.ok(shopAction(c,'buyDrink1'))
})
test('Specialist boots trade technique for speed, wear down and permit one repair',()=>{
  const c=player()
  const raw=setup(c).attrs
  assert.ok(shopAction(c,'buyBoot1'))
  const speed=()=>shopSetup(c,setup(c)).attrs.speed
  const full=speed()
  assert.ok(full>raw.speed)
  assert.ok(shopSetup(c,setup(c)).attrs.technique<raw.technique)
  for(let i=0;i<18;i++)shopRound(c,result)
  assert.ok(speed()<full && speed()>raw.speed)
  assert.ok(shopAction(c,'buyFix1'))
  assert.equal(shopAction(c,'buyFix1'),false)
  for(let i=0;i<12;i++)shopRound(c,result)
  assert.equal(speed(),raw.speed)
})
test('No overdraft, hidden offers, duplicate ownership or mid-game purchases',()=>{
  const c=player()
  c.cash=0
  assert.equal(shopAction(c,'buyBoot1'),false)
  assert.equal(shopAction(c,'buyDeal1'),false)
  assert.equal(shopAction(c,'buyDeal0'),true)
  c.cash=5
  assert.ok(shopAction(c,'buyLifephone'))
  assert.equal(shopAction(c,'buyLifephone'),false)
  assert.ok(shopAction(c,'buyDeal1'))
  c.seed=0
  assert.equal(shopAction(c,'buyBoot0'),false)
})
test('Sponsor retirement, expiring agent, wage premium and capped recovery',()=>{
  const c=player()
  for(const key of ['Deal0','Hireagent','Hirecoach','Lifehome'])assert.ok(shopAction(c,'buy'+key))
  const initial=c.cash
  for(let i=0;i<50;i++)shopRound(c,result)
  // Fifty wages with the agent and twenty matches with the sponsor.
  assert.equal(c.cash,initial+60)
  assert.equal(c.energy,100)
  assert.deepEqual(c.shop.deals,{})
  assert.deepEqual(c.shop.staff,{})
  assert.ok(shopAction(c,'buyDeal0'))
  for(let i=0;i<4;i++)shopRound(c,{goals:0,score:[0,1]})
  assert.deepEqual(c.shop.deals,{})
  assert.match(shopPanel(c),/buyDeal0/)
})
test('locker uses inventory once without charging the wallet',async()=>{
 const {drinkFromBag}=await import('./shop.mjs')
 const c={stage:'hub',energy:74,shop:{stock:2},cash:123,log:[]}
 assert.ok(drinkFromBag(c))
 assert.equal(drinkFromBag(c),false)
 assert.deepEqual([c.energy,c.shop.stock,c.cash],[94,1,123])
})
