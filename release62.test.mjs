import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {rookie,sign,setup,trainingKey,reserveTraining,activity} from './career.mjs'
import {extra62,open62} from './ads46.mjs'
import {value35} from './growth35.mjs'
import {selection,overall,call62,upcoming} from './world.mjs'
import {todo51,wait62} from './todo51.mjs'
import {catalog,picture,shopAction,shopRound} from './shop.mjs'
import {visited62,hour62,nudges57} from './nudge57.mjs'
import {outfit53,own62} from './real53.mjs'
import {carry33} from './physics.mjs'
import {build,setupOf,KINDS} from './scenarios.mjs'
import {career35,players35} from './bot35.mjs'
import {careerPage} from './bundle.mjs'
import {leagues} from './season26.mjs'
const file=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const make=(role='Napastnik')=>{const c=Object.assign(rookie('Jan Lis',role,9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=100;return c}
const rich=()=>{const c=make();c.cash=90000;c.salary=10;c.shop={wear:0,pairs:{},life:{},staff:{},deals:{}};return c}

test('v62: a second training opens once a round, costs the same energy and gives half',()=>{
  const c=make(),n=1;c.ability.fill(40);c.grow35=[0,0,0,0,0]
  assert.equal(extra62(c),false,'the usual training comes first');assert.equal(open62(c),false)
  const go=()=>{const v=value35(c,n),e=c.energy;assert.ok(reserveTraining(c,n));activity(c,n,3,true);assert.equal(e-c.energy,18);return value35(c,n)-v}
  const first=go();assert.equal(reserveTraining(c,n),false)
  assert.ok(extra62(c));assert.ok(open62(c));assert.equal(c.ads46,1)
  const second=go();assert.ok(Math.abs(second-first/2)<.02,first+' / '+second)
  assert.equal(extra62(c),false);assert.equal(open62(c),false);assert.equal(reserveTraining(c,n),false)
  // The answer survives a restart, and the next round starts from the beginning.
  assert.equal(open62(JSON.parse(JSON.stringify(c))),false)
  c.week++;assert.notEqual(c.extra62,trainingKey(c));assert.equal(extra62(c),false,'first the usual one')
})

test('v62: the player never trains alone',()=>{
  const page=file('hub.mjs')+file('career.mjs')+file('career48.mjs')
  assert.doesNotMatch(page,/focusRound48|focusCost48|Plan tygodnia/)
  const c=make();c.focus48=2;const before=JSON.stringify(c.ability);setup(c);assert.equal(JSON.stringify(c.ability),before)
})

test('v62: everything that waits is on the first screen, and only while its button works',()=>{
  const ids=c=>wait62(c).map(x=>x.id),c=rich();c.ties[2]=0
  assert.deepEqual(ids(c),[],'no brand asks a player nobody likes')
  c.ties[2]=100;assert.ok(ids(c).includes('sponsor'))
  const row=x=>catalog(c).flatMap(g=>g.rows).find(r=>r.id===x.at)
  for(const x of wait62(c).filter(x=>x.at))assert.ok(row(x)&&(x.state==='tired'||!row(x).lock),x.id)
  assert.ok(shopAction(c,wait62(c).find(x=>x.id==='sponsor').at));assert.ok(ids(c).includes('shoot'))
  c.energy=20;assert.equal(wait62(c).find(x=>x.id==='shoot').state,'tired');c.energy=100
  assert.ok(shopAction(c,wait62(c).find(x=>x.id==='shoot').at));assert.ok(!ids(c).includes('shoot'))
  // Boots: a repair near the end, a word when they are gone, silence after a new pair.
  assert.ok(shopAction(c,'buyBoot1'));assert.ok(!ids(c).includes('boots'));c.shop.pairs[1].left=2
  assert.equal(wait62(c).find(x=>x.id==='boots').note,'Napraw');c.shop.pairs[1].left=1;c.report={}
  const after={score:[1,0],goals:0,assists:0};shopRound(c,after);assert.equal(c.shop.wear,0);assert.equal(wait62(c).find(x=>x.id==='boots').note,'Zużyte')
  assert.ok(shopAction(c,'buyBoot1'));assert.ok(!ids(c).includes('boots'))
  // Staff: only somebody who has worked for the player and left.
  assert.ok(!ids(c).includes('staff'));assert.ok(shopAction(c,'buyHirephysio'));c.shop.staff.physio=1;shopRound(c,after)
  assert.ok(ids(c).includes('staff'));assert.ok(shopAction(c,'buyHirephysio'));assert.ok(!ids(c).includes('staff'))
  c.shop.arrears35=3;assert.ok(ids(c).includes('bill'));c.cash=0;assert.ok(!ids(c).includes('bill'));c.cash=90000
  assert.ok(shopAction(c,'buyArrears'));assert.ok(!ids(c).includes('bill'))
  c.health={bans:{},yellow:0,injury:'Uraz mięśnia',until:upcoming(c).date+60};assert.ok(ids(c).includes('rehab'));c.health.rehab22=true;assert.ok(!ids(c).includes('rehab'))
  c.event=true;assert.deepEqual(wait62(c),[]);assert.deepEqual(todo51(c),[])
})

test('v62: every photo session and every rank of the staff has a photo of its own',()=>{
  for(const star of [0,4,7]){
    const c=rich();c.ties[2]=100;c.highStar=star;c.shop.life={phone:true,wear:6,foundation:5,personal:5,durability:50}
    for(let i=0;i<4;i++)assert.ok(shopAction(c,'buyDeal'+i))
    const seen=new Map()
    for(const r of catalog(c).flatMap(g=>g.rows).filter(r=>/^buy(Shoot|Deal|Hire)/.test(r.id))){
      const p=picture(r.id,r.name);assert.ok(!seen.has(p),r.name+' = '+seen.get(p));seen.set(p,r.name)
    }
  }
  assert.equal(readdirSync(new URL('assets',import.meta.url)).filter(f=>/^a36-sesja-/.test(f)).length,16)
})

test('v62: the reminder comes at the usual hour of this player, counted on this phone only',()=>{
  const at=(d,h,m=0)=>new Date(2027,0,d,h,m)
  assert.equal(hour62(),18*60+12);assert.equal(hour62([]),18*60+12)
  let v;for(let d=1;d<=14;d++)v=visited62(v,at(d,20,d))
  assert.equal(v.length,10);assert.equal(hour62(v),20*60+10)
  assert.equal(visited62(v,at(14,20,40)),v,'the same visit counts once')
  let night;for(let d=1;d<5;d++)night=visited62(night,at(d,2));assert.equal(hour62(night),570)
  const c=career35(players35.good,1,1).c;Object.assign(c,{event:false,stage:'hub'});delete c.seed
  for(const n of nudges57(c,at(5,21),v)){const d=new Date(+at(5,21)+n.after*1000);assert.equal(d.getHours()*60+d.getMinutes(),1210)}
  assert.doesNotMatch(file('nudge57.mjs'),/fetch|postMessage/)
})

test('v62: the length of the pass decides which style bar helps',()=>{
  const c=make('Pomocnik');c.style47={short:300,long:0};const cfg=setup(c)
  const s=build(setupOf(KINDS.findIndex(k=>!k.restart),3),77,[0,0]);Object.assign(s,{index:0,minute:30,matchSeed:1,restart:null});s.ball.x=0;s.ball.y=60
  outfit53(s,cfg,{})
  const power=metres=>{let p=0;while(p<1&&carry33(p,s.skill,s.fatigue)<metres)p+=.01;return p}
  own62(s,power(9));const near=s.attrs.passing;own62(s,power(30));const far=s.attrs.passing;own62(s,power(9))
  assert.ok(Math.abs(near-far-.05)<1e-9,near+' '+far);assert.equal(s.attrs.passing,near,'nothing adds up')
})

test('v62: one number of the level, also for the national team',()=>{
  const c=career35(players35.good,3,1).c;c.event=false
  c.world.divisions.forEach(ids=>ids.splice(0,ids.length,...ids.filter(i=>i!==c.world.me)));c.world.divisions[leagues.findIndex(l=>l[2]===1)].push(c.world.me)
  c.history=[];c.ability.fill(call62-5);c.grow35=[0,0,0,0,0]
  assert.equal(selection(c),'Brakuje '+Math.ceil(call62-overall(c))+' OVR')
  c.ability.fill(call62+5);assert.doesNotMatch(selection(c)||'',/OVR|reputacj/)
  const html=careerPage('""')
  for(const f of ['hub.mjs','sense50.mjs','world.mjs'])assert.doesNotMatch(file(f).replace(/^\s*\/\/.*$/gm,''),/Reputacj|reputacji/,f)
  assert.ok(html.length>1e6)
})

test('v62: the pay waits for a choice and nothing else opens the way',()=>{
  const hub=file('hub.mjs')
  assert.match(hub,/\(id==='resultOK'\|\|id==='continue'\)&&pay62\(\)\)return/)
  assert.doesNotMatch(hub,/why47Panel|Skąd te zmiany|pinMedal|showcase\(|Wybierz medale/)
  assert.doesNotMatch(file('hub.template'),/\.why47|\.display20|pips58/)
})
test('v62: a save with half a shop opens the first screen and the shop',()=>{
  for(const shop of [undefined,{},{life:{personal:2}},{life:{},deals:{}},{wear:1}]){
    const c=make();if(shop)c.shop=shop;else delete c.shop
    assert.ok(Array.isArray(wait62(c)));assert.ok(catalog(c).length>5)
  }
})
