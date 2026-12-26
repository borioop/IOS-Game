import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,resume,reserveTraining,activity} from './career.mjs'
import {todo51} from './todo51.mjs'
import {spend37} from './kin37.mjs'
import {open50,close50} from './bond50.mjs'
import {negotiate} from './contracts.mjs'
const make=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;c.energy=100;return c}
const state=c=>Object.fromEntries(todo51(c).map(x=>[x.id,x.state]))
test('v51: the first screen lists what is left before the match and follows the real rules',()=>{
 const c=make();assert.deepEqual(state(c),{train:'open',ties:'open',life:'open'})
 const ties=()=>todo51(c).find(x=>x.id==='ties');assert.deepEqual(ties().cost,[12,15]);assert.equal(ties().go,'meal')
 assert.ok(reserveTraining(c,1));assert.equal(state(c).train,'done')
 const e=c.energy;activity(c,5);assert.equal(e-c.energy,12);assert.equal(state(c).ties,'open','the ring is still there');assert.deepEqual(ties().cost,[15]);assert.equal(ties().go,'ring')
 assert.ok(open50(c,1));close50(c,3);assert.equal(state(c).ties,'done')
 assert.ok(spend37(c,'family',0));assert.deepEqual(state(c),{train:'done',ties:'done',life:'done'})
 // After the match everything comes back.
 c.seed=7;assert.deepEqual(todo51(c),[]);settle(c,{seed:7,score:[1,0],goals:1,assists:0,rating:7,success:3,energyUsed:20,minutes:90,actions:[],timeline:[]})
 assert.deepEqual(todo51(c),[]);delete c.story;resume(c);c.event=false;c.energy=100
 assert.deepEqual(state(c),{train:'open',ties:'open',life:'open'})
})
test('v51: a thing out of reach says so, a thing without sense is not on the list',()=>{
 const c=make();c.energy=13;assert.deepEqual(state(c),{train:'tired',ties:'open',life:'open'});assert.deepEqual(todo51(c)[1].cost,[12]);c.energy=9;assert.equal(state(c).ties,'tired');c.energy=13
 assert.equal(reserveTraining(c,1),false);assert.equal(open50(c,1),false)
 c.energy=100;c.ties=[100,100,100,100,100];c.morale=100;assert.deepEqual(Object.keys(state(c)),['train','life'])
 c.event=true;assert.deepEqual(todo51(c),[]);assert.deepEqual(todo51(make()).map(x=>x.cost.join()),['18','12,15','0'])
})
test('v51: the contract is the fourth entry only when talks can really start',()=>{
 const c=make();c.ties[0]=60;assert.equal(state(c).contract,undefined,'no new star since the signature')
 c.world.signedSR=0;assert.equal(todo51(c)[3].id,'contract');assert.equal(state(c).contract,'open')
 c.ties[0]=54;assert.equal(state(c).contract,undefined,'the coach would take it badly')
 c.ties[0]=60;c.world.retry=c.played+2;assert.equal(state(c).contract,undefined);delete c.world.retry
 c.world.loan={};assert.equal(state(c).contract,undefined);delete c.world.loan
 const trust=c.ties[0];negotiate(c,'open');assert.ok(c.world.talk);assert.equal(c.ties[0],trust,'opening the talks costs nothing')
 c.ties[0]=20;assert.equal(state(c).contract,'open','talks under way can be finished')
 const k=c.world.talk.cards.findIndex(a=>a);negotiate(c,'bid','bonus',k);negotiate(c,'accept');assert.equal(state(c).contract,undefined,'signed')
})
test('v51: the privacy page tells what the adverts really do, in both languages',async()=>{
 const {policy51,legal51}=await import('./legal51.mjs'),{readFileSync}=await import('node:fs')
 const swift=readFileSync(new URL('ios/Rewards.swift',import.meta.url),'utf8')
 assert.ok(swift.includes('publisherPrivacyPersonalizationState = .disabled'),'the policy promises adverts without a profile')
 assert.ok(swift.includes('setPublisherFirstPartyIDEnabled(false)'),'the App Privacy answers say no tracking')
 const {publisher51,contact51}=await import('./legal51.mjs')
 for(const page of ['docs/prywatnosc/index.html','docs/en/privacy/index.html','appstore/privacy.html']){
  const s=readFileSync(new URL(page,import.meta.url),'utf8')
  assert.ok(s.includes(publisher51)&&s.includes(contact51),page+' says who answers for the data')
 }
 assert.ok(legal51().includes(publisher51)&&legal51().includes(contact51))
 assert.ok(!/ATTracking/.test(swift)&&/canRequestAds/.test(swift))
 assert.ok(readFileSync(new URL('assets/OFL.txt',import.meta.url),'utf8').includes('SIL OPEN FONT LICENSE'))
 for(const [name,text] of policy51)assert.ok(legal51().includes(name)&&legal51().includes(text))
})
