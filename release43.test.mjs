import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,setup,settle,resume,skip} from './career.mjs'
import {upcoming,leaders,division,teamData} from './world.mjs'
import {badges,nearest,tabs43,trophiesPanel} from './stories.mjs'
import {briefs43,briefText43,briefDone43,briefHalf43} from './brief43.mjs'
import {brief43,offers43,takeDare43,progress43,closeDare43,darePanel43,chooser61} from './dare43.mjs'
import {names80} from './names42.mjs'
import {readFileSync} from 'node:fs'
import {career35,players35} from './bot35.mjs'
const esc=s=>String(s),btn=(id,t)=>'<button data-id="'+id+'">'+t+'</button>'
const make=(role='Napastnik',number=9,club=0)=>{const c=Object.assign(rookie('Jan Lis',role,number),{trial:4,stage:'offer',nationality:0});sign(c,club);c.event=false;c.ties[0]=60;return c}
const report=(c,x={})=>({seed:c.seed,score:[2,0],goals:0,assists:0,success:2,rating:7,passes:2,completedPasses:2,shots:0,onTarget:0,minutes:90,energyUsed:10,actions:[],timeline:[],...x})
const play=(c,x)=>{c.seed=1+c.played*17;setup(c);const r=report(c,x);assert.ok(settle(c,r));return r}

test('the coach gives one task that fits the player and never repeats it at once',()=>{
 for(const role of ['Napastnik','Pomocnik','Obrońca']){
  const c=make(role);let last
  for(let i=0;i<14;i++){
   const b=brief43(c),again=brief43(c)
   assert.equal(b,again,'the same task until the match');assert.notEqual(b.id,last);last=b.id
   assert.ok(briefText43(b).goal);assert.equal(setup({...c,seed:3}).brief43.id,b.id)
   if(role==='Napastnik')assert.notEqual(b.id,'zero')
   play(c);c.story=null;resume(c);c.event=false;c.energy=100;c.ties[0]=60;delete c.health.injury
   if(c.stage!=='hub')break
  }
 }
 const c=make();c.ties[0]=10;assert.equal(brief43(c).id,'zmiana','a substitute hears what to change')
})
test('every task can be done and can be missed',()=>{
 const good={goals:3,assists:1,onTarget:5,passes:5,completedPasses:5,score:[3,0],rating:9,yellows:0,
  actions:[{kind:'shot',ok:true,goal:true,distance:22,minute:12},{kind:'header',ok:true,goal:true,distance:6,minute:60}]}
 const bad={goals:0,assists:0,onTarget:0,passes:5,completedPasses:1,score:[0,2],rating:5,yellows:1,actions:[{kind:'shot',ok:false,distance:25,minute:9}]}
 for(const {id} of briefs43){
  assert.equal(briefDone43({id,need:1},good),1,id);assert.equal(briefDone43({id,need:3},bad)<3,true,id);assert.equal(briefDone43({id,need:2},bad)<2,true,id)
  assert.ok(briefHalf43({id,need:2},bad).endsWith('.'),id)
 }
 assert.match(briefHalf43({id:'gol',need:1},good),/wykonane/)
})
test('a finished task raises trust once, the third in a row also the team',()=>{
 const c=make();let done=0
 for(let i=0;i<3;i++){
  c.ties=[60,50,50,0,0];c.brief43={at:c.played,me:c.world.me,id:'asysta',need:1,who:'x'};c.seed=5+i
  const r=report(c,{assists:1});assert.ok(settle(c,r))
  assert.ok(r.brief43.ok);assert.equal(/drużyna \+3/.test(r.brief43.gain),i===2);assert.equal(c.briefs43.done,++done)
  c.story=null;resume(c);c.event=false
 }
 c.brief43={at:c.played,me:c.world.me,id:'asysta',need:1};c.seed=90
 const r=report(c);settle(c,r);assert.equal(r.brief43.ok,false);assert.equal(c.briefs43.run,0);assert.equal(c.briefs43.done,3)
 assert.equal(c.brief43,undefined,'a new match gets a new task')
})
test('three people offer a challenge, one can be taken in a season',()=>{
 const kinds=new Set()
 for(let number=1;number<13;number++)for(const role of ['Napastnik','Pomocnik','Obrońca']){
  const c=make(role,number),list=offers43(c)
  // Three different challenges. A coach may share his name with a star of the league (stage 3: the draw of this world gave one).
  assert.equal(list.length,3);assert.equal(new Set(list.map(x=>x.kind)).size,3);assert.ok(new Set(list.map(x=>x.who)).size>=2)
  list.forEach(x=>{kinds.add(x.kind);for(const k of ['title','text','rule','win','lose','pic','who'])assert.ok(x[k],k);assert.doesNotMatch(JSON.stringify(x),/undefined|NaN/)})
  assert.match(chooser61(c,esc,btn),/dare2/)
  assert.ok(takeDare43(c,number%3));assert.equal(offers43(c).length,0);assert.equal(takeDare43(c,0),false)
  assert.doesNotMatch(darePanel43(c,esc,btn),/undefined|NaN|data-id/)
 }
 assert.ok(kinds.has('szatnia')&&kinds.has('gwiazda')&&kinds.has('trener')&&kinds.has('slowo'))
})
test('a duel follows the real scorers of the league and ends with the season or the club',()=>{
 let c;for(let n=1;!c;n++){const x=make('Napastnik',n),i=offers43(x).findIndex(o=>o.rival);if(i>=0){takeDare43(x,i);c=x}}
 const d=c.dare43;for(let i=0;i<4;i++){play(c,{goals:2,score:[2,0],actions:[]});c.story=null;resume(c);c.event=false;c.energy=100;delete c.health.injury}
 const t=c.world.events[division(c.world)],board=leaders(c,t),sum=id=>board.filter(p=>p.id===id).reduce((s,p)=>s+p.points,0)
 const p=progress43(c);assert.equal(p.mine,sum(0));assert.equal(p.theirs,sum(d.rival)*(d.times||1)+(d.start||0))
 const moved=structuredClone(c),ties=moved.ties.slice();moved.world.me=t.ids.find(i=>i!==c.world.me)
 closeDare43(moved,{});assert.equal(moved.dare43,undefined);assert.deepEqual(moved.ties,ties);assert.equal(moved.dares43,undefined)
 const draw=structuredClone(c);draw.world.end=true;draw.dare43.times=1;draw.dare43.start=p.mine-sum(d.rival);const before=draw.ties.slice()
 closeDare43(draw,{});assert.equal(draw.dares43.list[0].won,null);assert.deepEqual(draw.ties,before)
 for(const [start,won] of [[-50,true],[500,false]]){const e=structuredClone(c);e.world.end=true;e.dare43.times=1;e.dare43.start=start;const r={};closeDare43(e,r);assert.equal(r.dare43.won,won);assert.equal(e.dares43[won?'won':'lost'],1);assert.equal(e.dare43,undefined)}
})
test('1185 medals lie in ten drawers and the hidden ones keep their secret',()=>{
 const c=make(),all=badges(c)
 assert.equal(new Set(all.map(b=>b.id)).size,1185);assert.ok(all.every(b=>tabs43.includes(b.tab)))
 for(const tab of tabs43)assert.ok(all.filter(b=>b.tab===tab).length>=10,tab)
 const hidden=all.filter(b=>b.secret);assert.equal(hidden.length,37);assert.ok(hidden.every(b=>b.tab==='Ukryte'))
 const html=trophiesPanel(c);for(const b of hidden)assert.ok(!html.includes('<strong>'+b.title),b.title)
 play(c,{goals:1,actions:[{kind:'shot',ok:true,goal:true,distance:12,minute:8}]})
 assert.ok(badges(c).find(b=>b.title==='Gol w debiucie').won);assert.ok(nearest(c).every(b=>!b.secret))
 assert.equal(c.feats43.poczatek,1)
})
test('v92: titles under the name are gone, also from an old save',()=>{
 const c=make();c.titles43={open:['Kat derbów'],pick:'Kat derbów'};names80(c);assert.equal(c.titles43,undefined)
 for(const f of ['hub.mjs','dare43.mjs','fresh86.mjs','hub.template'])assert.doesNotMatch(readFileSync(new URL(f,import.meta.url),'utf8'),/titles43|title43|titlePanel/,f)
})
test('an old save without any of this plays on',()=>{
 const c=make();for(const k of ['brief43','briefs43','dare43','dares43','feats43','titles43'])delete c[k]
 c.seed=8;const r=report(c);assert.ok(settle(c,r));assert.equal(r.brief43,undefined);assert.ok(badges(c).length)
})
test('five seasons with a challenge each keep the career whole',()=>{
 // A challenge ends with a winter transfer, so one career may close only two or three.
 let closed=0
 for(const start of [4,5,6,7]){
 const {c}=career35({...players35.great,dare:1},5,start)
 const d=c.dares43;closed+=d.list.length;assert.ok(d.list.length>=1);assert.equal(d.won+d.lost+(d.drawn||0),d.list.length);assert.ok(c.briefs43.done>40)
 assert.ok(c.ties.every(t=>t>=0&&t<=100)&&c.morale>=0&&c.morale<=100);assert.doesNotMatch(JSON.stringify(d),/undefined|NaN/)
 }
 assert.ok(closed>=7,closed)
})
