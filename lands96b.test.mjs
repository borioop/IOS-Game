// Stage 3, phase B1: the real forms of the leagues of the Americas: two tournaments a season,
// titles by play-offs, zones in one league, divisions, and the ladders of Argentina and Colombia.
// node --test lands96b.test.mjs      PART=1/4 runs a part of the careers.
import test from 'node:test'
import assert from 'node:assert/strict'
import {load,play,checker} from './bot90.mjs'
import {leagues,lands,rules90,bars90,cups90,yearRounds90,year90,code90} from './lands90.mjs'
import {team,leaguePairs90,final96,year96,half96,labels96,standings,place95} from './world.mjs'
import {weeks90,clear83,groups84} from './tour83.mjs'
import {write90,read90} from './save90.mjs'
import {set44,say44} from './lang44.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here)
const codes=['BR','AR','US','MX','CO','CL'],land=code=>18+codes.indexOf(code)
const at=(code,level)=>leagues.flatMap((l,i)=>l[1]===land(code)&&l[2]===level?[i]:[])
const AR1=71,AR2=[69,70],AR3=[67,68],US1=74,US2=73,US3=72,MX1=77,MX2=76,MX3=75,CO1=81,CO2=80
const titles=d=>bars90.filter(b=>b.d===d&&b.prize==='title')
const mix=(ids,seed)=>ids.slice().sort((a,b)=>(a*7919+seed*31)%97-(b*7919+seed*31)%97||a-b)
test('B1: the numbers of the leagues as they are played',()=>{
 assert.deepEqual([AR1,US1,US2,MX1,MX2,CO1,CO2].map(d=>leagues[d][0]),['Liga Argentyńska 1','Liga Amerykańska 1','Liga Amerykańska 2','Liga Meksykańska 1','Liga Meksykańska 2','Liga Kolumbijska 1','Liga Kolumbijska 2'])
 // Two tournaments: so many rounds each, and twice that a season.
 // Audit A1, A2: from 2027 Argentina has one table of 30 and 15 rounds a tournament (29 and the round of
 // derbies, shared by the two tournaments), Colombia 20 rounds a tournament (19 and the round of derbies).
 for(const [d,n] of [[AR1,15],[MX1,17],[MX2,15],[CO1,20],[CO2,15]]){assert.equal(rules90[d].halves,n);assert.equal(yearRounds90(d,leagues[d][3].length),2*n,leagues[d][0])}
 assert.equal(rules90[MX3].halves,undefined);assert.equal(yearRounds90(MX3,18),34);assert.equal(yearRounds90(US1,30),34);assert.equal(yearRounds90(US2,24),30);assert.equal(yearRounds90(US3,18),34)
 // v96: the metropolitan group of 2027 has 23 clubs: 46 rounds, one club resting in each.
 for(const d of [...AR2,...AR3]){const n=leagues[d][3].length;assert.equal(yearRounds90(d,n),2*(n-1+n%2))}
 // A title that is played for: these leagues and no other.
 const crowned=rules90.flatMap((r,d)=>r.crown?[d]:[])
 // Stage 3 B2: Brazil 3 (league 64) has a final of its two group winners.
 assert.deepEqual(crowned,[64,US3,US2,US1,MX3,MX2,MX1,CO2,CO1,AR1].sort((a,b)=>a-b))
 assert.deepEqual(crowned,[...new Set(bars90.filter(b=>b.prize==='title').map(b=>b.d))].sort((a,b)=>a-b))
 assert.deepEqual([AR1,MX1,MX2,CO1,CO2,US1,MX3].map(labels96),[['Apertura','Clausura'],['Apertura','Clausura'],['Apertura','Clausura'],['Apertura','Finalización'],['Apertura','Finalización'],[],[]])
 for(const d of [AR1,MX1,MX2,CO1,CO2])assert.deepEqual(titles(d).map(b=>b.half),[0,1])
 for(const d of [US1,US2,US3,MX3]){assert.equal(titles(d).length,1);assert.equal(titles(d)[0].half,undefined)}
 // Zones and divisions.
 // Audit A1: Argentina 1 has no zones any more. Every club has one rival of the round of derbies.
 assert.equal(rules90[AR1].zones,undefined);assert.deepEqual(rules90[US2].zones,[12,12])
 for(const [d,first,extra] of [[AR1,7,22],[CO1,19,9]]){
  const {derby}=rules90[d],n=leagues[d][3].length
  assert.deepEqual([derby.first,derby.extra],[first,extra]);assert.equal(derby.pairs.length,n/2);assert.deepEqual(derby.pairs.flat().sort((a,b)=>a-b),leagues[d][3].slice().sort((a,b)=>a-b))
 }
 // The first pair of Argentina is of one town.
 assert.equal(team(rules90[AR1].derby.pairs[0][0]).split(' ')[0],team(rules90[AR1].derby.pairs[0][1]).split(' ')[0])
 const divs=rules90[US1].divs;assert.deepEqual(divs.map(x=>x.length),[6,6,6,6,6]);assert.equal(new Set(divs.flat()).size,30)
 // The closed leagues stay closed, and as many go down as come up.
 for(const c of ['US','MX'])for(const l of [1,2,3])for(const d of at(c,l)){assert.equal(rules90[d].up,0);assert.equal(rules90[d].down,0)}
 assert.deepEqual([AR1,...AR2,...AR3,CO1,CO2].map(d=>[rules90[d].up,rules90[d].down]),[[0,2],[0,2],[0,2],[1,0],[1,0],[0,2],[0,2]])
 assert.equal(bars90.filter(b=>AR2.includes(b.d)&&b.prize==='up').length,2);assert.equal(bars90.filter(b=>AR3.includes(b.d)&&b.prize==='up').length,2);assert.equal(bars90.filter(b=>b.d===CO2&&b.prize==='up').length,2)
})
test('B1: the ladders of every title and every way up',()=>{
 const bar=(d,half)=>titles(d).find(b=>b.half===half)
 // Mexico: eight, three steps over two legs, a level tie goes to the better side except in the final.
 for(const b of [...titles(MX1),...titles(MX2),...titles(MX3)]){assert.deepEqual([b.play,b.legs,b.edge,b.seed],[[8,4,2],[2,2,2],[1,1,0],1]);assert.deepEqual(b.seats.map(s=>s[1]),[1,8,4,5,2,7,3,6])}
 // Audit A2: Colombia has two groups of four (six rounds, everybody twice, from zero), the heads of the groups
 // are the first two of the table, and the winners of the groups play the final over two legs.
 for(const b of [...titles(CO1),...titles(CO2)]){
  assert.deepEqual([b.play,b.legs,b.edge],[[2],[2],undefined]);assert.deepEqual({...b.pool,days:0},{groups:2,size:4,rounds:6,take:1,draw:1,days:0})
  assert.equal(b.pool.days.length,6);assert.deepEqual(b.seats.map(s=>s[1]),[1,3,5,7,2,4,6,8])
 }
 // Audit A1: Argentina has the first sixteen of the one table, 1 v 16 and so on in a fixed bracket,
 // one match at the better side, the final on neutral ground in another town each time.
 for(const h of [0,1]){
  const b=bar(AR1,h);assert.deepEqual([b.play,b.legs,b.neutral],[[16,8,4,2],[1,1,1,1],1]);assert.equal(b.seats.length,16)
  for(let i=0;i<16;i+=2){const [x,y]=[b.seats[i],b.seats[i+1]];assert.equal(x[1]+y[1],17);assert.equal(x[2],undefined)}
  assert.deepEqual(b.seats.map(s=>s[1]),[1,16,8,9,4,13,5,12,2,15,7,10,3,14,6,11])
  assert.equal(b.arena[0][0],['Córdoba','La Plata'][h]);assert.equal(b.arena[1].at[0],['La Plata','Córdoba'][h]);assert.ok(new RegExp(b.arena[1].when).test(b.arena[0][0]+' Club'))
 }
 // USA: sixteen at the top, the first two steps over two legs; eight of each conference below; eight at the third level.
 assert.deepEqual([titles(US1)[0].play,titles(US1)[0].legs],[[16,8,4,2],[2,2,1,1]]);assert.deepEqual(titles(US1)[0].seats.map(s=>s[1]).sort((a,b)=>a-b),[...Array(16)].map((_,i)=>i+1))
 for(let i=0;i<16;i+=2)assert.equal(titles(US1)[0].seats[i][1]+titles(US1)[0].seats[i+1][1],17)
 assert.deepEqual([titles(US2)[0].play,titles(US2)[0].legs],[[16,8,4,2],[1,1,1,1]]);assert.deepEqual(titles(US2)[0].seats.map(s=>s[3]),[...Array(8).fill(0),...Array(8).fill(1)])
 assert.deepEqual([titles(US3)[0].play,titles(US3)[0].legs],[[8,4,2],[1,1,1]])
 // Argentina 2: the final of the winners, then places 2 to 8 and the loser of the final.
 const [final,ladder]=bars90.filter(b=>AR2.includes(b.d))
 assert.deepEqual([final.play,final.legs,final.neutral,final.seats],[[2],[1],1,[[69,1],[70,1]]])
 assert.deepEqual([ladder.play,ladder.legs,ladder.edge,ladder.seed],[[14,8,4,2],[1,2,2,2],[1,0,0,0],1]);assert.equal(ladder.seats.length,15)
 assert.deepEqual(ladder.seats.at(-1).slice(2),['l',final.name]);for(const d of AR2)assert.deepEqual(ladder.seats.filter(s=>s[0]===d&&!s[2]).map(s=>s[1]).sort((a,b)=>a-b),[2,3,4,5,6,7,8])
 for(let i=0;i<12;i+=2){assert.notEqual(ladder.seats[i][0],ladder.seats[i+1][0]);assert.equal(ladder.seats[i][1]+ladder.seats[i+1][1],10)}
 // Argentina 3: places 2 to 9 of each group, one match at the better side.
 for(const d of AR3){const b=bars90.find(b=>b.d===d);assert.deepEqual([b.play,b.legs,b.seats.map(s=>s[1])],[[8,4,2],[1,1,1],[2,9,5,6,3,8,4,7]])}
 // Colombia 2: the two champions, then the loser against the best of the year.
 const [up1,up2]=bars90.filter(b=>b.d===CO2&&b.prize==='up')
 assert.deepEqual(up1.seats,[[CO2,0,'c'],[CO2,1,'c']]);assert.deepEqual(up2.seats.map(s=>s.slice(2)),[['l',up1.name],['y',up1.name]]);assert.deepEqual([up1.legs,up2.legs],[[2],[2]])
})
// Audit B8: the rounds of a league that lie before the summer of the game (the days after the winter turn).
const springOf=d=>weeks90(yearRounds90(d,leagues[d][3].length),rules90[d].weeks||{}).filter(x=>x>230).length
test('B1: a day for every match: tournaments, their play-offs and the cups never meet',()=>{
 for(let d=64;d<85;d++){
  const r=rules90[d],n=leagues[d][3].length,total=yearRounds90(d,n),days=weeks90(total,r.weeks||{}),mine=bars90.filter(b=>b.d===d||b.seats.some(s=>s[0]===d))
  assert.equal(new Set(days).size,total,leagues[d][0]);assert.ok(days.every(x=>clear83(x)===x))
  const autumn=days.filter(x=>x<=230),spring=days.filter(x=>x>230),cup=cups90.filter(c=>c.land===leagues[d][1]).flatMap(c=>c.dates)
  // Audit B8: a league of the calendar year plays in June and July, so the second tournament begins before the summer of the game.
  if(r.halves&&year90(d))assert.ok(spring.length>=r.halves&&autumn.length+spring.length===2*r.halves&&spring[r.halves-1]<470,leagues[d][0])
  else if(r.halves)assert.deepEqual([autumn.length,spring.length],[r.halves,r.halves],leagues[d][0])
  for(const b of mine){
   const own=b.legs.flatMap((k,i)=>b.days[i].slice(0,k))
   assert.equal(new Set(own).size,own.length);assert.deepEqual(own,own.slice().sort((a,b)=>a-b));assert.ok(own.every(x=>clear83(x)===x&&!days.includes(x)&&!cup.includes(x)),b.name+' '+own)
   // After the last round of what they close, before the winter turn or the summer of the national teams.
   // (Audit B8: the play-offs of the first tournament of a year league follow its last round, not the last round before the summer.)
   const late=own[0]>230,last=late&&r.halves&&year90(d)?spring[r.halves-1]:Math.max(...(late?spring:autumn))
   assert.ok(own[0]>last,b.name);assert.ok(late?own.at(-1)<508:own.at(-1)<230,b.name)
   // A year league ends in the autumn, so only the first tournament of the next year has its play-offs in spring.
   if(year90(d))assert.equal(late,b.half===0,b.name)
   else if(b.half!=null)assert.equal(late,b.half===1,b.name)
  }
  // Play-offs of one league never share a day, unless other clubs play in them.
  const all=mine.filter(b=>b.d===d).flatMap(b=>b.legs.flatMap((k,i)=>b.days[i].slice(0,k).map(x=>x+(b.half??'')+(AR3.includes(d)||d===US2||d===US3?b.name:''))))
  if(![64,65,82,83].includes(d)&&!AR2.includes(d))assert.equal(new Set(all).size,all.length,leagues[d][0])
 }
})
test('B1: the rounds of a league with two zones, with conferences and with divisions, drawn many times',()=>{
 for(let seed=0;seed<12;seed++){
  for(const d of [AR1,US2,US1]){
   const rule=rules90[d],ids=mix(leagues[d][3],seed),t={ids,rule90:rule},total=yearRounds90(d,ids.length),per=rule.halves||total
   // The zones as a season has them: from the rule, or the clubs as they come.
   if(rule.zones){let k=0;t.zones96=seed%2&&rule.zoneIds?rule.zoneIds.map(z=>mix(z,seed)):rule.zones.map(n=>ids.slice(k,k+=n))}
   const zone=id=>t.zones96?.findIndex(z=>z.includes(id)),div=id=>rule.divs?.findIndex(z=>z.includes(id))
   const home={},all={},meet={},inHalf=[{},{}],homeHalf=[{},{}],cross={}
   for(let k=0;k<total;k++){
    const list=leaguePairs90(t,k),h=Math.floor(k/per)
    assert.equal(list.length,ids.length/2);assert.equal(new Set(list.flat()).size,ids.length,leagues[d][0]+' round '+k)
    for(const [a,b] of list){
     home[a]=(home[a]||0)+1;homeHalf[h][a]=(homeHalf[h][a]||0)+1
     for(const id of [a,b]){all[id]=(all[id]||0)+1;inHalf[h][id]=(inHalf[h][id]||0)+1}
     ;(meet[Math.min(a,b)+'-'+Math.max(a,b)]??=[]).push([a,k])
     if(rule.zones&&zone(a)!==zone(b))for(const id of [a,b])cross[id]=(cross[id]||0)+1
    }
   }
   for(const id of ids){
    assert.equal(all[id],total);assert.ok(Math.abs(home[id]-total/2)<=(rule.divs||rule.derby?1:0),leagues[d][0]+' home '+home[id])
    if(rule.halves)for(const h of [0,1]){assert.equal(inHalf[h][id],per);assert.ok(Math.abs(homeHalf[h][id]-per/2)<=1)}
   }
   // Nobody meets a club more than twice, and a second meeting is at the other ground.
   for(const list of Object.values(meet)){assert.ok(list.length<=2);if(list.length===2)assert.notEqual(list[0][0],list[1][0])}
   if(d===AR1){
    // Audit A1: one table of thirty. Everybody once a year, and the rival of the round of derbies twice:
    // in round 8 of the Apertura and, with the grounds changed, in round 8 of the Clausura.
    const {first,extra,pairs}=rule.derby,key=p=>p.slice(0,2).sort((x,y)=>x-y).join('-')
    for(const k of [first,extra])assert.deepEqual(leaguePairs90(t,k).map(key).sort(),pairs.map(key).sort(),'round '+k)
    assert.equal(Object.keys(meet).length,435)
    for(const [k,list] of Object.entries(meet))assert.equal(list.length,pairs.some(p=>key(p)===k)?2:1,k)
    for(const p of pairs)assert.deepEqual(meet[key(p)].map(m=>m[1]),[first,extra])
   }
   if(d===US2){
    for(const id of ids)assert.equal(cross[id],8)
    for(const [key,list] of Object.entries(meet)){const [x,y]=key.split('-').map(Number);assert.equal(list.length,zone(x)===zone(y)?2:1,key)}
   }
   if(d===US1)for(const [key,list] of Object.entries(meet)){const [x,y]=key.split('-').map(Number);assert.equal(list.length,div(x)===div(y)?2:1,key)}
  }
 }
})
// Audit A3: the first level of the USA rests from the middle of December to the middle of February (days 210 to 310).
test('Audit A3: the winter break of the first level of the USA',()=>{
 const days=weeks90(yearRounds90(US1,30),rules90[US1].weeks),autumn=days.filter(x=>x<=230)
 assert.equal(days.length,34);assert.equal(autumn.length,20);assert.equal(Math.max(...autumn),210);assert.equal(Math.min(...days.filter(x=>x>230)),310)
 assert.ok(!days.some(x=>x>210&&x<310));assert.ok(Math.max(...days)<=430)
 // The play-offs of the title come after the last round, as before.
 for(const b of titles(US1))assert.ok(b.days.flat().every(x=>x>Math.max(...days)),b.name)
})
// Audit A2: Colombia 1 has 20 rounds a tournament: everybody once and the round of derbies (round 10) once more.
test('Audit A2: the forty rounds of Colombia 1, drawn many times',()=>{
 for(let seed=0;seed<12;seed++){
  const rule=rules90[CO1],ids=mix(leagues[CO1][3],seed),t={ids,rule90:rule},{first,extra,pairs}=rule.derby,key=p=>p.slice(0,2).sort((x,y)=>x-y).join('-'),meet={},home={}
  assert.equal(ids.length,20);assert.equal(extra,9)
  for(let k=0;k<40;k++){
   const list=leaguePairs90(t,k);assert.equal(list.length,10);assert.equal(new Set(list.flat()).size,20,'round '+k)
   for(const [a,b] of list){home[a]=(home[a]||0)+1;(meet[key([a,b])]??=[]).push([a,k])}
  }
  // Round 10 of each tournament is the round of derbies, with the grounds changed in the second one.
  for(const k of [extra,20+extra])assert.deepEqual(leaguePairs90(t,k).map(key).sort(),pairs.map(key).sort(),'round '+k)
  assert.equal(Object.keys(meet).length,190)
  for(const [k,list] of Object.entries(meet)){
   const derby=pairs.some(p=>key(p)===k)
   // Once a tournament at the other ground; the rivals twice a tournament, once at each ground.
   assert.deepEqual(list.map(m=>Math.floor(m[1]/20)),derby?[0,0,1,1]:[0,1],k)
   assert.equal(list.filter(m=>m[0]===list[0][0]).length,list.length/2,k)
  }
  for(const id of ids)assert.ok(Math.abs(home[id]-20)<=1,'home '+home[id])
 }
})
// ---- Careers -------------------------------------------------------------------------
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number)
// What a season leaves behind in the leagues of phase B1. seen counts what happened at least once.
function watch(seen){
 let before=null,mine=null
 return (name,c)=>{
  const w=c.world
  if(name==='season'){
   // A title of the player's club is on his list once, as a championship, and counts as one trophy.
   if(mine){
    const honours=c.archive.at(-1).honors
    for(const n of new Set(mine.won))assert.equal(honours.filter(h=>h==='Mistrzostwo · '+n).length,mine.won.filter(x=>x===n).length,n+' / '+honours.join())
    assert.ok(!honours.some(h=>mine.bars.includes(h)),honours.join())
    const more=w.medals-mine.medals;assert.ok(more>=0&&more<=2,'medals '+more)
    if(mine.won.length)seen.add('my title')
   }
   mine=null;return}
  if(name!=='end')return
  {const won=w.events.filter(x=>x.bar90?.prize==='title'&&x.winner===w.me&&!x.moved96),other=w.events.filter(x=>x.kind==='league'&&x.rule90&&!x.rule90.crown&&x.winner===w.me).length
   mine={won:won.map(x=>leagues[x.d][0]),bars:won.map(x=>x.name),medals:w.medals,other}}
  assert.ok(!w.events.some(e=>e.quiet96),'play-offs nobody watched stay out of the season')
  const done=d=>year90(d)?w.events.find(e=>e.closed95===d):w.events[d]
  for(let d=64;d<85;d++){
   const e=done(d),rule=rules90[d];if(!e||e.rule90!==undefined&&JSON.stringify(e.rule90)!==JSON.stringify(rule))continue
   const n=e.ids.length,total=yearRounds90(d,n),own=w.events.filter(x=>x.bar90?.prize==='title'&&x.d===d)
   // Stage 3 B2: in Brazil 3 only the best eight play on, and Chile 3 rests one club a round (lands96c.test.mjs counts them).
   assert.equal(e.round,total,e.name);if(!rule.split?.zero)for(const id of e.ids)assert.equal(e.games.filter(x=>x[0]===id||x[1]===id).length,total-(n%2?total/n:0))
   if(rule.halves){
    const h=rule.halves
    assert.ok(e.first96,e.name)
    for(const id of e.ids){
     const first=e.first96.table[id],second=e.table[id]
     assert.equal((first[4]||0)+(first[5]||0)+(first[6]||0),h,e.name+' first');assert.equal((second[4]||0)+(second[5]||0)+(second[6]||0),h,e.name+' second')
     const row=year96(e).table[id];assert.equal(row[0],first[0]+second[0]);assert.equal(row[1]-row[2],first[1]-first[2]+second[1]-second[2])
    }
    // Both champions are known, and the table alone makes nobody champion.
    assert.equal(e.crown96?.length,2,e.name);assert.ok(e.crown96.every(id=>e.ids.includes(id)));assert.equal(e.winner,null)
    // The autumn of this season closed the second tournament, and its play-offs had the eight (sixteen) of that table.
    const bar=own.find(x=>x.bar90.half===(year90(d)?1:1))
    assert.equal(bar.winner,e.crown96[1]);seen.add('crown '+code90(leagues[d][1]))
    // Audit A1: sixteen of the one table in Argentina, eight elsewhere.
    if(!e.zones96)assert.deepEqual(bar.ids.slice().sort((a,b)=>a-b),standings(half96(e,1)).slice(0,bar.bar90.seats.length).sort((a,b)=>a-b),bar.name)
    if(!year90(d)){const first=own.find(x=>x.bar90.half===0);assert.equal(first.winner,e.crown96[0]);assert.deepEqual(first.ids.slice().sort((a,b)=>a-b),standings(half96(e,0)).slice(0,8).sort((a,b)=>a-b))}
    if(e.crown96[0]===e.crown96[1])seen.add('double')
   }else if(rule.crown){
    assert.equal(own.length,1);assert.equal(own[0].winner,e.winner);assert.deepEqual(e.crown96,[e.winner]);assert.ok(e.ids.includes(e.winner))
    seen.add('crown '+code90(leagues[d][1]))
   }
   // Stage 3 B2: Chile 3 has zones without play-offs and ends in two groups (lands96c.test.mjs).
   if(rule.zones&&own.length){
    assert.deepEqual(e.zones96.map(z=>z.length),rule.zones);assert.deepEqual(e.zones96.flat().slice().sort((a,b)=>a-b),e.ids.slice().sort((a,b)=>a-b))
    const bar=own.find(x=>x.bar90.half!==0)
    for(const z of [0,1])assert.deepEqual(bar.ids.filter(id=>e.zones96[z].includes(id)).sort((a,b)=>a-b),standings({...half96(e,1),ids:e.zones96[z],zones96:null}).slice(0,8).sort((a,b)=>a-b))
    // The list of a league with zones has every club once, a zone after a zone in every row.
    const list=standings(e);assert.equal(new Set(list).size,n);for(let i=0;i<n;i+=2)assert.notEqual(e.zones96[0].includes(list[i]),e.zones96[0].includes(list[i+1]))
    for(const id of e.ids)assert.ok(place95(e,id)>=1&&place95(e,id)<=rule.zones[0])
    // The league that runs now has its zones as well, with the same clubs where they stayed.
    const next=w.events[d];if(next!==e){assert.deepEqual(next.zones96.map(z=>z.length),rule.zones);const stay=e.zones96.map((z,i)=>z.filter(id=>next.ids.includes(id)).every(id=>next.zones96[i].includes(id)));assert.deepEqual(stay,[true,true]);seen.add('zones kept')}
   }
   if(rule.divs){
    const bar=own[0],table=standings(e),heads=rule.divs.map(div=>table.find(id=>div.includes(id)))
    assert.ok(heads.every(id=>bar.ids.includes(id)));assert.equal(new Set(bar.ids).size,16)
    assert.deepEqual(bar.ids.filter(id=>!heads.includes(id)).sort((a,b)=>a-b),table.filter(id=>!heads.includes(id)).slice(0,11).sort((a,b)=>a-b))
    seen.add('divisions')
   }
   // Who goes down is what the whole year says.
   if(rule.down&&rule.halves){
    // Stage 3 B2: with averages (rule.avg clubs go down by them) only the others are sure to be the last of the year.
    const last=final96(e).slice(-(rule.down-(rule.avg||0))||e.ids.length),now=w.divisions[d];if(!Object.values(w.saga40?.clubs||{}).some(x=>x.kind==='upadlosc'&&x.since===c.season)){assert.ok(last.every(id=>!now.includes(id))||rule.avg&&e.ids.filter(id=>!now.includes(id)).length===rule.down,e.name+' down');seen.add('down by the year')}
   }
  }
  // The title play-offs of the season: a winner each, on the list of the season's history.
  const rows=new Map(w.history.at(-1).history.map(r=>[r[0],r[1]]))
  for(const x of w.events.filter(x=>x.bar90?.prize==='title')){assert.ok(x.winner!=null,x.name);assert.equal(rows.get(x.name),x.winner,x.name)}
  // Audit B6: in the play-offs of Brazil 2 a level tie over two legs has no penalties: the higher club goes up.
  for(const x of w.events.filter(x=>x.d===65&&x.bar90?.prize==='up'&&x.games.length===2)){
   const [[a,b,p,q],[,,r,s,pens]]=x.games
   if(p+s===q+r){assert.equal(pens,null,x.name);assert.equal(x.winner,x.ids[0],x.name+' the higher place');seen.add('level BR 2')}
   else assert.equal(x.winner,p+s>q+r?a:b,x.name)
  }
  // Audit A2: two groups of four, the first two of the table apart, everybody twice from zero, and the winners in the final.
  for(const x of w.events.filter(x=>x.bar90?.pool&&x.winner!=null&&!x.walk96)){
   const groups=groups84(x),at=x.name+' '+c.season;assert.deepEqual(groups.map(ids=>ids.length),[4,4],at);assert.equal(x.games.length,26,at)
   const league=w.events.find(e=>e.closed95===x.d)||w.events[x.d],table=standings(half96(league,x.bar90.half))
   // (In the spring the league is the one of the year that runs; its first tournament is closed.)
   if(x.bar90.half===1||!year90(x.d)){
    assert.deepEqual(x.ids.slice().sort((i,j)=>i-j),table.slice(0,8).sort((i,j)=>i-j),at)
    assert.notEqual(groups.findIndex(ids=>ids.includes(table[0])),groups.findIndex(ids=>ids.includes(table[1])),at+' the heads')
   }
   const heads=groups.map(ids=>{
    const rows=new Map(ids.map(id=>[id,[0,0,0]]))
    for(const [i,j,p,q] of x.games.slice(0,24)){assert.equal(ids.includes(i),ids.includes(j),at);if(!ids.includes(i))continue;const l=rows.get(i),r=rows.get(j);l[1]+=p-q;r[1]+=q-p;l[2]+=p;r[2]+=q;if(p>q)l[0]+=3;else if(p<q)r[0]+=3;else{l[0]++;r[0]++}}
    for(const i of ids)for(const j of ids)if(i!==j)assert.equal(x.games.slice(0,24).filter(m=>m[0]===i&&m[1]===j).length,1,at+' home and away')
    const best=Math.max(...[...rows.values()].map(r=>r[0]));return ids.filter(id=>rows.get(id)[0]===best)
   })
   const final=x.games.slice(24);assert.deepEqual(final[1].slice(0,2),[final[0][1],final[0][0]],at)
   for(const id of final[0].slice(0,2))assert.ok(heads.some(ids=>ids.includes(id)),at+' '+team(id)+' won its group')
   assert.ok(final[0].slice(0,2).includes(x.winner));seen.add('groups '+code90(leagues[x.d][1]))
  }
  // Argentina 2: the loser of the final plays on, and two clubs go up.
  const final=w.events.find(x=>x.name==='Finał o awans · Liga Argentyńska 2'),ladder=w.events.find(x=>x.name==='Baraż · Liga Argentyńska 2')
  if(final&&ladder&&ladder.bar90.seats.length===15){
   const loser=final.ids.find(id=>id!==final.winner);assert.equal(ladder.ids[14],loser);assert.equal(ladder.games.length,7+8+4+2)
   assert.ok(ladder.games.slice(7,11).some(x=>x.includes(loser)));assert.notEqual(ladder.winner,final.winner)
   for(const id of [final.winner,ladder.winner])assert.ok(w.divisions[AR1].includes(id),'up '+team(id))
   // A level first match sends the better side on without penalties.
   for(const x of ladder.games.slice(0,7)){assert.equal(x[4],null);if(x[2]===x[3])seen.add('level tie')}
   seen.add('ladder AR')
  }
  // Colombia 2: the champions meet; one club with both titles goes up without a match.
  const up1=w.events.find(x=>x.name==='Finał o awans · Liga Kolumbijska 2'),up2=w.events.find(x=>x.name==='Baraż · Liga Kolumbijska 2'),co=w.events.find(e=>e.closed95===CO2)
  if(up1&&up2&&co?.crown96){
   assert.deepEqual(up1.ids,co.crown96);assert.equal(!!up1.walk96,co.crown96[0]===co.crown96[1]);assert.equal(up1.games.length,up1.walk96?0:2)
   const year=final96(co).filter(id=>id!==up1.winner)
   assert.deepEqual(up2.ids,[up1.walk96?year[1]:up1.ids.find(id=>id!==up1.winner),year[0]]);assert.equal(!!up2.walk96,up2.ids[0]===up2.ids[1])
   assert.notEqual(up1.winner,up2.winner);for(const id of [up1.winner,up2.winner])assert.ok(w.divisions[CO1].includes(id),'up '+team(id))
   seen.add(up1.walk96?'walk':up2.walk96?'walk 2':'ladder CO')
  }
 }
}
const career=(o,seen)=>{const wrong=[],see=checker(g,t=>wrong.push(t)),more=watch(seen),{c}=play(g,{nationality:3,seasons:3,...o},(name,c)=>{see(name,c);more(name,c)});assert.deepEqual([...new Set(wrong)],[],JSON.stringify(o));return c}
const list=[['AR',8],['MX',8],['CO',8],['US',8],['AR',9],['MX',9],['CO',10],['US',10],['AR',11],['MX',20],['CO',21],['US',22]]
list.forEach(([code,seed],i)=>{
 if(i%parts!==part-1)return
 test('B1: three seasons from '+code+' with seed '+seed,()=>{
  const seen=new Set(),c=career({origin:land(code),seed},seen)
  for(const k of ['crown AR','crown MX','crown CO','crown US','zones kept','divisions','down by the year','ladder AR'])assert.ok(seen.has(k),k+' / '+[...seen].join())
  assert.ok(seen.has('ladder CO')||seen.has('walk')||seen.has('walk 2'))
  assert.ok(seen.has('groups CO'),[...seen].join())
 })
})
if(part===1)test('B1: a player who wins the play-offs has the title, the trophy and the medal once',()=>{
 const seen=new Set();career({origin:land('MX'),seed:13,seasons:4,skill:2,style:'stay'},seen);assert.ok(seen.has('my title'),[...seen].join())
})
if(part===parts)test('B1: a career from Europe meets the leagues in the middle of their year',()=>{
 const seen=new Set();let first=true
 const wrong=[],see=checker(g,t=>wrong.push(t)),more=watch(seen)
 play(g,{origin:0,nationality:0,seed:9,seasons:2},(name,c)=>{
  see(name,c);more(name,c)
  if(name!=='match'||!first)return
  first=false
  const w=c.world
  for(const d of [AR1,CO1,CO2]){
   // The first tournament is played and has its champion, the second begins from nothing.
   const e=w.events[d],h=rules90[d].halves
   assert.equal(e.from95,springOf(d));assert.ok(e.from95>=h);assert.ok(e.first96);assert.ok(e.ids.includes(e.crown96[0]),e.name);assert.equal(e.crown96.length,1)
   for(const id of e.ids)assert.equal((e.first96.table[id][4]||0)+(e.first96.table[id][5]||0)+(e.first96.table[id][6]||0),h)
  }
  assert.ok(!w.events.some(e=>e.quiet96));assert.equal(w.events.filter(e=>e.name==='Apertura · Liga Argentyńska 1').length,1)
  // Audit A1: Argentina 1 has no zones.
  assert.ok(!w.events[AR1].zones96)
 })
 assert.equal(first,false);assert.deepEqual([...new Set(wrong)],[])
})
// A career saved before these rules: its year leagues began by older ones (the event keeps its own rule).
if(part===parts-1||parts===1)test('B1: a year begun by older rules ends by its table, and the new forms start with the next one',()=>{
 const wrong=[],see=checker(g,t=>wrong.push(t)),gone=['Finalización · Liga Kolumbijska 2','Finał o awans · Liga Kolumbijska 2','Baraż · Liga Kolumbijska 2','Finał o awans · Liga Argentyńska 2','Baraż · Liga Argentyńska 2']
 let aged=false,cut=false,checked=0,ups=null
 play(g,{origin:land('CO'),nationality:3,seed:8,seasons:4},(name,c)=>{
  const w=c.world
  if(c.season>=3)see(name,c)
  if(name==='match'&&c.season===1&&!cut){
   // The spring of this season was planned with a day too few for the first league of Argentina.
   cut=true;const i=w.calendar.findIndex(([day,d])=>d===AR1&&day>230);w.calendar.splice(i,1)
  }
  if(name==='end'&&c.season===1&&!aged){
   aged=true
   // Audit A1: fifteen rounds a tournament.
   const e=w.events[AR1];assert.equal(e.round,springOf(AR1));for(const id of e.ids)assert.equal(e.games.filter(x=>x[0]===id||x[1]===id).length,springOf(AR1))
   // Colombia 2 as it was: one table for the year, one club up and a play-off; Argentina 2 with other weeks.
   const co=w.events[CO2];assert.equal(co.round,springOf(CO2));assert.ok(co.first96)
   co.table=year96(co).table;delete co.first96;delete co.crown96;co.rule90={up:1,down:2,weeks:{autumn:15,to:190,from:300,extra:[55,125]},year:1}
   for(const d of AR2)w.events[d].rule90={...JSON.parse(JSON.stringify(rules90[d])),weeks:{...rules90[d].weeks,to:190}}
  }
  if(c.season===2&&name==='match'){for(const n of gone)assert.ok(!w.events.some(e=>e.name===n),n);assert.ok(w.events.some(e=>e.name==='Finalización · Liga Kolumbijska 1'))}
  if(c.season===2&&name==='end'&&!ups){
   const co=w.events.find(e=>e.closed95===CO2),ar=AR2.map(d=>w.events.find(e=>e.closed95===d))
   assert.equal(co.round,30);assert.equal(co.winner,standings(co)[0]);assert.equal(co.crown96,undefined)
   // Two clubs came down from above, so two go up: the first two of the table, and the two winners in Argentina.
   ups=[[CO1,standings(co).slice(0,2)],[AR1,ar.map(e=>standings(e)[0])]]
   for(const [d,ids] of ups)for(const id of ids)assert.ok(w.divisions[d].includes(id),team(id))
   for(let d=64;d<85;d++)assert.equal(w.divisions[d].length,leagues[d][3].length,leagues[d][0])
   // The year that began at this turn has today's rules.
   assert.deepEqual(w.events[CO2].rule90,rules90[CO2]);assert.ok(w.events[CO2].first96)
  }
  if(c.season===3&&name==='match'&&!checked){checked=1;for(const n of gone)assert.ok(w.events.some(e=>e.name===n),n)}
 })
 assert.ok(aged&&cut&&ups&&checked);assert.deepEqual([...new Set(wrong)],[])
})
// Audit A2: a career saved in the middle of the groups of a title reads back to the letter and plays on.
if(part===1)test('Audit A2: a save in the middle of the groups of Colombia',()=>{
 let found=null
 try{play(g,{seed:8,origin:land('CO'),nationality:3,seasons:2},(name,c)=>{if(name==='match'&&c.world.events.some(e=>e.bar90?.pool&&e.round>=2&&e.round<=4&&e.winner==null)){found=JSON.stringify(c);throw new Error('stop')}})}catch(e){if(e.message!=='stop')throw e}
 assert.ok(found,'no groups met')
 for(const make of [write90,x=>JSON.stringify(x)])assert.ok(JSON.stringify(read90(make(JSON.parse(found))))===found,make.name)
 const bar=JSON.parse(found).world.events.find(e=>e.bar90?.pool&&e.round>=2&&e.round<=4&&e.winner==null);assert.equal(bar.ids.length,8);assert.equal(bar.games.length,4*bar.round)
 const wrong=[],see=checker(g,t=>wrong.push(t)),seen=new Set(),more=watch(seen),c=read90(write90(JSON.parse(found))),season=c.season
 play(g,{seed:8,career:c,seasons:1},(name,c)=>{if(c.season>season)see(name,c);more(name,c)})
 const done=c.world.events.filter(e=>e.name===bar.name);assert.ok(done.length>=1);assert.ok(seen.has('groups CO'),[...seen].join())
})
if(part===parts)test('B1: every new name of play-offs and tournaments is said in ten languages',()=>{
 const names=[...new Set(bars90.filter(b=>b.d>=64).map(b=>b.name))],words=['Apertura','Clausura','Finalización']
 for(const k of ['pl','en','de','es','fr','it','pt','nl','tr','id']){
  const miss=[];set44(k,'EUR',(t,lost)=>{if(lost?.length)miss.push(t)})
  for(const n of names)assert.ok(say44(n).length>3)
  // The names of the tournaments are the same everywhere.
  for(const word of words)assert.equal(say44(word),word)
  say44('Remis daje awans wyżej rozstawionym · Tijuana');say44('Grupa A');say44('Grupa B');say44('Faza finałowa')
  assert.deepEqual([...new Set(miss)],[],k)
 }
 set44('pl','PLN')
})
