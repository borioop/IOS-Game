import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {rookie,sign,setup,settle,resume,skip,absent,duties,trustNeeded31,wetDay50,placeOn50,bench} from './career.mjs'
import {zones50,zone50,bounds50,talk50,open50,close50,calls50,shut50,ring50,rounds50,gains50,who50,cost50} from './bond50.mjs'
import {asks50,ask50,answers50,panel50,choose50,pick50,first50,state50} from './gear50.mjs'
import {sense50} from './sense50.mjs'
import {seen50,noticed50} from './choice47.mjs'
import {places50,prize50} from './money35.mjs'
import {perk50,shelf50,shopRound,shopSetup,boots,studs50,wet50,picture,scene50} from './shop.mjs'
import {negotiate} from './contracts.mjs'
import {chooseStory,storyPanel} from './stories.mjs'
import {account,upcoming,advance,team} from './world.mjs'
import {act,update} from './game.mjs'
import {generate,seedFor} from './match.mjs'
import {tight50} from './keeper.mjs'
import {far50,legacy27} from './records27.mjs'
import {seat50,turn50,ground50,where50} from './side50.mjs'
import {endLines} from './commentary.mjs'
import {next361,poster361} from './poster361.mjs'
import {climate} from './weather.mjs'
const make=(role='Napastnik')=>{const c=Object.assign(rookie('Jan Lis',role,9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=90;c.cash=5000;c.salary=10;c.ties=[70,70,70,60,60]
 c.shop={wear:0,pairs:{},life:{},staff:{},deals:{}};return c}
const report=(c,extra={})=>({seed:c.seed,score:[2,0],goals:1,assists:0,rating:7.4,success:4,attempts:6,passes:4,completedPasses:3,shots:2,onTarget:1,energyUsed:8,minutes:90,actions:[],timeline:[],...extra})
const play=(c,extra)=>{c.seed=100+c.played;settle(c,report(c,extra));const r=c.report;delete c.story;resume(c);c.event=false;return r}
const fly=s=>{for(let f=0;f<2400&&['flight','catch','out'].includes(s.phase);f++)update(s,1/120);return s}

test('E: Vision decides how many partners are marked in the same scene',()=>{
 const count=vision=>{let n=0
  for(let seed=0;seed<80;seed++){const s=generate(seed,0);if(s.phase!=='aim')continue;s.vision50=vision;n+=s.mates.filter(p=>p!==s.hero&&!p.gk&&noticed50(s,p)).length}
  return n}
 const [low,mid,high,all]=[.1,.6,.9,undefined].map(count)
 assert.ok(low<mid&&mid<high,[low,mid,high].join(' '));assert.equal(high,all)
 assert.deepEqual([.1,.3,.5,.7,.84,.85,1].map(seen50),[1,2,3,4,4,99,99])
 // Whoever is marked at a low level is the nearest one.
 const s=generate(3,0);s.vision50=.1;const one=s.mates.filter(p=>p!==s.hero&&!p.gk&&noticed50(s,p));assert.equal(one.length,1)
 const far=p=>Math.hypot(p.x-s.ball.x,p.y-s.ball.y);assert.equal(far(one[0]),Math.min(...s.mates.filter(p=>p!==s.hero&&!p.gk).map(far)))
})
test('F: a free kick specialist gets more set pieces in a season',()=>{
 const kicks=skill=>{const c=make();c.ability=[50,50,50,50,skill];c.ties[0]=60;const rights=duties(c,false);let n=0
  for(let m=0;m<240;m++)for(let i=0;i<8;i++){const s=generate(9000+m*17,i,8,0,{...rights,role47:c.role});if(s.restart==='free'||s.restart==='corner'||s.penalty)n++}
  return n/240*38}
 const [weak,strong]=[10,90].map(kicks);assert.ok(strong>weak*1.4&&strong>weak+4,weak+' '+strong)
})
test('V: from a tight angle a cut-back beats a shot, whoever is in goal',()=>{
 const seeds=[];for(let f=0;seeds.length<60;){const s=seedFor('angle',f);f=s+1;if(tight50(generate(s,0).ball))seeds.push(s)}
 for(const skill of [.5,.76,.95]){
  let shots=0,n=0,backs=0
  for(const seed of seeds){
   const scene=()=>{const s=generate(seed,0);s.keeper.skill=skill;return s},side=Math.sign(scene().ball.x)
   // The best-aimed shots: low and high, at both posts. The pass: firm, to the partner behind.
   for(const post of [side,-side])for(const lift of [.05,.3]){const s=scene();if(act(s,{kind:'shot',angle:Math.atan2(post*2.9-s.ball.x,s.ball.y),power:.85,lift,spin:0})){n++;shots+=fly(s).score[0]}}
   const s=scene(),m=s.mates[1];if(act(s,{kind:'pass',angle:Math.atan2(m.x-s.ball.x,s.ball.y-m.y),power:.5,lift:0,spin:0}))backs+=fly(s).score[0]
  }
  assert.ok(backs/60>shots/n*1.25,skill+': cut-back '+backs/60+', shot '+shots/n)
 }
})
test('J and T: every change of a relation is explained, form and morale move the accuracy',()=>{
 const c=make(),r=play(c)
 for(const [i,name] of ['ties','ties','ties'].entries())if(r.summary.after.ties[i]!==r.summary.before.ties[i])assert.ok(r.why47.some(x=>x.i===i&&x.t),i+name)
 const skill=(form,morale)=>{const d=make();d.form=form;d.morale=morale;return setup(d).skill}
 assert.ok(skill(10,100)-skill(-10,0)>.2);assert.ok(skill(10,50)>skill(0,50)&&skill(0,50)>skill(-10,50))
})
test('U: short passes, long passes and set pieces feed different bars',()=>{
 const f=readFileSync(new URL('form47.mjs',import.meta.url),'utf8');assert.match(f,/set/);const c=make()
 play(c,{actions:[{id:1,kind:'pass',ok:true,distance:10,minute:10,points:1}]});const short={...c.style47}
 const d=make();play(d,{actions:[{id:1,kind:'pass',ok:true,distance:27,minute:10,points:1}]});const long={...d.style47}
 assert.notDeepEqual(short,long)
})
test('X: the same question has other answers when the thing works, is worn out or missing',()=>{
 const c=make(),i=asks50.findIndex(a=>a[0]==='Konsola'),at=()=>{c.story=first50+i;return answers50(c)}
 c.story=first50+i
 assert.equal(state50({...c,story:first50+i}),'Jeszcze tego nie masz')
 assert.ok(!at().some(a=>a.price));c.shop.life={personal:1,durability:30};const missing=at().map(a=>a.text);assert.equal(missing.length,3);c.shop.life={personal:2,durability:30};const good=at().map(a=>a.text);c.shop.life.durability=0;const worn=at().map(a=>a.text)
 assert.equal(new Set([missing,good,worn].map(x=>x.join())).size,3)
 // A repair is paid, the set works again and the team is grateful. The excuse costs the team.
 c.report=report(c);c.stage='report';const cash=c.cash,team=c.ties[1];c.gear50={at:0,book:{}}
 assert.ok(chooseStory(c,0));assert.ok(c.cash<cash);assert.equal(c.shop.life.durability,50);assert.ok(c.ties[1]>team);assert.equal(c.story,undefined)
 c.story=first50+i;const before=c.ties[1];assert.ok(chooseStory(c,1));assert.equal(c.ties[1],before-2)
 // Too poor: only the free ways are open, and there always is one.
 c.cash=0;c.shop.life={personal:1,durability:9};c.story=first50+i;const html=storyPanel(c)
 assert.match(html,/data-id="choice0"[^>]*disabled/);assert.equal(chooseStory(c,0),false);assert.ok(chooseStory(c,2))
})
test('v50: 35 things, each with its own question and its own picture',()=>{
 assert.equal(asks50.length,35)
 for(const k of [0,2,3])assert.equal(new Set(asks50.map(a=>a[k])).size,35)
 const c=make();c.season=20;const names=new Set(shelf50(c).map(x=>x.name))
 for(const [name] of asks50){const p=scene50(name);assert.ok(p.startsWith('goods ')?!/NaN|-/.test(p):existsSync('assets/a36-'+p+'.webp'),name+' '+p)}
 assert.equal(new Set(asks50.map(a=>scene50(a[0]))).size,35);assert.ok(names.has('Telefon')&&names.has('Dres'))
 for(const [name,,q] of asks50){assert.ok(q.length<=130,name);assert.doesNotMatch(q,/kasyn|zakład bukm|obstaw/i)}
})
test('v50: questions about things keep a rhythm and do not repeat within three seasons',()=>{
 const c=make();c.cash=9e5;c.shop.life={personal:8,durability:50,phone:true,bike:true,road:4,wear:3};const seen=[],when=[]
 for(let k=0;k<200;k++){c.played++;c.stage='report';if(k%40===39)c.season++;const s=pick50(c,{seed:k*7});if(s){seen.push([ask50(s).name,c.season]);when.push(c.played)}}
 assert.ok(seen.length>=12,seen.length+'');for(let k=1;k<when.length;k++)assert.ok(when[k]-when[k-1]>=8)
 for(const [name,season] of seen)assert.ok(seen.filter(x=>x[0]===name&&Math.abs(x[1]-season)<3).length===1,name)
})
test('v50: the coach talks before the place in the team changes',()=>{
 const need=45;assert.deepEqual([10,24,25,44,45,64,65,84,85,100].map(t=>zone50(t,need)),[0,0,1,1,2,2,3,3,4,4])
 for(const n of [42,44,45,54,62])assert.ok(bounds50(n).every((x,i,a)=>!i||x>a[i-1]),n)
 const c=make();c.ties[0]=70;c.played=20;talk50(c,need);assert.equal(c.zone50.at,3)
 // Falling to the bench is said at once, going back up waits for three matches.
 c.played++;c.ties[0]=40;const bad=talk50(c,need);assert.deepEqual([bad.from,bad.to],[3,1]);assert.ok(zones50[1].down.includes(bad.line))
 c.played++;c.ties[0]=50;assert.equal(talk50(c,need),undefined);c.played+=2;assert.equal(talk50(c,need).to,2)
 // A new club starts without a talk.
 c.world.me++;assert.equal(talk50(c,need),undefined);c.world.me--
 const d=make();d.ties[0]=66;play(d);d.ties[0]=33;d.played+=1;const r=play(d,{score:[0,3],goals:0,rating:5,success:0,completedPasses:0});assert.ok(r.zone50&&r.zone50.to<=1);assert.ok(bench(d))
 // The top zone does what it says.
 const e=make();e.ties[0]=70;const plain=duties(e,false).best;e.ties[0]=90;assert.equal(duties(e,false).best,plain-10)
})
test('v50: the ring of passes gives by the score, costs energy and cannot be replayed by a reload',()=>{
 const c=make();c.energy=60;assert.equal(ring50(c).length,5);assert.equal(shut50(c,4),'Potrzebujesz umowy ze sponsorem')
 assert.ok(open50(c,1));assert.equal(c.energy,60-cost50(c));assert.equal(open50(c,1),false)
 for(let r=0;r<5;r++){const list=calls50(c,r);assert.equal(list.length,rounds50[r]);assert.deepEqual(list,calls50(c,r));for(let i=1;i<list.length;i++)assert.notEqual(list[i],list[i-1]);assert.ok(list.every(x=>x>=0&&x<5))}
 // The page closes in the middle: what was done counts, once.
 const saved=JSON.parse(JSON.stringify(c));saved.rondo50.open=3;const old=saved.ties[1];assert.equal(close50(saved).gain,gains50[3]);assert.equal(saved.ties[1],old+5);assert.equal(close50(saved),null);assert.equal(open50(saved,1),false)
 close50(c,5);assert.equal(c.rondo50.best,1);play(c);assert.equal(shut50(c,0),'');for(const [k] of who50)assert.ok([0,1,2,4].includes(k))
 c.energy=10;assert.match(shut50(c,0),/15%/)
})
test('v50: every personal thing does its small job only while the set works',()=>{
 const c=make();c.shop.life={personal:8,durability:20};assert.ok(perk50(c,0)&&perk50(c,7));assert.equal(cost50(c),10)
 c.shop.life.durability=0;assert.ok(!perk50(c,0));assert.equal(cost50(c),15)
 // Composure away from home.
 const cfg=(life,away)=>shopSetup({...c,shop:{...c.shop,life}},{away50:away,attrs:{composure:.5,technique:.5},free:.5}).attrs.composure
 assert.ok(cfg({personal:1,durability:9},true)>.5);assert.equal(cfg({personal:1,durability:9},false),.5);assert.equal(cfg({personal:1,durability:0},true),.5)
 // The laptop: one refusal more.
 const talk=life=>{const d=make();d.played=30;d.world.tenure=12;d.shop.life=life;negotiate(d,'talkOpen');return d.world.talk?.patience}
 if(talk({}))assert.equal(talk({personal:3,durability:9}),talk({})+1)
 // Eight different sentences in the shop.
 const s=readFileSync(new URL('shop.mjs',import.meta.url),'utf8').match(/const perks50=\[([\s\S]*?)\]/)[1];assert.equal(s.split("','").length>=7,true)
 // v85: the console makes the ring cheaper, the camera brings a fan after every win.
 const d=make();d.shop.life={personal:2,durability:9};assert.equal(cost50(d),10);const e=d.energy;assert.ok(open50(d,1));assert.equal(d.energy,e-10)
 const f=(life,score)=>{const x=make();x.shop.life=life;x.ties[2]=50;shopRound(x,{score,goals:0,assists:0});return x.ties[2]},cam={personal:5,durability:9}
 assert.equal(f(cam,[2,0])-f({},[2,0]),1);assert.equal(f(cam,[1,1]),f({},[1,1]))
})
test('v50: studs work on a wet pitch and only there',()=>{
 assert.equal(boots[studs50][0],'Wkręty');assert.equal(picture('buyBoot'+studs50,'Wkręty'),'art36 a-korki-deszcz')
 for(const x of ['rain','storm','snow','wet'])assert.ok(wet50(x));for(const x of ['clear','mist'])assert.ok(!wet50(x))
 const c=make();c.shop.wear=studs50;c.shop.pairs={[studs50]:{left:7,q:1}}
 const speed=wet=>shopSetup(c,{wet50:wet,attrs:{speed:.5,technique:.5,composure:.5},free:.5}).attrs
 assert.ok(speed(true).technique>.5&&speed(true).speed>.5);assert.equal(speed(false).technique,.5);assert.equal(speed(false).speed,.5)
 // The rule follows the weather of the real match.
 let seen=new Set();for(let k=0;k<60;k++){c.previewSeed=k*977+1;const wet=wetDay50(c,placeOn50(c,upcoming(c)));seen.add(wet);c.shop.wear=0;const plain=setup(c).attrs.technique;c.shop.wear=studs50;assert.equal(setup(c).attrs.technique>plain,wet)}
 assert.equal(seen.size,2)
})
test('v50: a place among the best scorers and passers pays once, at the end of the season',()=>{
 assert.deepEqual(places50([{g:10,a:2},{id:4,g:12,a:2},{id:5,g:3,a:9}]),[2,2]);assert.deepEqual(places50([{g:0,a:0},{id:4,g:1,a:1}]),[0,0])
 assert.equal(prize50([1,3],10),40);assert.equal(prize50([2,0],10),20);assert.equal(prize50([4,9],10),0)
 const c=make();c.ability=[90,90,90,90,90]
 for(let k=0;k<110&&!c.world.end;k++){c.energy=95;if(absent(c))skip(c);else{c.seed=1000+k;settle(c,report(c,{goals:2,assists:3,score:[5,0]}));if(c.world.end)break;delete c.story;resume(c)}}
 assert.ok(c.world.end,'season ended');const x=c.world.close22;assert.deepEqual(x.podium50,[1,1]);assert.equal(x.prize50,6*c.salary);assert.ok(x.bonus>=x.prize50)
 assert.ok(account(c).awards>=x.prize50)
})
test('v50: every number says what it does, from the rules in force',()=>{
 const c=make(),flat=c=>Object.fromEntries(sense50(c).flatMap(([,rows])=>rows.map(([n,v,t])=>[n,[v,t]])))
 const a=flat(c);for(const n of ['Trener','Drużyna','Kibice','Sponsorzy','Energia','Forma','Morale','Szybkość','Siła','Technika','Wizja','Wolne','OVR','Potencjał','Gwiazda'])assert.ok(a[n]?.[1].length>10,n)
 assert.equal(a['Najbliższy mecz'][0],setup(c).limit)
 c.ability[3]=95;c.ties[0]=20;const b=flat(c);assert.match(b.Wizja[1],/wszystkich/);assert.match(b.Trener[1],/Poza kadrą/);assert.equal(trustNeeded31(c)>30,true)
 assert.doesNotMatch(JSON.stringify(sense50(c)),/NaN|undefined|null/)
})
test('v50: the host is always on the left, with his score and his name',()=>{
 const seen=new Set()
 for(let k=0;k<8;k++){
  const c=make();for(let n=0;n<k;n++)play(c)
  const f=upcoming(c),me=team(f.me),other=team(f.opponent),order=turn50([me,other],!f.home),at=s=>order.map(n=>s.indexOf(n))
  seen.add(f.home);c.seed=500+k
  // Before the match: the card in the locker and the poster.
  const card=next361(f,new Date(0)),[a,b]=at(card);assert.ok(a>=0&&a<b,card);assert.ok(card.includes(where50[ground50(f)]))
  const cfg=setup(c),poster=poster361(c,f,cfg,climate(1,1,cfg.place),new Date(0),'0 0'),clash=poster.slice(poster.indexOf('clash361'))
  assert.ok(at(clash)[0]<at(clash)[1]);assert.ok(clash.indexOf('Gospodarze')<clash.indexOf('Goście'))
  assert.equal(cfg.atHome,f.home);assert.equal(cfg.neutral50,false)
  // The text of the match.
  seat50.away=!cfg.atHome;assert.match(endLines([3,1])[0].text,f.home?/3 – 1/:/1 – 3/);assert.match(endLines([3,1])[0].text,/Wygrywamy/);seat50.away=false
  // The report and the history keep the rule order and remember the ground.
  settle(c,report(c,{score:[3,1]}));assert.deepEqual(c.report.score,[3,1]);assert.equal(c.report.away50,!f.home);assert.equal(c.report.ground50,f.home?'home':'away')
  assert.deepEqual([c.history.at(-1).score,c.history.at(-1).away50],[[3,1],!f.home])
 }
 assert.equal(seen.size,2);assert.deepEqual(turn50([3,1],true),[1,3]);assert.deepEqual(turn50([3,1],undefined),[3,1])
 assert.equal(ground50({t:{kind:'national',phase:3},home:true}),'neutral')
})
test('v50: the longest goal and the longest pass are kept for the career and the season',()=>{
 const c=make(),go=(distance,pass,ok=true)=>play(c,{actions:[{kind:'shot',goal:true,ok:true,distance,minute:12},{kind:'shot',ok:true,distance:60,minute:20},{kind:'pass',ok,distance:pass,minute:33},{kind:'pass',ok:false,distance:70,minute:40}]})
 let r=go(18,25);assert.deepEqual(r.far50,{goal:18,pass:25,topGoal:true,topPass:true})
 r=go(27,31,false);assert.deepEqual([r.far50.goal,r.far50.pass,r.far50.topGoal,r.far50.topPass],[27,undefined,true,false])
 r=go(21,24);assert.deepEqual([r.far50.topGoal,r.far50.topPass],[false,false])
 const all=far50(c);assert.deepEqual([all.goal.distance,all.goal.minute,all.pass.distance],[27,12,25]);assert.ok(all.goal.against)
 c.season++;assert.equal(far50(c,c.season).goal,null);c.season--
 assert.match(legacy27(c),/Najdalszy gol<\/small><b>27 m[\s\S]*Najdalsze podanie<\/small><b>25 m/)
 assert.match(legacy27({...c,history:c.history.map(({pass50,...h})=>h)}),/Najdalsze podanie<\/small><b>—/)
})
test('S: there is no gambling anywhere in the rules',()=>{
 for(const f of ['shop.mjs','gear50.mjs','bond50.mjs','money35.mjs','ads46.mjs'])assert.doesNotMatch(readFileSync(new URL(f,import.meta.url),'utf8'),/kasyn|ruletk|zakład bukmacher|skrzynk[aęi] losow/i,f)
})
