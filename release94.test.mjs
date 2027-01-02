import test from 'node:test'
import assert from 'node:assert/strict'
import {goods68,lasting94,parts94,most74,gain74} from './goods68.mjs'
import {shopRound,shopPanel,homeRest54,owned94,have93,all93} from './shop.mjs'
import {comfort54} from './risk54.mjs'
import {badges} from './stories.mjs'
import {rookie,sign} from './career.mjs'
import {kin37} from './kin37.mjs'
import {create,act,update} from './game.mjs'
const styleCareer=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=100;kin37(c);c.shop={...c.shop,life:{},pairs:c.shop?.pairs||{},deals:c.shop?.deals||{},staff:c.shop?.staff||{}};return c}
const lasts=g=>lasting94.some(k=>g[5][k])
test('v94: every house and car gives something for good, gifts never do',()=>{
 for(const g of goods68){
  if(['road','estate'].includes(g[1]))assert.ok(lasts(g),g[2])
  if(g[1]!=='gift'&&g[3]>=1000)assert.ok(lasts(g),g[2])
  if(g[1]==='gift')assert.ok(!lasts(g),g[2])
  assert.deepEqual(parts94(g[5]).map(p=>p[0]).includes('Na stałe'),lasts(g))
 }
})
test('v94: a flat and further houses add up towards the limit (v96: the last thing closes it)',()=>{
 const c=styleCareer();c.shop.life={flat:true};assert.equal(homeRest54(c),8)
 for(const g of goods68.filter(g=>g[1]==='estate'&&g[5].rest))c.shop.life[g[0]]=true
 assert.ok(homeRest54(c)>9&&homeRest54(c)<comfort54);assert.equal(comfort54,16)
})
test('v94: the medals count everything of a shelf, also what was bought earlier',()=>{
 const c=styleCareer(),won=(name,n)=>badges(c).find(b=>b.id===name+'-'+n)?.won
 c.shop.life={flat:true};for(const g of goods68.filter(g=>g[1]==='estate').slice(0,5))c.shop.life[g[0]]=true
 assert.equal(owned94(c,'estate'),6);assert.ok(won('Nieruchomości',6));assert.ok(!won('Nieruchomości',8));assert.ok(won('Pierwszy zakup',1))
 assert.ok(!won('Pojazdy',1));c.shop.life.bike=true;assert.ok(won('Pojazdy',1))
 for(const g of goods68)c.shop.life[g[0]]=true
 for(const [name,n] of [['Pojazdy',40],['Nieruchomości',40],['Kolekcja osobista',40],['Garderoba',40],['Dla bliskich',40],['Własne zaplecze',40]])assert.ok(won(name,n),name)
 assert.ok(have93(c)<all93(c));const style=()=>badges(c).find(b=>b.title==='Cały styl życia').won
 assert.ok(!style())
})
test('v94: the team and the fans feel it after a win, within the limits',()=>{
 const c=styleCareer();for(const g of goods68)c.shop.life[g[0]]=true
 for(const [k,most] of Object.entries(most74))assert.equal(gain74(c.shop.life,k),most,k)
 c.ties=[50,50,50,0,50];c.morale=50;c.log=[];const d=structuredClone(c);d.shop.life={}
 for(const x of [c,d])shopRound(x,{score:[2,0],goals:0,assists:0})
 assert.equal(c.ties[1]-d.ties[1],most74.squad);assert.ok(c.ties[2]-d.ties[2]>=most74.cheer);assert.ok(c.morale>d.morale)
})
test('v94: a card says what is for good and what comes at once',()=>{
 const c=styleCareer();c.season=30;const html=shopPanel(c,['Nieruchomości'])
 assert.match(html,/part94 on"><b>Na stałe/);assert.match(html,/<b>Od razu/);assert.match(html,/use94/)
})
test('v94: a penalty is shown as eleven metres, whatever corner it goes into',()=>{
 let goals=0
 for(const angle of [-.28,-.2,-.1,0,.1,.2,.28])for(const power of [.5,.65,.8]){
  const s=create(8);act(s,{kind:'shot',angle,power,lift:.1})
  for(let i=0;i<400&&s.phase!=='goal'&&!s.goalTime;i++)update(s,1/60)
  if(s.score[0]){goals++;assert.equal(s.strike24.distance,11)}
 }
 assert.ok(goals>2,'goals '+goals)
})
