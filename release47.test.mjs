import test from 'node:test'
import assert from 'node:assert/strict'
import {plan,KINDS,decode} from './scenarios.mjs'
import {generate,proceed,fullTime,extraTime47,over47,rest47,spot47} from './match.mjs'
import {draw47,told47,settled47,lines47} from './pens47.mjs'
import {clock31,at31,tick31,end31} from './clock31.mjs'
import {endLines} from './commentary.mjs'
import {open47,sight47,curl47,bend47} from './choice47.mjs'
import {wave47,run47,kind47,level47,bonus47,styles47} from './form47.mjs'
import {rookie,sign,setup,settle,tie47} from './career.mjs'
import {upcoming,starRating,overall} from './world.mjs'

const share=(role,names)=>{let n=0,all=0;for(let s=1;s<=1500;s++)for(const p of plan(s*7919,role).slice(0,8)){all++;if(names.split(' ').includes(KINDS[p.type].name))n++}return n/all}
test('v47: the position decides what a match is made of',()=>{
 const near=(a,b,d=.06)=>assert.ok(Math.abs(a-b)<d,a+' '+b)
 near(share('Napastnik','shot volley breakaway rebound lob angle penalty'),.55);near(share('Napastnik','header cornerHeader'),.1)
 near(share('Skrzydłowy','cross cutback freeCross corner'),.35);near(share('Skrzydłowy','dribble overload'),.25)
 near(share('Pomocnik','pass chainMid chainDeep overload cutback cross'),.48);near(share('Pomocnik','intercept defend'),.2)
 near(share('Obrońca','defend intercept'),.48);near(share('Obrońca','header cornerHeader'),.19)
 for(let s=1;s<200;s++){const l=plan(s,'Pomocnik');for(const p of l)if(KINDS[p.type].name==='shot')assert.ok(decode(p.setup).options.y>=19)
  for(let i=1;i<12;i++)for(const role of ['Napastnik','Skrzydłowy','Pomocnik','Obrońca'])assert.notEqual(plan(s,role)[i].type,plan(s,role)[i-1].type)}
 assert.deepEqual(plan(77),plan(77));assert.notDeepEqual(plan(77),plan(77,'Obrońca'))
})
test('v47: the clock of extra time goes from 91 to 120',()=>{
 const clock=clock31(5),long={...clock,extra:30},end=end31(clock)
 assert.deepEqual(at31(end+1,long),{minute:91,added:0});assert.deepEqual(at31(end31(long),long),{minute:120,added:0})
 for(let t=1;t<=end31(long);t++){const {minute,added}=at31(t,long);assert.equal(tick31(minute,added,long),t)}
 for(let t=1;t<=end;t++)assert.deepEqual(at31(t,long),at31(t,clock))
})
test('v47: a shoot-out is always decided, by the rules, and the player always kicks',()=>{
 let good=0,bad=0
 for(let s=1;s<=3000;s++)for(const taker of [true,false]){
  const p=draw47(s,0,taker),before=told47(p);assert.ok(!before.over);assert.ok(p.slot>=3&&p.slot<=5)
  for(const kick of [true,false]){
   const {tally,over,kicks}=told47(p,kick);assert.ok(over);assert.notEqual(tally[0],tally[1]);assert.equal(kicks[0].mine,true);assert.equal(kicks[0].ok,kick)
   if(kick)good+=tally[0]>tally[1];else bad+=tally[0]>tally[1]
  }
 }
 assert.ok(good>bad*1.6);assert.ok(settled47(3,0,3,3));assert.ok(!settled47(3,1,3,3));assert.ok(!settled47(4,4,6,6));assert.ok(settled47(5,4,6,6));assert.ok(!settled47(5,4,6,5))
 const p=draw47(9),k=told47(p,true).kicks;assert.equal(lines47(p,k,[1,1]).length,k.length)
})
test('v47: extra time follows a level tie, holds one moment and ends in a kick',()=>{
 for(let seed=1;seed<60;seed++){
  let s=generate(seed*31,0,2,0,{edge:0,role47:'Napastnik'});s.message='Obok bramki'
  let n;while(n=proceed(s)){s=n;s.message='Obok bramki'}
  const done=fullTime(s);done.score=[1,1]
  const x=extraTime47(s,done);assert.equal(x.extra47,1);assert.ok(x.minute>90&&x.minute<120&&x.final)
  assert.ok(x.feed.some(l=>/dogrywkę/.test(l.text)));assert.ok(!x.feed.some(l=>/^Koniec meczu/.test(l.text)));assert.ok(x.feed.every(l=>!/undefined/.test(l.text)))
  x.message='Obok bramki';assert.equal(proceed(x),null)
  const over=over47(x);assert.ok(over.lines.length);const kick=spot47(x,over,draw47(seed))
  assert.equal(kick.restart,'penalty');assert.equal(kick.minute,120);assert.equal(proceed(Object.assign(kick,{message:'Nad poprzeczką'})),null)
  const told=rest47(s,done);assert.ok(told.score[0]>=1&&told.score[1]>=1)
 }
 assert.match(endLines([1,1],undefined,{won:true,pens:[4,3]})[0].text,/karnych.*Wygrywamy.*karne 4 – 3/);assert.match(endLines([0,1],undefined,{won:true,legs:true})[0].text,/Gramy dalej/)
})
test('v47: a shot with a partner alone in front of goal is selfish',()=>{
 const s={ball:{x:14,y:9},hero:{},defenders:[{x:9,y:12}],mates:[{x:0,y:6}]}
 assert.ok(sight47(0,6)>sight47(14,9));assert.ok(open47(s));s.defenders.push({x:1,y:6});assert.ok(!open47(s))
 s.defenders.pop();assert.ok(!open47({...s,restart:'free'}));assert.ok(!open47({...s,ball:{x:0,y:7}}));assert.ok(!open47(s,7))
 const b={ball:{vx:0}};let used=0;for(let i=0;i<50;i++)used=curl47(b,40,used);assert.ok(Math.abs(b.ball.vx-bend47)<1e-9);for(let i=0;i<99;i++)used=curl47(b,-40,used);assert.ok(Math.abs(b.ball.vx+bend47)<1e-9)
})
test('v47: form is the weighted average of the last five ratings',()=>{
 const of=(...r)=>({history:r.map(rating=>({rating,goals:0}))})
 assert.equal(wave47({}),0);assert.equal(wave47(of(8,8,8,8,8)),10);assert.equal(wave47(of(4,4,4,4,4)),-10);assert.ok(wave47(of(5,6,6,6,8))>wave47(of(8,6,6,6,5)))
 assert.equal(run47(of(8,8)),null);assert.deepEqual(run47(of(5,8,8.2,9)),{kind:'passa',n:3});assert.deepEqual(run47(of(8,5,5.5,5.9)),{kind:'kryzys',n:3})
})
test('v47: eight bars grow only from good actions',()=>{
 assert.equal(styles47.length,8);assert.equal(kind47({kind:'pass',ok:false,distance:9}),null)
 for(const [a,k] of [[{kind:'pass',distance:9},'short'],[{kind:'pass',distance:22},'long'],[{kind:'pass',distance:22,wide:true},'cross'],[{kind:'pass',distance:9,restart:'corner'},'short'],[{kind:'pass',distance:30,restart:'corner'},'set'],
  [{kind:'shot',distance:12},'finish'],[{kind:'volley',distance:22},'range'],[{kind:'shot',distance:25,restart:'free'},'set'],[{kind:'header',distance:7},'head'],[{kind:'dribble'},'dribble'],[{kind:'tackle'},null]])assert.equal(kind47({...a,ok:true}),k)
 assert.deepEqual([0,10,30,300].map(level47),[0,1,2,5]);assert.equal(bonus47({style47:{head:71}}).head,.03)
})
const made=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;return c}
const played=(seed,over={})=>({seed,score:[1,1],goals:1,assists:0,success:4,attempts:6,rating:7.4,passes:4,completedPasses:3,shots:2,onTarget:1,wonDuels:0,duels:0,minutes:90,energyUsed:20,actions:[],timeline:[],workRate:'medium',...over})
test('v47: work rate changes the number of chances and the coach sees it',()=>{
 const c=made();c.ties[0]=c.ties[1]=70;c.ability.fill(60);c.seed=4;const at=rate=>{c.rate=rate;return setup(c)}
 assert.equal(at('high').limit-at('medium').limit,2);assert.equal(at('medium').limit-at('low').limit,2);assert.equal(at('high').rights.role47,'Napastnik')
 // v96: 52, not 55: the pull of the recent ratings rounds to a whole point, and at 55 it swallowed the −1 of low work rate.
 c.ties[0]=c.ties[1]=52
 const go=o=>{const d=structuredClone(c);settle(d,played(4,o));return d}
 assert.equal(go({workRate:'high'}).ties[0]-go({}).ties[0],1);assert.equal(go({workRate:'low',success:2}).ties[0]-go({success:2}).ties[0],-1)
 assert.equal(go({selfish47:3}).ties[1]-go({}).ties[1],-2);assert.equal(go({key47:1}).ties[2]-go({}).ties[2],1)
})
test('v47: every change of a relation has its reason',()=>{
 const c=made();c.world.tenure=6;c.ties=[50,50,50,0,40]
 for(let i=0;i<14;i++){
  c.seed=50+i;const r=played(c.seed,{goals:i%3,score:[i%3,1],workRate:['low','medium','high'][i%3],selfish47:i%4===0?1:0})
  if(!settle(c,r))break
  const {before,after}=r.summary
  for(let k=0;k<5;k++){const sum=r.why47.filter(x=>x.i===k).reduce((n,x)=>n+x.d,0);assert.ok(Math.abs(sum-(after.ties[k]-before.ties[k]))<.6,k+': '+sum+' '+(after.ties[k]-before.ties[k])+' '+JSON.stringify(r.why47))}
  assert.ok(r.why47.every(x=>x.t&&!/undefined/.test(x.t)))
  c.stage='hub';delete c.story;delete c.report
 }
})
test('v47: the first match for a club counts double',()=>{
 const a=made(),b=structuredClone(a);b.world.tenure=3
 for(const c of [a,b]){c.seed=4;c.ties=[30,30,30,0,0];settle(c,played(4,{goals:0,score:[1,1],success:5}))}
 const won=c=>c.report.why47.find(x=>x.i===0&&/Udane akcje/.test(x.t)).d
 assert.equal(won(a),2*won(b));assert.ok(a.ties[0]>b.ties[0]);assert.ok(a.report.why47.some(x=>/× 2/.test(x.t)))
})
test('v47: the shoot-out of the player decides his tie',()=>{
 for(const won of [true,false]){
  const c=made();let f,n=0
  while((f=upcoming(c))&&!(f.t.kind==='cup')&&n++<30){c.seed=n;settle(c,played(n));c.stage='hub';delete c.story;delete c.report}
  if(f?.t.kind!=='cup')return
  const tie=tie47(c,f);assert.deepEqual(tie,{first:[0,0],legs:false})
  c.seed=99;const cfg=setup(c);assert.ok(cfg.tie47);const ties=c.ties.slice()
  settle(c,played(99,{score:[1,1],extra47:true,pens47:{tally:won?[4,3]:[3,4],kick:won}}))
  assert.equal(c.report.through47,won);assert.ok(c.log.some(l=>l.includes(won===f.home?'Rzuty karne 4 : 3':'Rzuty karne 3 : 4')),'the host first')
  assert.ok(c.report.why47.some(x=>x.t==='Karny w serii'));assert.ok(ties.length)
 }
})
test('v47: a winger is a full citizen of the world',()=>{
 const c=Object.assign(rookie('Jan Lis','Skrzydłowy',11),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false
 for(let i=1;i<9;i++){c.seed=i;const cfg=setup(c);assert.ok(cfg.limit>=2);settle(c,played(i,{assists:1}));assert.ok(Number.isFinite(c.cash)&&starRating(c)>0&&overall(c)>0);assert.doesNotMatch(JSON.stringify(c.report),/NaN|undefined/);c.stage='hub';delete c.story;delete c.report}
})
