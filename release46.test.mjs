import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {rookie,sign,settle,resume,skip} from './career.mjs'
import {account} from './world.mjs'
import {offer46,double46,adverts46,day46} from './ads46.mjs'
import {giftDrink46} from './shop.mjs'
import {career35,players35} from './bot35.mjs'
const player=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;return c}
const play=(c,seed=5,more={})=>{c.seed=seed;const r={seed,score:[2,1],goals:2,assists:1,success:5,rating:8,passes:5,completedPasses:4,shots:4,onTarget:3,minutes:90,energyUsed:20,actions:[],timeline:[],...more};assert.ok(settle(c,r));return r}
test('only the wages of the match can be doubled, and only once',()=>{
  const c=player();c.salary=12;c.bonus=3;c.world.terms={assist:2,win:4,clean:9,streak:9}
  assert.equal(offer46(c),0,'nothing to double before a match')
  c.cash=100
  // A sponsor that pays after the match stays outside.
  const r=play(c),cash=c.cash,own=12+2*3+2+4
  assert.equal(offer46(c),own);assert.ok(cash-100>=own)
  assert.equal(double46(c,6),0,'another match');assert.equal(c.cash,cash)
  assert.equal(double46(c,5),own);assert.equal(c.cash,cash+own);assert.equal(r.pay46,own)
  assert.equal(account(c).ads,own);assert.equal(c.ads46,1)
  for(let i=0;i<3;i++)assert.equal(double46(c,5),0,'paid already')
  // The answer survives a restart of the app.
  const saved=JSON.parse(JSON.stringify(c));assert.equal(double46(saved,5),0);assert.equal(saved.cash,cash+own)
  resume(c);assert.equal(offer46(c),0)
})
test('a refusal costs nothing and a missed match offers nothing',()=>{
  const a=player(),b=player()
  play(a);play(b);b.report.took46=true
  assert.equal(a.cash,b.cash)
  const c=player();play(c);resume(c);c.event=false;c.story=undefined
  c.health={bans:{league:1}};if(c.stage==='hub'){skip(c);assert.equal(offer46(c),0)}
})
test('the page trusts one word only',async()=>{
  assert.equal(adverts46({}),null)
  const sent=[],answers=['earned','closed'],port={postMessage:m=>{sent.push(m);return m==='watch'?Promise.resolve(answers.shift()):Promise.reject(Error('no'))}}
  const a=adverts46({webkit:{messageHandlers:{reward:port}},navigator:{onLine:false}})
  assert.equal(a.online(),false);assert.equal(await a.watch(),'earned');assert.equal(await a.watch(),'closed');assert.equal(await a.options(),false)
  assert.deepEqual(sent,['watch','watch','options'])
  const broken=adverts46({webkit:{messageHandlers:{reward:{postMessage:()=>Promise.reject(Error('no bridge'))}}},navigator:{}})
  assert.equal(await broken.watch(),'none')
})
test('the free drink goes to the bag, one for a day of the calendar',()=>{
  const c=player(),n=c.shop?.stock||0;giftDrink46(c);assert.equal(c.shop.stock,n+1)
  assert.equal(day46(new Date(2027,0,5,23,59)),'2027-1-5');assert.notEqual(day46(new Date(2027,0,5,23,59)),day46(new Date(2027,0,6,0,1)))
})
// Section 32 of the specification: an advert after every match brings about 1.4–1.5
// times the income and no faster way to the top.
test('adverts bring comfort, not results',()=>{
  const income=x=>x.c.finances.slice(0,6).reduce((n,y)=>n+y.wages+y.awards+(y.other||0)+(y.fees||0),0)
  const run=watch=>career35({...players35.good,watch},6,2)
  const free=run(false),paid=run(true),extra=paid.c.finances.slice(0,6).reduce((n,y)=>n+(y.ads||0),0)
  assert.ok(paid.c.ads46>200);assert.ok(!free.c.ads46)
  const factor=1+extra/income(paid);assert.ok(factor>1.25&&factor<1.6,'income × '+factor)
  const top=x=>x.years.find(y=>y.tier===1)?.season||7
  assert.ok(Math.abs(top(free)-top(paid))<=1,[top(free),top(paid)].join())
})
test('the app: one rewarded advert, asked for by the player, without tracking',()=>{
  const swift=readFileSync('ios/Rewards.swift','utf8'),plist=readFileSync('ios/Info.plist','utf8'),page=readFileSync('hub.mjs','utf8')
  assert.match(swift,/maxAdContentRating = \.general/);assert.match(swift,/publisherPrivacyPersonalizationState = \.disabled/)
  assert.doesNotMatch(swift,/Interstitial|BannerView|AppOpenAd|ATTrackingManager/)
  assert.doesNotMatch(plist,/NSUserTrackingUsageDescription/);assert.match(plist,/GADApplicationIdentifier/)
  // The advert starts from three buttons and nowhere else: pay, drink, second training.
  assert.equal(page.match(/watch46\(\(\)=>/g).length,3);assert.equal(page.match(/adverts\.watch\(\)/g).length,1)
})
