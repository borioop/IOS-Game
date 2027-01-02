// v95: ten more countries of Europe: Turkey, Portugal, Belgium, Austria, Switzerland, Denmark,
// Sweden, Norway, Romania and Ireland. node --test lands95.test.mjs
// PART=1/3 runs a part of the careers, so that machines can share them.
import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {load,play,begin,checker} from './bot90.mjs'
import {plan90,clubs90,fix90} from './clubs90.mjs'
import {leagues,lands,rules90,bars90,cups90,reserve90,apart90,parent90,axis90,isClub90,clubsOf90,leagueEvents90,rounds90,yearRounds90,slice90,left90,person90,seatsOf90,firstClub90,world90,step90,derbies90,board90,pay90,rank90,own95,year90,steps96,closed95,done95,able95,climbs90} from './lands90.mjs'
import {ruleText90,legText95,split95,notes95,head95,parted90,cupText95,climb95} from './rules95.mjs'
import {teamData,team,standings,athlete,moves90,zones90,places95,ranking95,place95,part95,pause95,bye90,academy,info,upcoming,leaguePairs90,groups90} from './world.mjs'
import {final88,nobody90,arena88} from './finals88.mjs'
import {fate55} from './record55.mjs'
import {stake38} from './stakes38.mjs'
import {derby88} from './rivals88.mjs'
import {setup} from './career.mjs'
import {write90,read90} from './save90.mjs'
import {words44} from './words44.mjs'
import {pairs78,tongues78} from './lang78.mjs'
import {set44,say44} from './lang44.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here)
const run=(o,at=()=>{})=>{const wrong=[],see=checker(g,t=>wrong.push(t)),{c}=play(g,{nationality:3,...o},(name,c)=>{see(name,c);at(name,c)});assert.deepEqual(wrong,[],lands[o.origin]);return c}
const at=(code,level)=>leagues.findIndex(l=>l[1]===6+plan90.findIndex(p=>p.code===code)&&l[2]===level)
test('v95: numbers that stand in every save never move',()=>{
 // Stage 3 put six countries of the Americas behind them (lands96.test.mjs); what stood here stands.
 assert.equal(steps96[2],64);/* v96: the line-ups of 2027 bring four clubs of Norway that stand after every other club. */assert.deepEqual(leagues.slice(0,64).flatMap(l=>l[3]).filter(id=>id>1298).sort(),[1753,1754,1755,1756]);assert.ok(teamData.length>=1299);assert.equal(clubsOf90().filter(id=>id<1299).length,1054);assert.ok(world90>=5)
 assert.deepEqual(lands.slice(6,18),['Holandia','Szkocja','Turcja','Portugalia','Belgia','Austria','Szwajcaria','Dania','Szwecja','Norwegia','Rumunia','Irlandia'])
 assert.deepEqual([21,26,27,63].map(d=>leagues[d][0]),['Liga Holenderska 3','Liga Szkocka 1','Liga Turecka 3 · 1','Liga Irlandzka 1'])
 assert.equal(new Set(teamData.slice(0,1299).map(t=>t[0])).size,1299)
 for(let d=21;d<64;d++)for(const id of leagues[d][3]){assert.equal(teamData[id][3],lands[leagues[d][1]]);assert.ok(info({power:[]},id).capacity>=300)}
 const men=new Set();for(let id=692;id<1299;id++)for(let j=0;j<11;j++)men.add(person90(id,j,1));assert.equal(men.size,607*11)
 for(const [a,b] of derbies90){assert.ok(derby88(a,b)&&derby88(b,a));assert.equal(teamData[a][3],teamData[b][3])}
})
test('v95: every ladder closes and every cup has a seat for each of its clubs',()=>{
 for(const b of bars90){
  assert.equal(b.play.length,b.legs.length);if(b.prize==='euro'){assert.ok(b.d===b.upper&&leagues[b.d][2]===1);continue}/* Audit A2: groups first send so many clubs to the ladder. */let left=b.pool?b.pool.groups*b.pool.take:b.seats.length;for(const n of b.play){assert.ok(n%2===0&&n<=left,b.name);left-=n/2}assert.equal(left,1,b.name)
  // Stage 3: a seat may also be a champion, a place in a zone or the loser of another play-off (lands96b.test.mjs).
  for(const [l,place,kind] of b.seats)assert.ok(kind||place>=1&&place<=leagues[l][3].length)
 }
 // Stage 3 C1: a cup that begins in groups has the days of the groups before its ladder (lands96d.test.mjs).
 /* v96: and the two-leg rounds of the qualifying of the south, and the first phase of the state championships. */for(const c of cups90){assert.equal(c.dates.length,(c.pre?.play.length||0)+2*(c.qual?.play.length||0)+(c.pool?.rounds||0)+(c.state96?.rounds||0)+(c.legs||c.play.map(()=>1)).reduce((a,b)=>a+b),c.name);if(c.early)assert.equal(c.early.dates.length,c.early.play.length)}
 for(let d=21;d<64;d++){
  const [name,n,level]=leagues[d],below=leagues.map((l,i)=>i).filter(i=>leagues[i][1]===n&&leagues[i][2]===level+1),ups=below.reduce((s,i)=>s+rules90[i].up,0)+bars90.filter(b=>b.prize==='up'&&below.includes(b.d)).length
  // As many go down as come up. A tie moves one each way, the others are counted in the rule.
  if(below.length)assert.equal(rules90[d].down+bars90.filter(b=>b.prize==='down'&&b.d===d).length,ups,name)
  else assert.equal(rules90[d].down,0,name)
 }
})
test('v95: the words of a league are the rule of the league, in ten languages',()=>{
 const books=[['en',new Map(words44.trim().split('\n').map(l=>l.split('|')))],...tongues78.map(k=>[k,new Map(pairs78(k))])]
 const lines=new Set()
 for(let d=21;d<64;d++){
  const text=ruleText90(d),r=rules90[d],all=text.join(' ');assert.ok(text?.length,leagues[d][0])
  const two=(re,n)=>assert.equal(re.test(text[0]),n,leagues[d][0]+' '+text[0])
  if(!r.split?.merge)two(/Pierwszy klub awansuje/,r.up===1)
  /* v96: the second league of the Netherlands is closed below. */two(/nikt nie spada/,leagues[d][2]===3||leagues[d][0]==='Liga Holenderska 2')
  assert.equal(/baraż|gra o |grają o |dwumecz|jeden mecz/.test(all),bars90.some(b=>b.seats.some(([l])=>l===d||r.split?.merge&&leagues[l][1]===leagues[d][1]&&leagues[l][2]===leagues[d][2])),leagues[d][0]+' '+all)
  const s=split95(d);assert.equal(!!s,!!r.split,leagues[d][0])
  for(const t of [...text,legText95(d),...notes95(d),...(s?[...s.before,...s.after,...s.heads,...s.news]:[])])lines.add(t)
 }
 for(const c of cups90)for(const season of [1,2])for(const t of cupText95(c.land,c.name,season))lines.add(t)
 for(const t of climb95)lines.add(t)
 lines.delete("");for(const [k] of books){set44(k,'EUR');for(const t of lines){const x=say44(t);assert.notEqual(x,t,k+': '+t);assert.doesNotMatch(x,/[ąęłńśźż]/,k+': '+t)}}
 set44('pl','PLN')
})
test('v95: an academy of every country, in its own words',()=>{
 for(let origin=8;origin<18;origin++){
  for(let n=0;n<12;n++){
   const c={origin,trial:n%20,report:{seed:n*31},number:n,role:'Napastnik',ability:[40,40,40,40,40]},ids=[0,1,2].map(i=>academy(c,i));assert.equal(new Set(ids).size,3)
   for(const id of ids){assert.equal(leagues.find(l=>l[3].includes(id))[2],3);assert.equal(teamData[id][3],lands[origin]);assert.ok(!reserve90(id)&&!apart90(id))}
  }
  const c=begin(g,{seed:3+origin,origin,nationality:3});assert.equal(setup(c).academy,board90(origin));assert.ok(board90(origin).length>=7)
 }
})
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number)
for(let origin=6;origin<18;origin++)if((origin-6)%parts===part-1)test('v95: three seasons from '+lands[origin]+' keep every rule',()=>{
 const c=run({seed:origin*20+3,origin,seasons:3,style:'stay'}),w=c.world;assert.equal(w.version,world90);assert.equal(w.divisions.length,leagues.length)
 // The small text of the cloud gives the same career, letter for letter.
 assert.equal(JSON.stringify(read90(write90(c))),JSON.stringify(c))
})
const days=(w,d)=>w.calendar.filter(k=>k[1]===d).map(k=>k[0])
test('v95: tables split the way their country does it',()=>{
 let seen=new Set()
 for(const seed of [41,42,43])if(seen.size<6)run({seed,origin:9,seasons:2},(name,c)=>{
  const w=c.world
  if(name==='match')for(const d of [at('AT',1),at('DK',2),at('CH',1),at('RO',1),at('RO',2),at('PT',3)]){
   const t=w.events[d],{split}=t.rule90;if(t.round!==split.after||seen.has(d)||!t.parts90)continue
   seen.add(d);const order=standings(t);assert.deepEqual(t.parts90.map(p=>p.length).slice(0,split.merge?1:9),split.merge?[8]:split.parts.map(p=>p[0]))
   for(const [i,ids] of t.parts90.entries()){assert.ok(head95(t,d,i)&&parted90(t,d,i),leagues[d][0]);assert.equal(part95(t,ids[0]),i)}
   if(split.halve)for(const id of t.ids)assert.equal(t.table[id][0],Math.ceil(t.half90[id]/2))
   if(split.zero)for(const id of t.parts90[0])assert.equal(t.table[id][0],0)
   // The groups at the bottom count their places from one, the others go on.
   if(own95(t,1))assert.equal(Math.min(...t.parts90[1].map(id=>place95(t,id))),1);else assert.equal(Math.min(...t.parts90[1].map(id=>place95(t,id))),7)
   assert.equal(order.length,t.ids.length)
  }
 })
 assert.equal(seen.size,6)
})
test('v95: nobody is told a title or a relegation that is not certain',()=>{
 let told=0
 for(const [origin,seed] of [[9,7],[16,7],[13,7],[9,8],[16,8],[7,8],[17,8]])if(told<2)run({seed:origin*20+seed,origin,seasons:3,style:'stay'},(name,c)=>{
  const w=c.world
  if(name==='match'){
   const d=g.division(w),t=w.events[d],{now}=fate55(w)
   if(t.rule90?.split&&(t.rule90.split.halve||t.rule90.split.merge)&&!t.parts90)assert.equal(now,'')
   if(now)c.told95={now,d,season:c.season}
   assert.ok(stake38(c)?.title!=='')
  }
  if(name==='end'&&c.told95?.season===c.season){
   told++;const {now,d}=c.told95,t=w.events.find(e=>e.kind==='league'&&e.ids.includes(w.me)),was=leagues[d][2],next=leagues[w.next.findIndex(ids=>ids.includes(w.me))][2]
   if(now==='mistrzostwo')assert.equal(t.winner,w.me);if(now==='awans')assert.ok(next<was);if(now==='spadek')assert.ok(next>was);if(now==='utrzymanie')assert.ok(next<=was)
  }
  if(name==='end')delete c.told95
 })
 assert.ok(told>1)
})
test('v95: winter, rest days and the league of fifteen',()=>{
 const c=begin(g,{seed:41,origin:10,nationality:3}),w=c.world,be=at('BE',2)
 for(const code of ['AT','DK'])assert.ok(pause95(w,at(code,1))>40,code)
 assert.ok(pause95(w,at('BE',1))<=40)
 const t=w.events[be];assert.equal(t.ids.length,15);assert.equal(rounds90(t),30)
 const free={};for(let k=0;k<30;k++){const on=leaguePairs90(t,k).flat();assert.equal(on.length,14);const out=t.ids.find(id=>!on.includes(id));free[out]=(free[out]||0)+1}
 assert.ok(Object.values(free).every(n=>n===2));for(const id of t.ids)assert.equal(left90(t,id),28)
 for(let d=21;d<64;d++)if(!year90(d)||w.calendar[0][0]===0)assert.equal(days(w,d).length+(year90(d)?0:w.events[d].round),yearRounds90(d,leagues[d][3].length),leagues[d][0])
})
test('v95: Europe: places by the ranking, 108 different clubs, and a super cup from the second season',()=>{
 let supers=0;const nations=new Set()
 run({seed:61,origin:8,seasons:4},(name,c)=>{
  const w=c.world
  if(name==='end'){
   const list=ranking95(w),p=places95(w);assert.equal(new Set(list).size,18)
   assert.deepEqual([0,1,2].map(i=>p.reduce((s,x)=>s+x[i],0)),[24+2,27,27]);assert.equal(p.reduce((s,x)=>s+x[3],0),17)
   for(let i=1;i<18;i++)assert.ok(p[list[i-1]][0]+1>=p[list[i]][0])
   assert.equal(new Set(w.entries.flat()).size,108);assert.ok(w.entries.every(x=>x.length===36));assert.equal(w.quali95.length,20)
   for(const id of w.entries.flat()){assert.ok(!apart90(id)&&!reserve90(id));if(isClub90(id,w))nations.add(teamData[id][3])}
  }
  if(name==='season'){
   const t=w.events.find(e=>e.name==='Superpuchar Elity');assert.ok(t);supers++
   assert.equal(new Set(t.ids).size,2);const live={...t,pairs:[t.ids],alive:t.ids};assert.ok(nobody90(live)&&final88(live))
   const place=arena88(t,c.season,t.ids.map(team));assert.ok(place.city&&!t.ids.some(id=>team(id).startsWith(place.city)))
  }
 })
 assert.equal(supers,4);assert.equal(nations.size,18,'every country plays in Europe')
})
test('v95: a second team never plays in the league of its first team, and the two groups follow the map',()=>{
 let checked=0
 for(const origin of [11,14])run({seed:origin*20+9,origin,seasons:4,style:'stay'},(name,c)=>{
  if(name!=='season')return
  const {divisions}=c.world
  divisions.forEach((ids,d)=>{if(leagues[d][2]===2&&leagues[d][1]>7)for(const id of ids)if(reserve90(id)){checked++;assert.ok(!ids.includes(parent90(id)),team(id)+' '+leagues[d][0])}})
  for(const code of ['PT','BE','AT','SE','NO','RO']){const d=at(code,3),max=Math.max(...divisions[d].map(axis90)),min=Math.min(...divisions[d+1].map(axis90));assert.ok(max<=min,code+' '+max+' '+min)}
 })
 assert.ok(checked>0)
})
// A career of an older game, begun by the game itself with fewer countries.
const old=(stage,o)=>JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',`globalThis.LANDS90=${stage}
const {load,play}=await import(${JSON.stringify(new URL('bot90.mjs',import.meta.url).href)}),g=await load(${JSON.stringify(here)});let n=0
class Stop extends Error{}
try{play(g,{seed:7,seasons:3,...${JSON.stringify(o)}},(name,c)=>{if(name==='match'&&c.season===2&&++n===20){process.stdout.write(JSON.stringify(c));throw new Stop()}})}catch(e){if(!(e instanceof Stop))throw e}`],{maxBuffer:1e8,env:{...process.env,NODE_OPTIONS:''}}).toString())
test('v95: careers of packages 88 and 94 end their season as begun and join with the next one',()=>{
 for(const [stage,o,size] of [[0,{origin:1},21],[1,{origin:6},27],[1,{origin:0},27]]){
  const c=old(stage,o),names=c.world.events.map(e=>e.name).join(),me=c.world.me,men=new Map(),wrong=[],see=checker(g,t=>wrong.push(t));let joined=0
  if(stage)c.world.version=4
  assert.equal(c.world.divisions.length,size);const power=c.world.power.slice()
  for(const r of c.world.rosters)for(const id of r||[])if(id>0)men.set(id,athlete(c,id).name)
  // Old play-offs are kept in the old form: the game reads them as before.
  play(g,{career:c,seed:7,seasons:3},(name,c)=>{
   const w=c.world;see(name,c)
   if(c.season===2)assert.equal(w.events.map(e=>e.name).join(),names)
   if(name==='season'&&c.season===3){
    joined++;assert.equal(w.divisions.length,leagues.length);assert.equal(w.version,world90);assert.equal(w.coeff.length,lands.length)
    for(const id of [772,1298])assert.equal(w.power[id],clubs90[id-firstClub90][4])
    for(const id of Object.keys(fix90).map(Number))assert.ok(w.power[id]>=20&&w.power[id]<=99)
   }
  })
  assert.equal(joined,1);assert.deepEqual(wrong,[]);assert.ok(men.size>4000)
  for(const [id,name] of men)assert.equal(athlete(c,id).name,name)
 }
})
test('v95: the weakest league pays less, and its scorers count for less',()=>{
 assert.ok(pay90(17)<1);assert.equal(pay90(0),1);assert.equal(rank90(1),1);assert.equal(rank90(17),5);assert.ok(seatsOf90(772)>0)
})

// ---- The rules as they really are (v95) ----
test('v95: Sweden, Norway and Ireland play from spring to autumn',()=>{
 let turns=0,moved=0;const codes=['SE','NO','IE'],list=leagues.map((l,d)=>d).filter(d=>d<64&&year90(d))
 assert.deepEqual([...new Set(list.map(d=>plan90[leagues[d][1]-6].code))],codes)
 let was=null
 run({seed:287,origin:14,seasons:4,style:'stay'},(name,c)=>{
  const w=c.world
  if(name==='season'){was=w.divisions.map(x=>x.slice());for(const d of list){const t=w.events[d];assert.equal(t.year95,2025+c.season);assert.ok(t.round>=12&&t.round<rounds90(t)&&!closed95(w,d))}}
  if(name==='match'){
   const day=upcoming(c).date
   for(const d of list){
    const old=closed95(w,d);assert.equal(!!old,day>230,leagues[d][0]+' '+day)
    if(old){assert.equal(old.round,rounds90(old));assert.equal(old.winner,standings(old)[0]);assert.equal(w.events[d].year95,2026+c.season);assert.equal(done95(w)[d],old)}
   }
  }
  if(name==='end'){
   turns++;const a=c.archive.at(-1);assert.equal(a.year95,2025+c.season)
   assert.deepEqual(w.next.filter((_,d)=>year90(d)),w.divisions.filter((_,d)=>year90(d)),'nobody moves in the summer')
   if(was)moved+=list.filter(d=>was[d].some(id=>!w.divisions[d].includes(id))).length
   // The places in Europe go by the season that ended in the autumn.
   for(const code of codes)assert.ok(w.entries.flat().includes(standings(closed95(w,at(code,1)))[0]),code)
  }
 })
 assert.equal(turns,4);assert.ok(moved>10)
})
test('v95: cups with ties over two legs, and the league cup of Portugal before its reform',()=>{
 const two={Turcja:[2],Belgia:[2],Dania:[4,2],Hiszpania:[2],Włochy:[2]};let cups=0,early=0
 run({seed:77,origin:9,seasons:2},(name,c)=>{
  if(name!=='end')return
  const w=c.world
  for(const [land,want] of Object.entries(two)){
   const t=w.events.find(e=>e.name==='Puchar kraju · '+land);assert.ok(t.legs95,land);cups++
   // The final, then every round of two legs from the end: the same pairs, the other way round.
   let k=t.games.length-1;assert.ok(t.games[k].slice(0,2).includes(t.winner))
   for(const n of want.toReversed()){const back=t.games.slice(k-n,k),out=t.games.slice(k-2*n,k-n);k-=2*n;assert.deepEqual(back.map(x=>[x[1],x[0]]),out.map(x=>[x[0],x[1]]),land)}
  }
  assert.ok(!w.events.find(e=>e.name==='Puchar kraju · Portugalia').legs95,'one match since this season')
  const t=w.events.find(e=>e.name==='Puchar ligi · Portugalia');assert.equal(t.ids.length,c.season===1?8:33);early++
 })
 assert.equal(cups,10);assert.equal(early,2)
})
test('v95: Portugal gives a head start in the lower groups, Romania plays for the last place in Europe',()=>{
 let bonus=0,euro=0
 run({seed:78,origin:16,seasons:3},(name,c)=>{
  const w=c.world
  if(name==='match'&&!bonus)for(const [k,d] of [at('PT',3),at('PT',3)+1].entries()){
   const t=w.events[d];if(!t.parts90||t.round!==18)continue
   const low=t.parts90.at(-1);if(w.events[at('PT',3)].parts90[k+1]?.length!==6&&low.length!==6)continue
   const pts=low.map(id=>t.table[id][0]).sort((a,b)=>b-a);assert.ok(pts[0]<=10&&pts[5]>=0&&pts[0]>pts[5],pts.join());bonus++
  }
  if(name==='end'){
   const t=w.events.find(e=>e.bar90?.prize==='euro'),ro=at('RO',1),table=standings(w.events[ro]);euro++
   assert.deepEqual(t.ids.slice(0,2),table.slice(6,8));assert.ok(t.ids[2]===table[2]||t.ids[2]===table[3])
   assert.equal(t.games.length,2);assert.equal(t.games[0][0],table[6],'the seventh club is at home');assert.equal(t.games[1][0],t.ids[2],'the better club is at home')
   assert.ok(w.entries.flat().includes(t.winner),'the winner plays in Europe')
  }
 })
 assert.ok(bonus>0);assert.equal(euro,3)
})
test('v95: second teams climb where the rules let them',()=>{
 assert.deepEqual(plan90.slice(0,12).map((p,i)=>climbs90(leagues.findIndex(l=>l[1]===6+i&&l[2]===3))),[0,0,0,3,99,3,0,0,0,0,0,0])
 const w=begin(g,{seed:5,origin:10,nationality:3}).world,be=at('BE',3),side=w.divisions[be].find(id=>reserve90(id)&&w.divisions[at('BE',1)].includes(parent90(id)))
 const table=[side,...w.divisions[be].filter(id=>id!==side)];assert.equal(able95(w,be,table)[0],side)
 // Its first team in the second league keeps it where it is.
 const one=w.divisions[at('BE',1)],down=w.divisions[at('BE',2)];one[one.indexOf(parent90(side))]=down[0];assert.ok(!able95(w,be,table).includes(side))
 const nl=at('NL',3);assert.ok(able95(w,nl,w.divisions[nl]).every(id=>!reserve90(id)))
 assert.equal(leagues[at('IE',3)][3].length,15)
})
