import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,resume,reserveTraining,activity} from './career.mjs'
import {todo51} from './todo51.mjs'
import {spend37} from './kin37.mjs'
import {open50,close50} from './bond50.mjs'
const make=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;c.energy=100;return c}
const state=c=>Object.fromEntries(todo51(c).map(x=>[x.id,x.state]))
test('v51: the first screen lists what is left before the match and follows the real rules',()=>{
 const c=make();assert.deepEqual(state(c),{train:'open',meal:'open',ring:'open',life:'open'})
 assert.ok(reserveTraining(c,1));assert.equal(state(c).train,'done')
 const e=c.energy;activity(c,5);assert.equal(state(c).meal,'done');assert.equal(e-c.energy,12)
 assert.ok(open50(c,1));close50(c,3);assert.equal(state(c).ring,'done')
 assert.ok(spend37(c,'family',0));assert.deepEqual(state(c),{train:'done',meal:'done',ring:'done',life:'done'})
 // After the match everything comes back.
 c.seed=7;assert.deepEqual(todo51(c),[]);settle(c,{seed:7,score:[1,0],goals:1,assists:0,rating:7,success:3,energyUsed:20,minutes:90,actions:[],timeline:[]})
 assert.deepEqual(todo51(c),[]);delete c.story;resume(c);c.event=false;c.energy=100
 assert.deepEqual(state(c),{train:'open',meal:'open',ring:'open',life:'open'})
})
test('v51: a thing out of reach says so, a thing without sense is not on the list',()=>{
 const c=make();c.energy=13;assert.deepEqual(state(c),{train:'tired',meal:'open',ring:'tired',life:'open'})
 assert.equal(reserveTraining(c,1),false);assert.equal(open50(c,1),false)
 c.energy=100;c.ties=[100,100,100,100,100];c.morale=100;assert.deepEqual(Object.keys(state(c)),['train','life'])
 c.event=true;assert.deepEqual(todo51(c),[]);assert.deepEqual(todo51(make()).map(x=>x.cost),[18,12,15,0])
})
test('v51: the privacy page tells what the adverts really do, in both languages',async()=>{
 const {policy51,legal51}=await import('./legal51.mjs'),{readFileSync}=await import('node:fs')
 const swift=readFileSync(new URL('ios/Rewards.swift',import.meta.url),'utf8')
 assert.ok(swift.includes('publisherPrivacyPersonalizationState = .disabled'),'the policy promises adverts without a profile')
 assert.ok(!/ATTracking/.test(swift)&&/canRequestAds/.test(swift))
 assert.ok(readFileSync(new URL('assets/OFL.txt',import.meta.url),'utf8').includes('SIL OPEN FONT LICENSE'))
 for(const [name,text] of policy51)assert.ok(legal51().includes(name)&&legal51().includes(text))
})
