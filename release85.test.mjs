// v85: a drink for an advert when there is neither energy nor money, no photo sessions,
// the trust from the mini-game only, the contract as text under one photo.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {rookie,sign,activity} from './career.mjs'
import {catalog,shopAction,shopPanel,shopRound,drink85} from './shop.mjs'
import {dry85,sip85,thirst85} from './ads46.mjs'
import {todo51,wait62} from './todo51.mjs'
import {cost50,shut50} from './bond50.mjs'
import {script49} from './script49.mjs'
import {say44,set44} from './lang44.mjs'
const make=(o={})=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;c.energy=20;c.cash=0;return Object.assign(c,o)}
const hub=readFileSync(new URL('hub.mjs',import.meta.url),'utf8')
test('v85: the drink for an advert is there only without energy and without money for one',()=>{
 assert.ok(dry85(make()))
 assert.ok(!dry85(make({energy:thirst85})),'enough energy');assert.ok(dry85(make({energy:thirst85-1})))
 const c=make();c.cash=drink85(c);assert.ok(!dry85(c),'can pay for the cheapest one');assert.ok(shopAction(c,'buyDrink0'));assert.ok(!dry85(c),'the drink of this match is gone')
 const s=make();s.shop={...s.shop,stock:2};assert.ok(!dry85(s),'has a bottle at home')
 for(const o of [{stage:'report'},{event:true},{seed:5}])assert.ok(!dry85(make(o)),Object.keys(o)[0])
})
test('v85: it is one sports drink before a match and the next one only after it',()=>{
 const c=make();assert.ok(sip85(c));assert.equal(c.energy,40);assert.equal(c.cash,0)
 assert.ok(!dry85(c));assert.equal(sip85(c),false);assert.equal(c.energy,40)
 shopRound(c,{score:[1,0],goals:0,assists:0});c.energy=10;c.cash=0;assert.ok(dry85(c),'the next match, the next chance')
 const again=JSON.parse(JSON.stringify(make()));sip85(again);assert.ok(!dry85(JSON.parse(JSON.stringify(again))),'reloading gives no second one')
})
test('v85: no photo sessions: not in the shop, not on the first screen, not in the texts',()=>{
 const c=make({cash:1e6,energy:100});c.ties=[80,80,95,50,95];c.played=60
 assert.ok(shopAction(c,'buyDeal0'));assert.equal(c.shop.deals[0],20)
 const ids=catalog(c).flatMap(g=>g.rows).map(r=>r.id);assert.ok(!ids.some(i=>/Shoot/.test(i)));assert.ok(!wait62(c).some(x=>x.id==='shoot'))
 const energy=c.energy,cash=c.cash;assert.equal(shopAction(c,'buyShoot0'),false);assert.deepEqual([c.energy,c.cash],[energy,cash])
 assert.doesNotMatch(shopPanel(c),/[Ss]esj[aęi] (zdj|spons)|undefined|NaN/)
 assert.equal(readdirSync(new URL('assets',import.meta.url)).filter(f=>/^a36-sesja/.test(f)).length,0)
 const old=script49.find(e=>e.key==='zdjecia');assert.ok(old,'its place in the list stays for old saves');assert.equal(old.when({c}),false)
 // A save with a session behind it still plays on.
 c.shop.shoots48={0:1};shopRound(c,{score:[1,0],goals:0,assists:0});assert.equal(c.shop.deals[0],19)
})
test('v85: trust comes from the mini-game, one chance before every match',()=>{
 const c=make({energy:100}),ties=todo51(c).filter(x=>x.id==='ties');assert.equal(ties.length,1);assert.deepEqual(ties[0].cost,[15]);assert.equal(ties[0].go,'ring')
 assert.equal(cost50(c),15);assert.ok(!shut50(c,0))
 const before=JSON.stringify(c);activity(c,5);assert.equal(JSON.stringify(c),before)
 assert.doesNotMatch(hub,/data-id="social"|btn\('social'/);assert.equal(hub.match(/<article class="way64/g).length,1)
})
test('v85: the contract and the talks have one photo each, on the very top',()=>{
 const page=hub.slice(hub.indexOf('function contractPage(){'),hub.indexOf('function visual('))
 assert.equal(page.match(/panorama\(/g).length,1);assert.doesNotMatch(page,/art36\(|visual\(/)
})
test('v85: the new texts are in all nine languages',()=>{
 const list=['Jedna okazja przed każdym meczem.','Brak reklamy','Podania w kole za 10% energii','Kibice +1 po wygranej','Za reklamę','Umowa dłuższa o sezon','Jednorazowo','Prośba o transfer bez kary']
 try{for(const l of ['en','de','es','pt','fr','it','nl','tr','id']){set44(l,'EUR');for(const t of list)assert.notEqual(say44(t),t,l+' '+t)}}finally{set44('pl','PLN')}
})
