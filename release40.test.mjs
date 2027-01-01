import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,resume,setup} from './career.mjs'
import {accept,athlete,team,tools40,upcoming} from './world.mjs'
import {chooseStory} from './stories.mjs'
import {kin37,pick37,scene37,chains37,text37} from './kin37.mjs'
import {coach40,verdict40,roundCoach40,form40,styles40,chains40,kinds40,summerPage40,chronicle40,saga40} from './world40.mjs'
import {leagues} from './lands90.mjs'
import {photoNames} from './bundle.mjs'
const files=photoNames(),lore={...tools40,esc:s=>String(s)}
const clubs=leagues.flatMap(l=>l[3])
const player=(seed=1)=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,seed%3);c.event=false
 return c
}
const levels=c=>[1,2,3].map(t=>{const p=c.world.divisions.flatMap((ids,d)=>leagues[d][2]===t?ids.map(id=>c.world.power[id]):[]);return p.reduce((a,b)=>a+b)/p.length})
// Plays on until the callback says stop. Copies before the last match of a season.
function live(c,seed,until){
 let s=seed*7919+3,k=seed*10000
 const rnd=()=>(s=s*48271%2147483647)/2147483647
 for(let n=0;n<1200&&c.stage==='hub';n++){
  const g=rnd()<.5?1+(rnd()<.3):0;c.seed=++k
  assert.ok(settle(c,{seed:k,success:3,goals:g,assists:rnd()<.3?1:0,score:[g+(rnd()<.4?1:0),rnd()<.5?1:0],rating:6+rnd()*3,completedPasses:Math.floor(rnd()*7),energyUsed:20,shots:4,minutes:90}))
  if(c.story!=null)[0,1].some(i=>chooseStory(c,i))
  if(until(c,'report'))return c
  if(c.world.market?.forced)accept(c,0)
  resume(c)
  if(until(c,'hub'))return c
 }
 return c
}
test('ten seasons: every player has one club, levels hold, news make sense',()=>{
 const c=player(),start=levels(c),seen=new Set();let season=1,pages=0
 live(c,1,(c,step)=>{
  if(step!=='hub'||c.season===season)return false
  season=c.season
  const w=c.world,s=w.saga40,all=clubs.flatMap(id=>w.rosters[id])
  assert.equal(new Set(all).size,all.length,'a player in two clubs')
  assert.ok(clubs.every(id=>w.rosters[id].length===11))
  // A position group is never emptied by a sale.
  for(const id of clubs.slice(0,60))assert.deepEqual(w.rosters[id].map(p=>athlete(c,p).role),['Napastnik','Napastnik','Napastnik','Pomocnik','Pomocnik','Pomocnik','Obrońca','Obrońca','Obrońca','Obrońca','Bramkarz'])
  assert.ok(s.show&&s.news.some(x=>x.kind==='wlasciciel')&&s.news.some(x=>x.kind==='transfer'))
  for(const x of s.news){
   seen.add(x.kind)
   assert.ok(!/undefined|NaN/.test(x.text)&&team(x.id))
   if(x.kind==='transfer')assert.notEqual(x.from,x.id)
  }
  const html=summerPage40(c,lore)
  assert.ok(!/undefined|NaN/.test(html),html.match(/.{40}(undefined|NaN).{20}/)?.[0]);pages++
  assert.ok(html.length<9000)
  delete s.show
  return c.season>10
 })
 assert.equal(pages,10)
 levels(c).forEach((n,i)=>assert.ok(Math.abs(n-start[i])<4,'level '+(i+1)+' '+start[i]+' → '+n))
 for(const kind of ['wlasciciel','kryzys','pokolenie','kadra','legenda','transfer'])assert.ok(seen.has(kind),kind)
 // v95: 1059 clubs with a league instead of 502. Measured after ten seasons: 331 thousand before, 656 now;
 // a whole career of twenty seasons is 0.28 MB in iCloud, where 1 MB fits.
 // Stage 3: 1466 clubs with a league. Measured after ten seasons: 905 thousand.
 assert.ok(JSON.stringify(c.world.records).length<990000,'records '+JSON.stringify(c.world.records).length)
 assert.ok(chronicle40(c,lore).includes('Nowy właściciel'))
 assert.ok(c.world.saga40.moments.length<=60)
 // The hierarchy moves, the giants stay near the top.
 const best=clubs.slice().sort((a,b)=>c.world.power[b]-c.world.power[a]).slice(0,12)
 assert.ok(best.length===12&&c.world.power[best[0]]>=90)
 const back=JSON.parse(JSON.stringify(c));assert.deepEqual(back.world.saga40,c.world.saga40)
})
test('a player grows, holds his level and fades',()=>{
 const id=101
 assert.ok(form40(id,17)<form40(id,20)&&form40(id,20)<form40(id,25))
 assert.equal(form40(id,25),form40(id,29))
 assert.ok(form40(id,35)<form40(id,31))
 const gifts=Array.from({length:4000},(_,i)=>form40(i+1,26))
 assert.ok(gifts.filter(x=>x===10).length>20&&gifts.filter(x=>x===10).length<90)
})
test('each coach has one habit',()=>{
 const run=(style,r,before=50,now=before,age=20)=>{
  const c=player();c.age=age;c.ties[0]=now;c.log=[];c.world.coach40={club:c.world.me,name:'Adam Kos',style:styles40.findIndex(x=>x[0]===style),since:1}
  roundCoach40(c,{score:[1,0],goals:0,assists:0,rating:6.5,completedPasses:0,...r},tools40,{ties:[before]})
  return c.ties[0]
 }
 assert.equal(run('ojciec',{score:[0,1]},50,44),47);assert.equal(run('ojciec',{},50,44),44)
 assert.equal(run('zamordysta',{rating:7.5}),51);assert.equal(run('zamordysta',{rating:5.9}),49);assert.equal(run('zamordysta',{}),50)
 assert.equal(run('taktyk',{completedPasses:4}),51);assert.equal(run('taktyk',{completedPasses:3}),50)
 assert.equal(run('odkrywca',{rating:7}),51);assert.equal(run('odkrywca',{rating:7},50,50,23),50)
 assert.equal(run('wizjoner',{goals:1}),51);assert.equal(run('wizjoner',{goals:1,score:[1,1]}),50)
})
test('a sacked coach resets trust, a promoted one calls back',()=>{
 const c=player();c.log=[]
 const first=coach40(c,tools40).name;assert.ok(/^\S+ \S+/.test(first));assert.equal(coach40(c,tools40).name,first)
 let fired=0
 for(let i=0;i<60&&!fired;i++){
  const x=JSON.parse(JSON.stringify(c)),w=x.world;x.log=[];w.seed=i*7717+1;x.ties[0]=90
  // The strongest squad in the last place.
  w.power[w.me]=99;const e=w.events[w.divisions.findIndex(ids=>ids.includes(w.me))]
  for(const id of e.ids)e.table[id]=id===w.me?[0,0,0,'']:[30,30,10,'']
  if(verdict40(x,tools40,true)==='zwolniony'){fired=1;assert.equal(x.ties[0],64);assert.notEqual(w.coach40.name,first);assert.equal(x.coaches40.at(-1).name,first);assert.ok(w.coach40.fresh)}
 }
 assert.ok(fired)
 // The offer of a coach who moved up, and the reunion.
 const w=c.world;w.call40={club:clubs.find(id=>id!==w.me&&w.power[id]>w.power[w.me]+5&&w.power[id]<w.power[w.me]+12),name:'Adam Kos',style:2,season:c.season,trust:88}
 live(c,3,(c,step)=>step==='report'&&!!c.world.market)
 const i=c.world.market.offers.findIndex(o=>o.id===w.call40.club)
 assert.ok(i>=0&&c.world.market.offers[i].why.includes('Adam Kos'))
 assert.ok(accept(c,i));if(c.story!=null)[0,1].some(k=>chooseStory(c,k));resume(c)
 assert.equal(c.world.coach40.name,'Adam Kos');assert.ok(c.world.coach40.friend&&c.ties[0]>=70);assert.equal(c.world.call40,undefined)
})
test('bankruptcy frees every player and the club falls one level',()=>{
 // Bring a career to the last match of a season below the top level.
 const c=player();let ready=null
 live(c,5,(c,step)=>{
  if(step==='hub'&&c.season===2&&upcoming(c))ready=JSON.stringify(c)
  return c.season>=3
 })
 assert.ok(ready)
 let found=0
 for(let i=125;i<400&&!found;i++){
  const x=JSON.parse(ready),w=x.world;x.season=5
  // v63: the childhood club never folds under the player, so he plays for another one.
  x.home35={id:clubs.find(id=>id!==w.me),level:0,spent:0};x.folded40=undefined;w.seed=i*99991+7;w.until=9;x.ties=[60,60,60,0,0]
  for(let n=0;n<4&&!w.end;n++){
   x.seed=50+n;settle(x,{seed:50+n,success:3,goals:0,assists:0,score:[0,0],rating:6,energyUsed:20,shots:1,minutes:90})
   if(x.story!=null)[0,1].some(k=>chooseStory(x,k))
   if(w.end)break
   resume(x)
  }
  if(!w.market?.fold)continue
  found=1
  const old=w.me,m=w.market
  assert.ok(m.forced&&m.offers.length&&m.offers.every(o=>o.reaction===0&&o.id!==old))
  resume(x);assert.equal(x.stage,'report','the club is gone, so a new one is needed')
  const tier=leagues[w.next.findIndex(ids=>ids.includes(old))][2]
  assert.ok(accept(x,0));resume(x);assert.equal(x.stage,'hub')
  assert.notEqual(w.me,old);assert.equal(w.fold40,undefined);assert.equal(w.saga40.clubs[old].kind,'upadlosc')
  const now=leagues[w.divisions.findIndex(ids=>ids.includes(old))][2];assert.equal(now,Math.min(3,tier+1))
  const all=w.divisions.flat();assert.equal(new Set(all).size,all.length);assert.equal(all.length,clubs.length)
  assert.ok(setup({...x,seed:9}))
 }
 assert.ok(found,'no bankruptcy in 275 tries')
})
test('scenes of the changing club come up, have photos and read well',()=>{
 for(const [key,chain] of Object.entries(chains40)){
  const c=player();c.played=60;c.season=5;c.age=20;c.world.tenure=30;c.ties=[75,60,60,0,0]
  const s=saga40(c.world),k=kin37(c)
  // Everything else has been told, so only this chain is left.
  for(const other of Object.keys(chains37))if(other!==key)k.book[other]={path:[0],next:null,mark:chains37[other].again?.(c)}
  const kind={inwestor40:'wlasciciel',kryzys40:'kryzys',pokolenie40:'pokolenie'}[key]
  if(kind)s.clubs[c.world.me]={kind,since:5,until:9}
  else delete s.clubs[c.world.me]
  c.world.coach40={club:c.world.me,name:'Adam Kos',style:0,since:5,...(key==='trener40'?{fresh:1}:{})}
  if(key==='telefon40')c.world.call40={club:3,name:'Leon Bury',style:0,season:5,trust:90}
  c.coaches40=[{name:'Leon Bury',trust:80}]
  const id=pick37(c,{summary:{},minutes:90,score:[1,0]})
  assert.ok(id,key+' never asked');assert.equal(scene37(id).key,key)
  for(const [pic,q] of chain.lines){
   assert.ok(files.includes(pic),pic);const text=text37(c,q)
   assert.ok(!text.includes('{')&&text.length<190,text)
  }
  c.story=id;c.report={summary:{}};assert.ok(chooseStory(c,0)||chooseStory(c,1))
 }
 for(const x of Object.values(kinds40))assert.ok(files.includes(x.pic)&&x.title&&x.text)
})
