// v96: a lasting effect of the shop reaches its limit with the last thing that gives it.
import test from 'node:test'
import assert from 'node:assert/strict'
import {goods68,lasting94,most74,gain74,rest74,rest96,all96,part96,take96,walk96,show96,text68,floor96} from './goods68.mjs'
import {shopRound,shopPanel,shopAction,homeRest54,catalog} from './shop.mjs'
import {comfort54} from './risk54.mjs'
import {rookie,sign} from './career.mjs'
import {kin37} from './kin37.mjs'
const career=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=100;kin37(c);c.shop={...c.shop,life:{f96:0},pairs:c.shop?.pairs||{},deals:c.shop?.deals||{},staff:c.shop?.staff||{}};return c}
const everything=()=>{const l={f96:0,bike:true,flat:true,home:true,spa35:true,road:8,estate:8};for(const g of goods68)l[g[0]]=true;return l}
const value=(l,k)=>k==='rest'?rest74(l):gain74(l,k),most=k=>k==='rest'?comfort54:most74[k]
// A seeded shuffle, so a failing order can be repeated.
const shuffled=(list,seed)=>{const a=[...list];let s=seed;for(let i=a.length-1;i>0;i--){s=(s*1103515245+12345)%2147483648;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
test('v96: the limits stay and the last thing closes each of them',()=>{
 assert.equal(rest96.most,comfort54)
 const full=everything();for(const k of lasting94)assert.equal(value(full,k),most(k),k)
 // Without any one thing that gives the effect the limit is not there yet.
 for(const k of lasting94)for(const g of goods68.filter(g=>g[5][k])){const l={...full};delete l[g[0]];assert.ok(value(l,k)<most(k),k+' '+g[2])}
 for(const [key,was] of [['road',7],['estate',7],['spa35',false]]){const l={...full,[key]:was};assert.ok(rest74(l)<comfort54,key)}
})
test('v96: every purchase moves the number, in any order, and never down',()=>{
 for(let seed=1;seed<=12;seed++){
  const l={f96:0,bike:true,home:true},was=Object.fromEntries(lasting94.map(k=>[k,value(l,k)]))
  let weight=0
  for(const g of shuffled(goods68,seed)){
   l[g[0]]=true
   for(const k of lasting94){
    const now=value(l,k);assert.ok(now>=was[k],k);if(g[5][k])assert.ok(now>was[k]||now===most(k),k+' '+g[2]);else assert.equal(now,was[k],k+' '+g[2])
    was[k]=now
   }
   // Below nine tenths of the road nobody stands at a limit.
   for(const k of lasting94){const [wide,read]=walk96(l,k);if(wide<100){assert.ok(value(l,k)<most(k),k);assert.ok(read<100&&show96(value(l,k),most(k))!=='+'+most(k),k)}}
  }
 }
})
test('v96: the base of rest is what it was, and unpaid upkeep still takes houses and cars out',()=>{
 assert.equal(rest74({f96:0}),0);assert.equal(rest74({f96:0,bike:true}),2);assert.equal(rest74({f96:0,bike:true,home:true}),8);assert.equal(rest74({f96:0,bike:true,home:true,flat:true}),10)
 const l={f96:0,bike:true,flat:true,road:3,estate:2,ekspres:true};assert.ok(rest74(l)>rest74(l,true));assert.ok(rest74(l,true)>10)
 const c=career();Object.assign(c.shop.life,l);assert.equal(homeRest54(c),rest74(l));c.shop.arrears35=5;assert.equal(homeRest54(c),rest74(l,true))
})
test('v96: a career from before keeps its numbers until the new count passes them',()=>{
 // What a rich save of v95 had: the old sums, cut at the limits.
 const l={bike:true,flat:true,road:6,estate:3,spa35:true};for(const g of goods68.slice(0,150))l[g[0]]=true
 const old=k=>Math.min(most74[k],goods68.reduce((n,g)=>n+(l[g[0]]?g[5][k]||0:0),0))
 const before=Object.fromEntries(Object.keys(most74).map(k=>[k,old(k)]))
 assert.equal(rest74(l),16);assert.equal(l.f96.rest,16)
 for(const k of Object.keys(most74))assert.ok(gain74(l,k)>=before[k],k)
 const kept=JSON.stringify(l.f96)
 // Buying on never lowers anything, and the floor is not counted again from the new things.
 for(const g of goods68.slice(150)){l[g[0]]=true;for(const k of Object.keys(most74))assert.ok(gain74(l,k)>=before[k],k)}
 assert.equal(JSON.stringify(l.f96),kept);l.road=l.estate=8;for(const k of lasting94)assert.equal(value(l,k),most(k))
 // A save of a beginner: nothing to keep, so the mark is the short one, and it stays through a save.
 const young={bike:true,home:true};assert.equal(rest74(young),8);assert.equal(young.f96,0);assert.equal(JSON.parse(JSON.stringify(young)).f96,0)
 // A new career is marked from the first day: its purchases count the new way.
 const c=career();c.cash=1e9;c.season=30;c.world={};shopPanel(c);assert.equal(c.shop.life.f96,0)
})
test('v96: a match gives whole points and the remainder waits for the next match',()=>{
 const c=career();c.shop.life={f96:0,bike:true,flat:true,ekspres:true,motorowka:true,kamper:true,sauna:true,skuterWodny:true};c.log=[]
 const exact=rest74(c.shop.life);assert.ok(exact>10&&exact<11)
 let got=0;for(let i=0;i<1000;i++){c.energy=50;shopRound(c,{score:[1,1],goals:0,assists:0});got+=c.energy-50}
 assert.ok(Math.abs(got-1000*exact)<1.001,got+' '+exact);assert.ok((c.shop.c96?.rest||0)<1000)
 // The same with the team after a win: four points at most, and the sum over many wins is the number of the shelf.
 const d=career();d.shop.life={f96:0};for(const g of goods68.filter(g=>g[5].squad).slice(0,7))d.shop.life[g[0]]=true
 const squad=gain74(d.shop.life,'squad');let sum=0;d.log=[]
 for(let i=0;i<200;i++){d.ties=[50,50,50,0,50];d.morale=50;shopRound(d,{score:[2,0],goals:0,assists:0});sum+=d.ties[1]-50}
 assert.ok(Math.abs(sum-200*squad)<1.001,sum+' '+squad)
 // Nothing is taken twice: a full shelf leaves no remainder.
 const e=career();e.shop.life=everything();e.log=[];e.energy=0;shopRound(e,{score:[1,1],goals:0,assists:0});assert.equal(e.energy,16);assert.equal(e.shop.c96,undefined)
})
test('v96: a card says the share that the count uses, and the shelf says what the player has',()=>{
 for(const g of goods68)for(const k of lasting94)if(g[5][k]){
  assert.match(text68(g[5]),new RegExp(' · udział '+part96(k,g[5][k])+'%'),g[2])
  // The share on the card is the share of the road, to the nearest percent.
  assert.ok(Math.abs(part96(k,g[5][k])-100*g[5][k]/all96(k))<=.5||part96(k,g[5][k])===1)
 }
 assert.equal(show96(0),'+0');assert.equal(show96(.046),'+0,1');assert.equal(show96(10.46),'+10,5');assert.equal(show96(15.98,16),'+15,9');assert.equal(show96(16,16),'+16')
 const c=career();c.cash=1e9;c.season=30;c.world={};Object.assign(c.shop.life,{bike:true,flat:true})
 assert.ok(shopAction(c,'buyown68gory'));const html=shopPanel(c,['Nieruchomości'])
 assert.match(html,/Energia po meczu<\/span> <b>\+10 \/ \+16 <em>1%<\/em><\/b><i class="walk96" style="--n:0.77%"/)
 for(const id of ['buyown68stadnina','buyown68gokarty','buyTierestate0'])assert.ok(shopAction(c,id),id);assert.match(shopPanel(c,['Nieruchomości']),/Energia po meczu<\/span> <b>\+10,2 \/ \+16 <em>3%<\/em>/)
 assert.match(html,/Energia po meczu · udział 1%/);assert.doesNotMatch(html,/Energia po meczu \+\d/)
 // No card of the shelves promises a whole point that the match does not give.
 for(const g of catalog(c))for(const r of g.rows)for(const [when,what] of r.parts||[])if(when==='Na stałe'&&/^(Nieruchomości|Pojazdy|Zaplecze)$/.test(g.title)&&!/^buyLife/.test(r.id))assert.doesNotMatch(what,/Energia (po meczu )?\+\d/,r.name)
 // An old career at its limit sees the limit, ticked.
 const o=career();o.world={};o.season=30;o.shop.life={bike:true,flat:true,road:8};assert.match(shopPanel(o,['Pojazdy']),/use94 full95"><span>Energia po meczu<\/span> <b>\+16 \/ \+16 <em>100%/)
})
