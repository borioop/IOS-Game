import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {rookie,sign,setup,settle,resume,skip,absent} from './career.mjs'
import {script49} from './script49.mjs'
import {scene49,state49,look49,pick49,ask49,fill49,panel49,choose49,lines49,lock49,effects49,round49,goalPanel49,first49,word49,mods49} from './events49.mjs'
import {feats49,medals49,past49,prize49} from './medals49.mjs'
import {badges,collect,chooseStory,storyPanel,tabs43} from './stories.mjs'
import {account,selection,upcoming} from './world.mjs'
const make=(role='Napastnik')=>{const c=Object.assign(rookie('Jan Lis',role,9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=90;c.cash=5000;c.salary=10;c.ties=[70,70,70,60,60]
 c.shop={wear:0,pairs:{},life:{},staff:{},deals:{}};return c}
const report=(c,extra={})=>({seed:c.seed,score:[2,0],goals:1,assists:0,rating:7.4,success:4,attempts:6,passes:4,completedPasses:3,shots:2,onTarget:1,energyUsed:8,minutes:90,actions:[],timeline:[],...extra})
const play=(c,extra)=>{c.seed=100+c.played;settle(c,report(c,extra));const r=c.report;delete c.story;resume(c);c.event=false;return r}
const id=key=>first49+script49.findIndex(e=>e.key===key)
// Puts the question in front of the player.
const ask=(c,key)=>{c.report=report(c);c.stage='report';c.story=ask49(c,c.report,id(key)-first49);return scene49(c.story)}
const all=script49.flatMap(e=>e.answers.map((a,i)=>({e,a,i})))

test('v49: 177 events, each with its own words, photo and at least two ways out',()=>{
 assert.equal(script49.length,177)
 for(const f of ['key','title','q'])assert.equal(new Set(script49.map(e=>e[f])).size,177,f)
 for(const e of script49){
  assert.ok(existsSync('assets/a36-'+e.key+'.webp'),e.key)
  assert.ok(e.answers.length>=2&&e.answers.length<=3,e.key)
  assert.equal(new Set(e.answers.map(a=>a.text)).size,e.answers.length,e.key)
  assert.ok(e.q.length<=130,e.key+' '+e.q.length)
  // The player is a man, the partner a woman, and nobody gambles for a reward.
  assert.doesNotMatch(JSON.stringify(e),/\b((twój|twoim) chłopak(iem)?|narzeczon(y|ego|ym)|mąż|mężem|zagrałaś|strzeliłaś|jesteś gotowa|kasyn|ruletk)\b/i,e.key)
 }
 assert.ok(new Set(script49.map(e=>e.tag)).size>=12)
})
test('v49: every answer can be read and taken, and none asks for money the player lacks',()=>{
 for(const {e,a,i} of all){
  const c=make();c.shop.staff.agent=20;c.ties=[95,95,70,60,60];ask(c,e.key)
  const lines=lines49(c,a);assert.ok(lines.length,e.key);assert.doesNotMatch(JSON.stringify(lines),/undefined|NaN|\{\w+\}/,e.key)
  assert.equal(lock49(c,a),'',e.key+i)
  const html=storyPanel(c);assert.ok(html.includes(a.text.slice(0,12)),e.key);assert.doesNotMatch(html,/undefined|NaN/,e.key)
  assert.ok(chooseStory(c,i),e.key+i);assert.equal(c.story,undefined,e.key+i)
  assert.ok(c.cash>=0&&c.ties.every(v=>v>=0&&v<=100)&&c.morale>=0&&c.energy>=0&&c.energy<=100,e.key+i)
  assert.equal(c.ev49.seen,1)
  // The same question cannot be answered again.
  assert.equal(chooseStory(c,i),false)
  const poor=make();poor.cash=0;ask(poor,e.key)
  assert.ok(e.answers.some(x=>!lock49(poor,x)),e.key+' has no free way out')
  // Even at the very bottom one answer stays open.
  poor.ties=[0,0,0,0,0];poor.salary=5000;poor.shop.staff={};assert.ok([0,1,2].some(k=>chooseStory(poor,k)),e.key+' is a dead end')
 }
})
test('v49: a risk is named before the choice and the same save gives the same result',()=>{
 assert.deepEqual([.1,.3,.6].map(word49),['Małe ryzyko','Ryzykowne','Bardzo ryzykowne'])
 const risky=all.filter(x=>x.a.risk);assert.ok(risky.length>=25)
 let good=0,bad=0
 for(const {e,a,i} of risky){
  const html=lines49(make(),a).map(l=>l.join()).join();assert.ok(html.includes(word49(a.risk))&&html.includes('Gdy się nie uda'),e.key)
  for(let n=0;n<8;n++){
   const c=make();c.ties=[95,95,70,60,60];c.shop.staff.agent=20;c.played=n*3;ask(c,e.key);c.report.seed=n*977+5
   const twin=structuredClone(c);choose49(c,i);choose49(twin,i);assert.deepEqual(c,twin,e.key)
   if(c.ev49.lucky)good++;else bad++
  }
 }
 assert.ok(good>bad*.6&&bad>good*.2,good+' '+bad)
})
test('v49: a promise is checked in the next match, once',()=>{
 const {e,a,i}=all.find(x=>x.a.goal?.[0]==='goal')
 for(const goals of [1,0]){
  const c=make();ask(c,e.key);assert.ok(chooseStory(c,i));assert.match(goalPanel49(c),/Twoja obietnica/)
  c.stage='hub';const r=play(c,{goals,score:[1,1]})
  assert.equal(r.goal49.ok,!!goals);assert.equal(c.ev49.goal,undefined);assert.equal(c.ev49.kept||0,goals)
  assert.equal(play(c).goal49,undefined)
 }
})
test('v79: a bad shake is a missed match, never a ban, and no text speaks of banned substances',()=>{
 const seen=new Set()
 for(let n=0;n<40;n++){
  const c=make();play(c);c.report={...report(c),seed:n*7919};c.stage='report';c.story=ask49(c,c.report,id('proszek')-first49)
  assert.match(panel49(c),/Gdy się nie uda · [^<]*pauza · następny mecz/);assert.doesNotMatch(panel49(c),/zawieszenie|antydoping|zakazan/i)
  choose49(c,2);const off=state49(c).off;if(off){seen.add('ill');assert.equal(off.n,1);assert.ok(!off.ban)}else seen.add('fine')}
 assert.deepEqual([...seen].sort(),['fine','ill'])
})
test('v49: rest, bans, benches and later news run out',()=>{
 const c=make();play(c);state49(c).off={n:2,ban:true}
 assert.match(absent(c),/Zawieszenie · sprawa poza boiskiem · pozostało spotkań: 2/);assert.ok(absent(c))
 for(let k=2;k;k--){assert.ok(absent(c));skip(c);if(c.stage==='report'){delete c.story;resume(c)};c.event=false}
 assert.equal(c.ev49.off,undefined);assert.ok(!absent(c))
 const d=make();state49(d).mods=[{key:'kara',n:1,skill:.05,limit:1}];const plain=make()
 assert.ok(setup(d).skill>=setup(plain).skill);assert.deepEqual(mods49(plain),{skill:0,limit:0,hurt:1})
 play(d);assert.equal(d.ev49.mods.length,0)
 const l=make();state49(l).later=[{key:'kara',due:l.played+1,fx:{M:3},text:'Wraca'}];const r=play(l)
 assert.equal(r.news49.length,1);assert.equal(l.ev49.later.length,0)
})
test('v49: events keep their rhythm and one-off ones never return',()=>{
 const c=make(),seen=[],at=[]
 for(let k=0;k<160;k++){
  c.seed=k+1;c.energy=90;settle(c,report(c,{seed:k+1,goals:k%3===0?1:0,score:[k%4,k%3]}))
  if(c.story!=null){const n=c.story;if(n>=first49&&n<8000){seen.push(n);at.push(c.played)}[0,1,2].some(i=>chooseStory(c,i))}
  resume(c);if(c.world.end)break;c.event=false
 }
 assert.ok(seen.length>=8,'only '+seen.length)
 // Only a great moment or the second half of a story may come sooner.
 for(let k=1;k<at.length;k++)if(!/!|follow/.test(scene49(seen[k]).mode))assert.ok(at[k]-at[k-1]>=2,scene49(seen[k]).key)
 for(const n of new Set(seen))if(/once/.test(scene49(n).mode))assert.equal(seen.filter(x=>x===n).length,1,scene49(n).key)
})
test('v49: names go into the text and nothing is left open',()=>{
 const c=make();for(const e of script49){ask(c,e.key);const t=fill49(c,e.q+e.title+JSON.stringify(e.answers.map(a=>[a.text,a.say,a.ok,a.no])));assert.doesNotMatch(t,/\{\w+\}/,e.key)}
})
test('v49: an end to the national team is final',()=>{
 const c=make();c.world.quit49=true;assert.equal(selection(c),'Koniec gry w kadrze')
})
test('v49: 1167 medals, every new one can be won and every one has a drawer',()=>{
 const c=make(),list=badges(c);assert.equal(list.length,1167);assert.ok(list.every(b=>tabs43.includes(b.tab)&&prize49[b.level]&&Number.isFinite(b.value)))
 // The counters come from what a match records.
 const act=(o)=>({kind:'shot',ok:true,goal:true,minute:20,distance:12,...o})
 play(c,{score:[4,3],goals:4,assists:1,passes:9,completedPasses:8,rating:9.6,manOfMatch:true,actions:[
  act({to:[1,3],minute:3,sharp:true,gesture:{lift:.5}}),act({to:[2,3],restart:'free',solo:'dribble',post:true}),act({to:[3,3],restart:'penalty'}),act({to:[4,3],kind:'header',minute:80}),
  {kind:'pass',ok:true,distance:28,minute:50,key:true,wide:true,assist:true,restart:'corner'},{kind:'dribble',ok:true,minute:51},{kind:'dribble',ok:true,minute:52}]})
 const s=c.feats49;assert.deepEqual([s.winner,s.back,s.lob,s.sharp,s.solo,s.postGoal,s.half,s.debut3,s.long,s.key,s.cross,s.cornerAssist,s.dribble,s.dribbleGame,s.trio,s.pensBest,s.passGame,s.early],[1,1,1,1,1,1,1,1,1,1,1,1,2,2,1,1,8,1])
 for(const t of ['Gole zwycięskie','Hat-trick w debiucie','Od słupka do siatki','Wolny, karny i główka w jednym sezonie'])assert.ok(badges(c).some(b=>b.title.startsWith(t)&&b.won),t)
})
test('v49: a medal pays once, the report shows it and the books agree',()=>{
 const c=make(),r=play(c),paid=r.summary.benefits.find(([n])=>n==='Nagrody za medale')
 assert.ok(paid[1]>0);assert.equal(Math.round(r.summary.total*100),Math.round((c.cash-r.summary.before.cash)*100))
 const cash=c.cash;collect(c);collect(c);assert.equal(c.cash,cash)
 assert.ok(account(c).awards>=paid[1])
 const young=make();assert.equal(young.cash,5000)
})
test('v49: careers on one phone add up, an old save proves nothing it cannot know',()=>{
 const past=past49([{role:'Obrońca',nationality:2},{role:'Pomocnik',nationality:0}]);assert.deepEqual(past,{done:2,roles:['Obrońca','Pomocnik'],lands:[2,0]})
 const c=make();c.past49=past;const won=t=>badges(c).find(b=>b.title===t)
 assert.ok(won('Ukończone kariery · 1').won);assert.ok(!won('Ukończone kariery · 3').won);assert.ok(won('Pozycje w kolejnych karierach · 3').won)
 const old=make();old.played=200;old.season=8;play(old);assert.equal(badges(old).find(b=>b.title==='Sezony od początku kariery bez napoju · 1').value,0)
 // A whole drawer.
 const full=make();full.badgeBook=Object.fromEntries(badges(full).filter(b=>b.tab==='Relacje').map(b=>[b.id,true]));assert.ok(badges(full).find(b=>b.title==='Komplet działu · Relacje').won)
})
