import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,recovery} from './career.mjs'
import {stories,storyPanel,chooseStory,badges} from './stories.mjs'
import {kin37,chains37,scenes37,scene37,id37,pick37,times37,spend37,round37,candidates37,people37,traits37,lonely37,courses37,nights37,stage37,farewell37} from './kin37.mjs'
import {optionsFor,timeTogether,privateRound,privateArt36} from './life.mjs'
import {photoNames} from './bundle.mjs'
import {teamData} from './world.mjs'
const files=photoNames()
const player=(o={})=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,origin:0})
 sign(c,0);c.event=false;c.cash=1e5
 // Two things of his own: from v54 on nobody new appears before that.
 c.shop={wear:0,pairs:{},life:{personal:2,durability:50},staff:{},deals:{}}
 return Object.assign(c,o)
}
const quiet={score:[1,0],goals:0,assists:0}
test('every scene has a photo, two real answers and at most one paid one',()=>{
 assert.equal(new Set(scenes37.map(s=>s[0])).size,scenes37.length)
 for(const [id,q,a,x,b,y] of scenes37){
  const s=scene37(id)
  assert.ok(files.includes(s.line[0]),s.line[0])
  assert.ok(a!==b&&q.length<200,q)
  for(const e of [x,y]){
   assert.ok(Object.values(e).some(n=>n>0),q+' has no gain')
   assert.ok(Object.keys(e).every(k=>'PTDKMESRFZLWYN'.includes(k)||k==='PLN'),q)
  }
  assert.ok(!(x.PLN<0&&y.PLN<0),q+' could lock a player without money')
  for(const n of [6,7])if(s.line[n])assert.ok(s.lines[s.line[n][0]],q+' leads nowhere')
 }
 for(const [key,m] of Object.entries(chains37)){
  const reach=new Set(m.start?m.lines.keys():[0])
  for(const j of reach)for(const n of m.lines[j].slice(6))if(n)reach.add(n[0])
  if(key==='trybuny'){reach.add(1);reach.add(2)}
  assert.equal(reach.size,m.lines.length,key)
  for(const act of Object.keys(m.acts||{}))assert.ok(m.lines[act.split('.')[0]],key)
 }
})
test('every scene fills the names in and settles once',()=>{
 for(const [n,[id]] of scenes37.entries()){
  const c=player({life:{since:1},story:id,age:25})
  c.ties[3]=60
  kin37(c).partner={...people37[n%people37.length]}
  if(scene37(id).key==='dziecko'&&scene37(id).j>1)kin37(c).kid={name:'Zosia',season:1,played:0}
  const html=storyPanel(c)
  assert.doesNotMatch(html,/[{}]|undefined|NaN/)
  assert.ok(chooseStory(c,id%2))
  assert.equal(chooseStory(c,0),false)
 }
})
test('life changes with age: school first, love from 18, coaching after 30',()=>{
 const ids=c=>times37(c).study.map(x=>x.id),c=player()
 assert.equal(stage37(c),0)
 assert.deepEqual(ids(c),['matura'])
 assert.equal(optionsFor(c).length,0)
 c.age=18
 assert.deepEqual(ids(c),['prawko','matura'])
 assert.equal(optionsFor(c).length,2)
 c.age=31
 assert.ok(ids(c).includes('trener'))
 assert.ok(!times37(c).family.some(t=>times37(player()).family.some(u=>u[0]===t[0])))
 for(const age of [16,20,26,32])for(let played=0;played<6;played++){
  const t=times37(player({age,played}))
  assert.equal(t.family.length,2);assert.equal(t.friend.length,2)
  for(const x of [...t.family,...t.friend])assert.ok(files.includes(x[1]),x[1])
 }
 for(const x of courses37)assert.ok(files.includes(x.pic))
})
test('one evening between matches for one person, whoever it is',()=>{
 const c=player({age:20})
 const k=kin37(c),family=k.family
 assert.ok(spend37(c,'family',0));assert.ok(k.family>family)
 assert.equal(spend37(c,'friend',0),false);assert.equal(timeTogether(c,0),false);assert.equal(spend37(c,'study',0),false)
 c.played++
 assert.ok(timeTogether(c,0));assert.equal(spend37(c,'family',0),false)
 c.played++;c.stage='report'
 assert.equal(spend37(c,'family',0),false)
 c.stage='hub'
 assert.equal(spend37(c,'family',9),false)
 assert.ok(spend37(JSON.parse(JSON.stringify(c)),'friend',1))
})
test('eight women to meet, each trait has a real rule',()=>{
 const c=player({age:22})
 const names=new Set()
 for(let i=0;i<8;i++){c.played=i;for(const p of candidates37(c))names.add(p.name)}
 assert.equal(names.size,8)
 const wait=(trait,games)=>{
  const c=player({age:22,played:games,life:{since:1,turn:0}})
  c.ties[3]=50;kin37(c).partner={name:'X',trait}
  privateRound(c)
  return c.ties[3]
 }
 assert.equal(wait('spokoj',4),47);assert.equal(wait('cierpliwosc',4),49)
 assert.equal(wait('ambicja',5),50);assert.equal(wait('ambicja',6),47)
 const best=(trait,i)=>{
  const c=player({age:22,life:{since:1}});c.ties[3]=40;kin37(c).partner={name:'X',trait}
  return optionsFor(c)[i][3]
 }
 assert.equal(best('spokoj',0),8);assert.equal(best('spontan',1),13)
 for(const t of Object.values(traits37))assert.ok(t.rule)
})
test('family and Igor help in a crisis, neglect costs, and staying single costs nothing',()=>{
 const c=player({age:24,played:20,morale:50}),k=kin37(c)
 k.family=80;k.friend=80;k.seen={family:20,friend:20};c.form=1
 round37(c,{score:[0,2],goals:0},{form:2,ties:[...c.ties]})
 assert.equal(c.morale,52);assert.equal(c.form,2)
 c.played=40
 round37(c,quiet)
 assert.equal(k.family,78);assert.equal(k.friend,78)
 const alone=player({age:24}),before=[alone.morale,...alone.ties]
 kin37(alone)
 privateRound(alone);round37(alone,quiet)
 assert.deepEqual([alone.morale,...alone.ties],before)
})
test('courses finish once and give what they promise',()=>{
 const c=player({age:31}),k=kin37(c),base=recovery(c)
 for(let i=0;i<3;i++){c.played++;c.energy=100;assert.ok(spend37(c,'study',times37(c).study.findIndex(x=>x.id==='prawko')))}
 assert.ok(k.done.prawko);assert.equal(recovery(c),base+1)
 assert.ok(!times37(c).study.some(x=>x.id==='prawko'))
 k.done.trener=1
 c.ties[0]=40
 round37(c,quiet,{form:c.form,ties:[50]})
 assert.equal(c.ties[0],45)
 const young=player({played:20});kin37(young).study.matura=6
 assert.equal(pick37(young,quiet),id37('matura',0))
 young.story=id37('matura',0);chooseStory(young,1)
 assert.ok(young.kin37.done.matura)
 young.age=19
 assert.ok(times37(young).study.some(x=>x.id==='studia'))
})
test('abroad you miss home until something ties you to the place',()=>{
 const c=player({age:23})
 kin37(c)
 round37(c,quiet)
 assert.equal(lonely37(c),false)
 c.world.me=teamData.findIndex(t=>t[3]!==teamData[c.world.me][3])
 c.ties[1]=40;c.morale=60
 round37(c,quiet)
 assert.ok(lonely37(c));assert.equal(c.morale,59)
 assert.equal(times37(c).family[1][0],'Bilety dla rodziny')
 c.played++
 assert.ok(spend37(c,'family',1));assert.equal(lonely37(c),false)
 c.played+=9;assert.ok(lonely37(c))
 for(let i=0;i<5;i++){c.played++;c.energy=100;assert.ok(spend37(c,'study',0))}
 assert.equal(c.kin37.langs.length,1);assert.equal(lonely37(c),false)
})
test('a promise of a goal is settled by the very next match',()=>{
 for(const goals of [0,1]){
  const c=player({played:6});c.story=id37('trybuny',0)
  kin37(c).book.trybuny={path:[],next:0}
  assert.ok(chooseStory(c,0));assert.ok(c.kin37.stake)
  const family=c.kin37.family
  c.played++;round37(c,{score:[goals,1],goals})
  assert.equal(c.kin37.family,family+goals*8)
  c.played+=4
  assert.equal(pick37(c,quiet),id37('trybuny',goals?1:2))
 }
})
test('a child changes nights, mornings and the family table',()=>{
 const c=player({age:27,season:4,played:100,life:{since:1,home:true,engaged:true,married:true,turn:100}}),k=kin37(c)
 c.ties[3]=80;k.partner={...people37[0]}
 k.book.dziecko={path:[],next:1,due:0,year:0};c.story=id37('dziecko',1)
 const base=recovery(c)
 chooseStory(c,0)
 assert.equal(k.kid.name,'Zosia');assert.ok(nights37(c));assert.equal(recovery(c),base-3)
 c.played+=8;assert.equal(recovery(c),base)
 c.season++
 assert.equal(times37(c).family[1][0],'Wnuki u dziadków')
 assert.match(storyPanel(Object.assign(c,{story:id37('dziecko',2)})),/Zosia stawia/)
})
test('a break-up is remembered and never kills the career',()=>{
 const c=player({age:25,season:3,life:{since:1}}),k=kin37(c)
 k.partner={...people37[2]};c.ties[3]=20;c.story=id37('kryzys',0)
 chooseStory(c,1)
 assert.equal(c.life.since,undefined);assert.deepEqual(k.past,['Klara'])
 assert.equal(pick37(c,quiet),id37('rozstanie',0))
 for(let i=0;i<8;i++){c.played=i;assert.ok(!candidates37(c).some(p=>p.name==='Klara'))}
})
// A whole career played by a machine that answers and spends evenings.
const career=(seed,lazy)=>{
 let s=seed;const rnd=()=>(s=s*48271%2147483647)/2147483647
 const c=player({cash:200}),k=kin37(c),seen=new Map(),ages=[],gaps=[],last=[-9,-9]
 for(let n=0;n<900;n++){
  c.season=1+Math.floor(n/45);c.age=15+c.season;c.played++;c.cash+=12;c.stage='hub';c.energy=90
  c.highStar=Math.min(9,Math.floor(c.season/2));c.world.end=n%45===44||undefined
  c.world.fixture=n%45
  const goals=rnd()<.4?1:0;c.goals=(c.goals||0)+goals
  c.world.tenure=n
  const r={score:rnd()<.5?[1,0]:[0,1],goals,assists:0,shots:4,minutes:90}
  privateRound(c);round37(c,r,{form:c.form,ties:[...c.ties]})
  const id=pick37(c,r)
  if(id){
   const key=scene37(id).key
   if(!chains37[key].again)assert.ok(!seen.has(id)||key==='rocznica'&&k.past?.length||scene37(id).lines.some(l=>l[7]?.[0]===id%10&&l[7][2]),key+' repeated')
   seen.set(id,(seen.get(id)||0)+1);ages.push(c.age)
   // Home and the dressing room keep separate distances.
   const side=chains37[key].room?1:0
   if(!chains37[key].now)gaps.push(c.played-last[side]-side);last[side]=c.played
   if(side){c.story=id;assert.ok(chooseStory(c,Math.floor(rnd()*2))||chooseStory(c,0)||chooseStory(c,1),id+'');continue}
   c.story=id;assert.ok(chooseStory(c,Math.floor(rnd()*2))||chooseStory(c,0)||chooseStory(c,1),id+'')
  }
  if(lazy)continue
  const who=['family','friend','study','love'][Math.floor(rnd()*4)]
  if(who==='love'?!timeTogether(c,0):!spend37(c,who,0))spend37(c,'family',0)
  assert.ok([k.family,k.friend,c.morale,c.energy,...c.ties].every(x=>x>=0&&x<=100&&Number.isFinite(x)))
 }
 return {c,k,seen,ages,gaps}
}
test('twenty seasons: scenes at every age, none repeated, no deadlock',()=>{
 const all=new Set()
 for(let seed=1;seed<=24;seed++){
  const {seen,ages,gaps,k}=career(seed*7919,seed%6===0)
  for(const id of seen.keys())all.add(id)
  assert.ok(seen.size>=22,seed+': '+seen.size)
  assert.ok(ages.filter(a=>a<18).length>=4&&ages.filter(a=>a>=30).length>=3,seed+': '+ages)
  assert.ok(gaps.every(g=>g>=4))
  assert.ok(k.album.length<=160)
 }
 const missing=scenes37.map(s=>s[0]).filter(id=>!all.has(id)).map(id=>scene37(id).key+scene37(id).j)
 assert.deepEqual(missing.filter(x=>!/^(przeprowadzka|tesknota|swieta|wakacje|wkupne1|dawny|zegarek|szalik|drzwi|studio|ramka|inwestor40|kryzys40|pokolenie40|trener40|telefon40)/.test(x)),[])
})
test('the farewell shows who stayed and what comes next',()=>{
 const c=player({age:38,life:{since:1,married:true}}),k=kin37(c)
 k.partner={...people37[0]};k.kid={name:'Staś',season:2,played:0};k.family=90;k.friend=20;k.done.trener=12
 const rows=farewell37(c)
 assert.match(rows.map(r=>r.join(' ')).join('|'),/pierwszym rzędzie.*Maja i Staś.*juniorów/s)
 assert.match(rows.find(r=>r[0]==='Igor')[1],/wiadomość/)
 assert.ok(farewell37(player({age:36})).length>=3)
})
test('older saves keep their relationship and get a family',()=>{
 const c=player({age:27,life:{since:2,home:true,turn:0},arcs21:{8:{name:'Alex',path:[],trust:40}}})
 delete c.kin37
 assert.equal(kin37(c).partner.name,'Alex')
 assert.ok(c.kin37.own&&c.kin37.family>=50)
 assert.ok(optionsFor(c).every(o=>privateArt36[o[0]]))
 const names=badges(c).map(b=>b.id)
 assert.equal(new Set(names).size,names.length)
})
