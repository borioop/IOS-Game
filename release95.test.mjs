// v95: the legacy that pays back for good, a shop from the cheapest thing, limits of everything
// a shelf gives, morale that explains itself and a notice that leads to its medal.
import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,setup} from './career.mjs'
import {catalog,shopAction,shopPanel,shopRound,sponsorFee,bag85} from './shop.mjs'
import {legacy95,gain95,rows95,uses95,top83} from './legacy95.mjs'
import {train35,fade35,value35} from './growth35.mjs'
import {word95,gives95,track95,moves95} from './morale95.mjs'
import {notice65} from './notice65.mjs'
import {kin37} from './kin37.mjs'
import {badges,achievement} from './stories.mjs'
const start=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.season=16;c.cash=1e6;kin37(c);bag85(c);return c}
const report=(goals,score)=>({goals,assists:1,score,rating:7,shots:3,seed:5})
const legacy=c=>catalog(c).find(g=>g.title==='Dziedzictwo').rows

test('v95: every level of the legacy gives more, and its price buys something lasting',()=>{
 for(const [key,,,[main,each]] of legacy95)for(let n=1;n<=top83;n++){
  assert.equal(gain95({[key]:n},main)-gain95({[key]:n-1},main),each,key+' '+n)
  assert.notDeepEqual(rows95({[key]:n},key),rows95({[key]:n-1},key))
 }
 assert.equal(gain95({academy:40},'drill'),10,'a career from before the limit gets the most, not more')
 assert.equal(gain95(undefined,'drill'),0)
 assert.deepEqual(['cheer','squad','win','rest','loss'].map(k=>gain95(Object.fromEntries(legacy95.map(x=>[x[0],4])),k)),[0,0,0,0,0])
 assert.deepEqual(['cheer','squad','win','rest','loss'].map(k=>gain95(Object.fromEntries(legacy95.map(x=>[x[0],5])),k)),[1,1,1,2,2])
 assert.deepEqual(['cheer','squad','win','rest','loss'].map(k=>gain95(Object.fromEntries(legacy95.map(x=>[x[0],10])),k)),[2,2,2,4,4])
 assert.equal(uses95({}).length,11)
})
test('v95: the promises on the cards of the legacy are kept',()=>{
 // Training, ageing, injuries.
 const a=start(),b=start();b.shop.life.academy=10;a.ability[2]=b.ability[2]=40
 assert.ok(Math.abs(train35(b,2,3).points/train35(a,2,3).points-1.1)<.02)
 const old=life=>{const c=start();c.shop.life=life;c.age=36;c.played=40;c.lastTraining=[0,0,0,0,0].map(()=>28);c.ability=[80,80,80,80,80];fade35(c);return c.ability.map((v,i)=>80-value35(c,i))}
 old({}).forEach((x,i)=>assert.ok(x>0&&Math.abs(old({arena92:10})[i]/x-.6)<.02))
 const hurt=life=>{const c=start();c.shop.life=life;return setup(c).hurt49??1};assert.ok(Math.abs(hurt({hospital92:10})/hurt({})-.7)<1e-9)
 // Sponsors, graduates, energy, morale, team, fans.
 const s=start(),before=sponsorFee(s,10);s.shop.life.schools92=10;assert.ok(Math.abs(sponsorFee(s,10)/before-1.3)<.02)
 const play=(life,score)=>{const c=start();c.shop.life=life;c.energy=20;c.morale=50;c.ties=[50,50,50,50,50];const cash=c.cash;shopRound(c,report(2,score),100);return [c.cash-cash,c.energy-20,c.morale-50,c.ties[1]-50,c.ties[2]-50]}
 assert.deepEqual(play({},[2,0]),[0,0,0,0,0])
 assert.deepEqual(play({talent92:10},[2,0]),[20,0,0,2,0]);assert.deepEqual(play({foundation:10},[2,0]),[0,0,0,0,2])
 assert.deepEqual(play({schools92:10},[2,0]),[0,0,2,0,0]);assert.deepEqual(play({hospital92:10},[0,2]),[0,4,0,0,0]);assert.deepEqual(play({arena92:5},[0,2]),[0,0,2,0,0])
})
test('v95: the shop stands from the cheapest thing that can be bought',()=>{
 const c=start();c.ties=[60,60,60,60,60];c.highStar=8;c.goals=30
 for(const id of ['buyLifebike','buyLifephone','buyHirecoach','buyBoot3'])assert.ok(shopAction(c,id),id)
 for(const g of catalog(c)){
  if(g.title==='Sponsorzy')continue
  const free=g.rows.filter(r=>!r.lock&&!/^(Załóż|Zdejmij|Napraw)$/.test(r.action)).map(r=>r.price);assert.deepEqual(free,free.slice().sort((a,b)=>a-b),g.title)
  if(!['Napoje','Buty','Sztab'].includes(g.title)){
   const kinds=g.rows.map(r=>/^(Posiadasz|Podarowane|Najwyższy poziom)$/.test(r.lock)?3:r.lock.startsWith('Od sezonu')?2:r.lock?1:0);assert.deepEqual(kinds,kinds.slice().sort(),g.title)
  }
 }
})
test('v95: a shelf names the limit of everything lasting that it sells',()=>{
 const c=start();c.shop.life.phone=true
 const html=shopPanel(c),shelf=(from,to)=>html.slice(html.indexOf('<strong>'+from+'</strong>'),html.indexOf('<strong>'+to+'</strong>'))
 const style=html.split('<div class="shelf').find(x=>x.includes('<strong>Styl życia</strong>'))
 for(const name of ['Morale po wygranej','Morale po porażce','Kibice po wygranej','Drużyna po wygranej','Atrakcyjność dla sponsorów','Energia po meczu'])assert.match(style,new RegExp('<span>'+name+'</span> <b>\\+\\d+ / \\+\\d+'),name)
 assert.equal(legacy(c).length,6);for(const r of legacy(c)){assert.equal(r.facts[0][0],'Poziom');assert.equal(r.level95,0)}
})
test('v95: morale has a word, says what it does and remembers what moved it',()=>{
 assert.deepEqual([100,85,84,70,69,40,39,20,19,0].map(word95),['Znakomite','Znakomite','Dobre','Dobre','Stabilne','Stabilne','Słabe','Słabe','Bardzo słabe','Bardzo słabe'])
 assert.deepEqual(gives95({morale:55}).map(x=>x[1]),['+5,5 / 10 pkt','bez zmian','bez zmian']);assert.deepEqual(gives95({morale:100}).map(x=>x[1]),['+10,0 / 10 pkt','+10%','+2% energii']);assert.equal(gives95({morale:0})[1][1],'−10%')
 const c=start();c.world={};c.morale=60;c.log=['Dawny wpis'];track95(c);assert.deepEqual(moves95(c),[])
 c.morale=67;c.log.unshift('Wynajmij dom · Rodzina +11, Morale +7','x');c.log.unshift('Odznaki · Album · 60');track95(c);assert.deepEqual(moves95(c),[['Wynajmij dom','+7']])
 track95(c);assert.equal(moves95(c).length,1,'a save without a change adds nothing')
 c.stage='report';c.morale=64;c.report={seed:9,why47:[{i:c.ties.length+1,d:-3,t:'Porażka'},{i:0,d:2,t:'Trener'}]};track95(c);track95(c);assert.deepEqual(moves95(c),[['Porażka','−3'],['Wynajmij dom','+7']])
 c.stage='hub';for(let i=0;i<9;i++){c.morale--;c.log.unshift('Wpis '+i);track95(c)};assert.equal(c.mood95.list.length,4)
 const young=start();delete young.world;track95(young);assert.equal(young.mood95,undefined)
})
test('v95: a notice knows its medal and the medal can be found',()=>{
 const list=badges(start()).map(b=>({...b,won:true})),b=list[5],n=notice65(list,[b.title]);assert.equal(n.id,b.id)
 assert.ok(achievement(b).includes('data-medal="'+String(b.id).replaceAll('"','&quot;')+'"'));assert.ok(achievement({...b,won:false,secret:true}).includes('data-medal=""'),'a hidden medal does not give itself away')
})
