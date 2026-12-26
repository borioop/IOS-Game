// v55: events that do not repeat, marks to beat, the rest of Appendix B.
import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,resume,absent,skip} from './career.mjs'
import {script49} from './script49.mjs'
import {first49,look49,pick49,choose49,ask49,lines49,mods49,fill49,scene49,state49} from './events49.mjs'
import {fate55,marks55,season55,clubMark55,leagueMark55,round55,refuse55} from './record55.mjs'
import {badges,stories,chooseStory} from './stories.mjs'
import {upcoming,division,standings,team} from './world.mjs'
import {character,rememberChoice,rememberGame} from './character.mjs'
import {form55,age55} from './count55.mjs'
import {tell55,times55,fresh55} from './repeat55.mjs'
import {chains37,pick37,resolve37,kin37} from './kin37.mjs'
import {leagues} from './season26.mjs'
const make=(o={},role='Napastnik')=>{const c=Object.assign(rookie('Jan Lis',role,9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;return Object.assign(c,o)}
const play=(c,o={})=>{c.seed??=4+c.played;const r={seed:c.seed,score:[1,1],goals:1,assists:0,success:4,attempts:6,rating:7.4,passes:4,completedPasses:3,shots:2,onTarget:1,wonDuels:0,duels:0,minutes:90,energyUsed:20,actions:[],timeline:[],workRate:'medium',...o};settle(c,r);return r}
const next=c=>{if(c.stage!=='hub'){delete c.story;resume(c)}}
const key=k=>script49.findIndex(e=>e.key===k)
const ask=(c,k,r=c.report||{seed:1,score:[1,0]})=>{c.story=ask49(c,r,key(k));return scene49(c.story)}
const won=(c,title)=>badges(c).find(b=>b.title===title)?.won
test('Polish numbers and ages take the right form',()=>{
 for(const [n,t] of [[1,'gol'],[2,'gole'],[4,'gole'],[5,'goli'],[12,'goli'],[22,'gole'],[112,'goli']])assert.equal(form55(n,'gol','gole','goli'),t,n+'')
 assert.equal(age55(22),'22 lata');assert.equal(age55(16),'16 lat')
})
test('an event never comes twice in a season and at most four times in a career',()=>{
 const c=make({age:22});c.world.tenure=30
 for(const [i,e] of script49.entries()){
  if(e.mode==='follow'||/!/.test(e.mode))continue
  state49(c).book={[e.key]:{season:c.season,played:-99,index:0,n:1}}
  c.ev49.at=c.ev49.fast=c.ev49.calm=-99
  for(let k=0;k<2;k++){const got=pick49(c,{seed:k,score:[1,0],goals:1,actions:[],timeline:[]},k>0);assert.notEqual(got,first49+i,e.key)}
 }
 // The book of the other families.
 for(let s=1;s<9;s++){if(fresh55(c,'x')){tell55(c,'x');assert.equal(fresh55(c,'x'),false)}c.season++}
 assert.equal(times55(c,'x'),4)
})
test('a chapter of family life opens less and less often',()=>{
 const c=make({age:20}),k=kin37(c),seasons=[]
 c.report={seed:1,score:[1,0]}
 for(c.season=1;c.season<=20;c.season++){
  c.played+=40;c.world.end=true
  // Only the summer may ask here.
  for(const x of Object.keys(chains37))if(x!=='wakacje')k.book[x]={path:[],mark:'x',season:99,n:9}
  const id=pick37(c,{score:[1,0]})
  if(id&&chains37[Object.keys(chains37)[Math.floor((id-5000)/10)]].title==='Przerwa letnia'){seasons.push(c.season);c.story=id;resolve37(c,0);delete k.book.wakacje.next;delete c.story}
 }
 assert.ok(seasons.length>=5&&seasons.length<=8,seasons+'')
 const gaps=seasons.slice(1).map((s,i)=>s-seasons[i]);assert.ok(gaps.every((g,i)=>!i||g>=gaps[i-1]),gaps+'')
})
test('the fifteen new events ask real things and every answer works',()=>{
 const fresh=script49.slice(162);assert.equal(fresh.length,15);assert.equal(new Set(script49.map(e=>e.key)).size,script49.length)
 const c=make({age:24,cash:500});play(c)
 for(const e of fresh)for(let i=0;i<e.answers.length;i++){
  const x=structuredClone(c);ask(x,e.key);x.ev49.ins={...x.ev49.ins,gwiazda:'Adam Lis',cel:'awans',rekord:'31 goli',lata:'rok',gracz:'Piotr Wilk',klub:'Port Gdynia'}
  assert.doesNotMatch(fill49(x,e.q),/\{|undefined/);assert.ok(lines49(x,e.answers[i]).length)
  assert.equal(choose49(x,i),true,e.key+i);assert.equal(x.number,c.number);for(const v of [...x.ties,x.morale,x.energy])assert.ok(v>=0&&v<=100)
 }
})
test('the envelope: reporting counts, silence brings the phone call',()=>{
 const c=make({age:24,cash:500});play(c)
 const a=structuredClone(c);ask(a,'nieznajomy');choose49(a,0);assert.ok(won(a,'Zgłoszona próba ustawienia meczu'));assert.equal(a.ev49.next.length,0)
 const b=structuredClone(c);ask(b,'nieznajomy');choose49(b,1);assert.equal(b.ev49.next[0].key,'szantaz')
 b.played+=5;assert.equal(pick49(b,b.report,true),first49+key('szantaz'))
 const caught=[];for(let s=0;s<40;s++){const x=structuredClone(c);x.report.seed=s*7919;ask(x,'nieznajomy',x.report);choose49(x,2);caught.push(!!x.ev49.off?.ban);assert.equal(!!x.ev49.next.length,!x.ev49.off?.ban)}
 const n=caught.filter(Boolean).length;assert.ok(n>24&&n<40,n+'')
 const s9=make();s9.arcs21={9:{path:[{j:0,index:0,season:1,played:1}],trust:50,season:1}};assert.ok(won(s9,'Zgłoszona próba ustawienia meczu'))
})
test('what an answer says is what it does',()=>{
 const c=make({age:24,cash:500});play(c);c.salary=3
 const x=structuredClone(c);x.ties[0]=90;const i=script49.findIndex(e=>e.answers.some(a=>a.act?.[0]==='raise')),j=script49[i].answers.findIndex(a=>a.act?.[0]==='raise')
 assert.match(lines49(x,script49[i].answers[j]).map(l=>l[1]).join(),/Pensja \+100 zł za mecz/)
 // Every bar full: the promise about the mood stands on the card.
 const full=structuredClone(c);full.ties=[100,100,100,0,0];full.morale=100;ask(full,'samoboj');full.cash=0
 const line=lines49(full,{fx:{T:5}}).map(l=>l[1]).join();assert.match(line,/Ochrona morale/)
 const hot=structuredClone(c);const e=ask(hot,'upal');choose49(hot,e.answers.findIndex(a=>a.mods?.[0].heat));assert.equal(mods49(hot).heat,true)
 assert.match(lines49(hot,{fx:{},mods:[{n:1,heat:1}]}).map(l=>l[1]).join(),/w upale/)
 for(const e of script49)for(const a of e.answers)if(a.act&&['pull','raise'].includes(a.act[0])&&a.risk){
  const lost=Array.from({length:30},(_,s)=>{const y=structuredClone(c);y.shop={wear:0,pairs:{},life:{},staff:{agent:1},deals:{}};y.report.seed=s*104729;ask(y,e.key,y.report);const was=[y.salary,y.ev49.pull||0],bad=y.ev49.unlucky||0;choose49(y,e.answers.indexOf(a));return (y.ev49.unlucky||0)>bad?y.salary===was[0]&&(y.ev49.pull||0)===was[1]:true});assert.ok(lost.every(Boolean),e.key)
 }
})
test('the table knows what nobody can change any more',()=>{
 const c=make(),w=c.world,d=division(w),t=w.events[d],n=t.ids.length
 assert.equal(fate55(w).now,'')
 const set=(mine,others,round)=>{t.round=round;for(const id of t.ids)t.table[id]=[others,10,10];t.table[w.me]=[mine,10,10];return fate55(w)}
 const last=2*(n-1)
 assert.equal(set(60,40,last-6).now,leagues[d][2]===1?'mistrzostwo':'awans')
 assert.equal(set(60,50,last-6).now,'')
 // A bottom league has nobody below; in the others the drop is decided the same way.
 const p=structuredClone(c),q=p.world;const top=leagues.findIndex(l=>l[1]===leagues[d][1]&&l[2]===1);const u=q.events[top];q.me=u.ids[3]
 u.round=2*(u.ids.length-1)-2;for(const id of u.ids)u.table[id]=[50,10,10];u.table[q.me]=[20,10,10]
 assert.equal(fate55(q).now,'spadek')
 u.table[q.me]=[80,10,10];assert.equal(fate55(q).now,'mistrzostwo')
})
test('records: a club mark falls once a season, pays and moves up',()=>{
 const c=make(),w=c.world,{t,d}=season55(c),mark=clubMark55(c,w.me)
 assert.ok(mark>=22&&mark<=36);assert.ok(leagueMark55(c,d)>=33);assert.equal(marks55(c).length,4)
 t.stats[w.me+'.0']=[mark,0,10,80,0,0];const cash=c.cash
 const r=play(c,{goals:2,score:[2,0]})
 assert.equal(r.mark55?.goals,mark+2);assert.equal(clubMark55(c,w.me),mark+2);assert.ok(c.cash>cash)
 next(c);while(upcoming(c).t.kind!=='league'){if(absent(c))skip(c);else play(c,{goals:0,score:[1,0]});next(c)}
 const again=play(c,{goals:1,score:[1,0]});assert.equal(again.mark55,undefined);assert.equal(clubMark55(c,w.me),mark+3)
 assert.ok(won(c,'Rekord klubu w jednym sezonie ligi · 1'))
})
test('a big club turned down is remembered only when nobody signs',()=>{
 const c=make();play(c);const w=c.world,strong=w.power.findIndex((p,id)=>id<400&&p>=w.power[w.me]+8)
 w.market={summer:false,offers:[{id:strong}]};refuse55(c);assert.equal(c.feats55.refused.club,team(w.me))
 delete c.feats55.refused;w.market.signed=w.market.offers[0];refuse55(c);assert.equal(c.feats55.refused,undefined);w.market=null
})
test('a rebel can be a rebel',()=>{
 const c=make();for(let k=0;k<8;k++){rememberGame(c,{score:[0,1],goals:1,assists:0,shots:1,onTarget:1,passes:2,completedPasses:1,actions:[],rating:6.4},false,false);rememberChoice(c,{T:-4,M:3})}
 assert.equal(character(c).lead,'Buntownik')
})
test('medals: 1167 with unique ids, the new ones wait for real facts',()=>{
 const c=make(),all=badges(c);assert.equal(all.length,1167);assert.equal(new Set(all.map(b=>b.id)).size,1167)
 for(const t of ['Pierwszy cały mecz','Kadra przed osiemnastymi urodzinami','Rzut rożny prosto do bramki','Pierwszy ukończony sezon','Podpis w ostatniej chwili'])assert.equal(won(c,t),false,t)
 const list=[{kind:'shot',ok:true,goal:true,minute:4,distance:34,restart:'corner'},{kind:'tackle',ok:true,minute:20},{kind:'dribble',ok:true,minute:30},{kind:'pass',ok:true,distance:31,minute:50},{kind:'block',ok:true,own:true,minute:60}]
 play(c,{actions:list,tackles:1,score:[2,0],rating:8.7})
 for(const t of ['Pierwszy cały mecz','Rzut rożny prosto do bramki','Pierwszy odbiór','Pierwszy udany drybling','Pierwsze podanie na min. 25 metrów','Zablokowane strzały · 1','Jedenastka kolejki · 1'])assert.equal(won(c,t),true,t)
})
