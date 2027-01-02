import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {rookie,sign,settle,resume,skip} from './career.mjs'
import {account} from './world.mjs'
import {offer46,double46,adverts46,due67,count67,every67} from './ads46.mjs'
import {career35,players35} from './bot35.mjs'
const player=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;return c}
const play=(c,seed=5,more={})=>{c.seed=seed;const r={seed,score:[2,1],goals:2,assists:1,success:5,rating:8,passes:5,completedPasses:4,shots:4,onTarget:3,minutes:90,energyUsed:20,actions:[],timeline:[],...more};assert.ok(settle(c,r));return r}
test('the whole pay of the match is doubled, and only once',()=>{
  const c=player();c.salary=12;c.bonus=3;c.world.terms={assist:2,win:4,clean:9,streak:9}
  assert.equal(offer46(c),0,'nothing to double before a match')
  c.cash=100
  const r=play(c),cash=c.cash,own=offer46(c)
  // v65: everything the pay screen adds up: wages, bonuses, sponsors, prizes and the task of the day.
  assert.equal(own,Math.round((r.summary.total+(r.day58?.cash||0))*100)/100);assert.equal(own,Math.round((cash-100)*100)/100);assert.ok(own>=12+2*3+2+4)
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
// v65, the owner's decision: an advert doubles everything a match paid. It still buys
// no faster way to the top.
test('adverts bring comfort, not results',()=>{
  const income=x=>x.c.finances.slice(0,6).reduce((n,y)=>n+y.wages+y.awards+(y.other||0)+(y.fees||0),0)
  const run=(watch,start=2)=>career35({...players35.good,watch},6,start)
  const free=run(false),paid=run(true),extra=paid.c.finances.slice(0,6).reduce((n,y)=>n+(y.ads||0),0)
  assert.ok(paid.c.ads46>200);assert.ok(!free.c.ads46)
  const factor=1+extra/income(paid);assert.ok(factor>1.6&&factor<=2.01,'income × '+factor)
  const top=x=>x.years.find(y=>y.tier===1)?.season||7
  // One career is luck (the same player goes up in season 4 or 6), so several careers are weighed together:
  // over seeds 2–25 the first top league came in season 3.83 with adverts and 3.96 without (v96, with the cups
  // of the Americas; four careers alone can differ by a whole season either way, so six spread ones are weighed).
  const pairs=[[free,paid],...[5,8,11,14,17].map(n=>[run(false,n),run(true,n)])].map(p=>p.map(top)),mean=i=>pairs.reduce((n,p)=>n+p[i],0)/pairs.length
  // v96: the state championships of Brazil draw from the same dice, so each pair runs another course; six pairs
  // can differ by up to a season (open point: in this run the pairs with adverts were earlier in five of six).
  assert.ok(Math.abs(mean(0)-mean(1))<=1,pairs.join(' | '))
})
test('the app: a rewarded advert asked for by the player, a short one between matches, no tracking',()=>{
  const swift=readFileSync('ios/Rewards.swift','utf8'),plist=readFileSync('ios/Info.plist','utf8'),page=readFileSync('hub.mjs','utf8')
  assert.match(swift,/maxAdContentRating = \.general/);assert.match(swift,/publisherPrivacyPersonalizationState = \.disabled/)
  assert.doesNotMatch(swift,/BannerView|AppOpenAd|ATTrackingManager/)
  assert.doesNotMatch(plist,/NSUserTrackingUsageDescription/);assert.match(plist,/GADApplicationIdentifier/)
  // The advert starts from three buttons and nowhere else: pay, second training and,
  // since v85, a drink for a player with neither energy nor money for one.
  assert.equal(page.match(/watch46\(\(\)=>/g).length,3);assert.equal(page.match(/adverts\.watch\(\)/g).length,1)
})
// v67, the owner's decision: a short advert once in five matches, from the second season.
test('the advert between matches: not in the first season, every fifth match, never right after a rewarded one',()=>{
  const run=(season,played,pay=()=>false)=>{const c={stage:'report',season},shown=[]
    for(let i=1;i<=played;i++){c.report={seed:i,...(pay(i)?{pay46:10}:{})}
      if(due67(c)){shown.push(i);c.rest67=-1}
      count67(c)}
    return shown.join()}
  assert.equal(every67,5);assert.equal(run(1,30),'');assert.equal(run(2,21),'5,10,15,20')
  assert.equal(run(2,12,i=>i===5),'6,11');assert.equal(run(2,12,()=>true),'6,12')
  // A match watched from the stands does not count.
  const c={stage:'report',season:3,rest67:4,report:{seed:1,skipped:true}};assert.equal(due67(c),false);count67(c);assert.equal(c.rest67,4)
  // No advert at hand: the next match asks again.
  c.report={seed:2};assert.equal(due67(c),true);count67(c);assert.equal(c.rest67,5);assert.equal(due67(c),true)
})
