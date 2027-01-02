// Stage 3, phase C2: the cups of the two Americas, with guest clubs from the countries that have no league here.
// The main cup and the second cup of the south run by calendar year, in groups; the second takes the thirds of
// the main one into a play-off. The cup of the north is a ladder inside one game season.
// node --test lands96e.test.mjs      PART=1/4 runs a part of the careers.
import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {load,play,begin,step,options,checker} from './bot90.mjs'
import {seatsIn96,leagues,lands,cups90,newClubs90,firstClub90,guests96,codes96,isClub90,reserve90,top90,step90,world90} from './lands90.mjs'
import {team,teamData,ladder90,upcoming,final96,crowns96,standings} from './world.mjs'
import {groups84,clear83} from './tour83.mjs'
import {final88,arena88,cities88} from './finals88.mjs'
import {write90,read90} from './save90.mjs'
import {clubs90} from './clubs90.mjs'
import {words44} from './words44.mjs'
import {tie47} from './career.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here),json=JSON.stringify
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number)
const land=code=>18+['BR','AR','US','MX','CO','CL'].indexOf(code),landOf=id=>teamData[id][3]
const MAIN='Wielki Puchar Południa · Ameryka Południowa',SECOND='Puchar Dwóch Oceanów · Ameryka Południowa',SUPER='Superpuchar Południa · Ameryka Południowa',NORTH='Wielki Puchar Północy · Ameryka Północna'
const cup=name=>cups90.find(c=>c.name===name),conts=cups90.filter(c=>c.zone),count=(ids,f)=>ids.filter(f).length
const byLand=ids=>{const n={};for(const id of ids)n[landOf(id)]=(n[landOf(id)]||0)+1;return n}
const south=new Set(guests96('S').map(x=>x.id)),north=new Set(guests96('N').map(x=>x.id))

test('C2: the guests and the cups as they are written',()=>{
 // 30 clubs of six countries of the south and 16 of seven of the north, after every club with a league.
 /* v96: and four clubs of Norway of 2027 after them, then eleven of the Americas. *//* v96: and ten of Canada for its cup. *//* v96: and twenty-four of the south for the second cup. */assert.equal(clubs90.length,1110);/* v96: the 48 small clubs of the state championships come after */assert.equal(newClubs90.length,1158);assert.equal(south.size,54);assert.equal(north.size,26)
 assert.equal(Math.min(...south,...north),1707);assert.equal(Math.max(...south,...north),1801);assert.equal([...north].filter(id=>id>1752).join(),'1768,1769,1770,1771,1772,1773,1774,1775,1776,1777');assert.equal(teamData.length,1850)
 assert.deepEqual(Object.values(byLand([...south])),[9,9,9,9,9,9]);assert.deepEqual(byLand([...north]),{Kostaryka:3,Honduras:3,Panama:2,Gwatemala:2,Salwador:2,Jamajka:2,/* v96: and ten for Canada's cup */Kanada:12})
 for(const id of [...south,...north]){
  assert.ok(!leagues.some(l=>l[3].includes(id)),team(id)+' has no league');assert.ok(!isClub90(id));assert.ok(!lands.includes(landOf(id))||landOf(id)==='Kanada',team(id))
  const [name,a,b,,power,seats]=clubs90[id-firstClub90];assert.equal(team(id),name);assert.match(a+b,/^#[0-9A-F]{6}#[0-9A-F]{6}$/i);/* v96: the four regional champions of Canada's cup have small grounds (2000 to 2500) */assert.ok(power>=30&&power<=75&&seats>=(landOf(id)==='Kanada'?2000:3000),name)
 }
 assert.equal(new Set(teamData.map(t=>t[0])).size,teamData.length,'no name twice')
 assert.deepEqual(conts.map(c=>c.name),[MAIN,SECOND,SUPER,NORTH]);/* v96: and Canada's own cup after them */assert.deepEqual(cups90.slice(-5,-1),conts,'after the cups of the countries');assert.equal(cups90.at(-1).name,'Puchar Kanady')
 assert.deepEqual(codes96('S'),{BR:18,AR:19,CO:22,CL:23});assert.deepEqual(codes96('N'),{US:20,MX:21})
 const m=cup(MAIN),s=cup(SECOND),u=cup(SUPER),n=cup(NORTH)
 assert.deepEqual([m.pool,m.play,m.legs,m.places,m.guests,m.year,m.tier],[{groups:8,size:4,rounds:6,take:2},[16,8,4,2],[2,2,2,1],{BR:5,AR:5,CO:2,CL:2},12,1,1]);assert.deepEqual(m.qual,{play:[6,16,8],two:{BR:2,AR:1,CO:2,CL:2},guests:[2,1,1],more:['BR','AR']})
 assert.deepEqual([s.pool,s.play,s.legs,s.places,s.guests,s.year,s.tier,s.cross],[{groups:8,size:4,rounds:6,take:1},[16,16,8,4,2],[2,2,2,2,1],{BR:6,AR:6},0,1,2,MAIN]);assert.deepEqual(s.qual,{play:[32],first:{CO:4,CL:4},guests:4,from:4})
 assert.deepEqual([u.play,u.legs,u.year,u.tier,u.home],[[2],[2],1,3,1]);assert.deepEqual([n.play,n.legs,n.places,n.guests,n.byes,n.year,n.home],[[22,16,8,4,2],[2,2,2,2,1],{MX:6,US:6},11,5,undefined,1]);assert.deepEqual([n.canada,n.centre,n.isles,n.summer],[3,6,3,3])
 // v96: 47 clubs in the main cup (28 straight to the groups with the two holders, 19 in the qualifying); 48 in the second (32 in
 // its first stage with 24 guests, 12 of Brazil and Argentina, the 4 beaten of the last round of the main cup).
 const sum=o=>Object.values(o).reduce((a,b)=>a+b,0)
 assert.equal(sum(m.places)+m.guests+m.qual.more.length+sum(m.qual.two)+6*(m.qual.guests[1]+m.qual.guests[2]),47);assert.equal(sum(m.places)+m.guests+2,28)
 assert.equal(sum(s.places)+sum(s.qual.first)+6*s.qual.guests+s.qual.from,48)
 assert.equal(n.places.MX+n.places.US+n.canada+n.centre+n.isles+n.summer,27);assert.equal(n.guests,n.centre+n.isles+n.canada-1)
 for(const c of conts){
  const rounds=(c.pool?.rounds||0)+c.legs.reduce((a,b)=>a+b,0)+2*(c.qual?.play.length||0);assert.equal(c.dates.length,rounds,c.name);assert.equal(new Set(c.dates).size,rounds)
  // No day in a window of the national teams, none of a league (0 and 5), of a cup of a country (6) or of play-offs (2, 8).
  for(const d of c.dates){assert.equal(clear83(d),d,c.name+' '+d);assert.ok([3,7].includes(d%10),c.name+' '+d)}
  assert.equal(c.land,undefined,'no country owns it');assert.ok(c.need>=18)
 }
 // The groups from April to May, the ladder from the end of July, the finals one match in November, a week apart.
 // v96: the qualifying before them: two legs a round in February and March (the first stage of the second cup with the last round of the main one).
 assert.deepEqual(m.dates.slice(0,6),[303,313,323,333,343,353]);assert.deepEqual(s.dates.slice(0,2),[343,353])
 for(const c of [m,s].map(c=>({...c,dates:c.dates.slice(2*c.qual.play.length)}))){assert.deepEqual(c.dates.slice(0,6),[403,413,423,433,453,473]);assert.ok(c.dates.slice(6).every((d,i,a)=>d<230&&(!i||d>a[i-1])),c.name);assert.equal(c.finals.length,6)}
 assert.deepEqual([s.dates.slice(8,10),s.dates.at(-1),m.dates.at(-1)],[[3,7],183,193])
 // Nobody can play in both on one day after the groups: the thirds of the main cup are out of it by then.
 assert.deepEqual(u.dates,[323,333]);assert.ok(n.dates[0]>290&&n.dates.at(-1)>480&&n.dates.at(-1)<500,'February to the first days of June')
 // The names are in every language, and none of them is a real one.
 const text=String(words44)
 for(const c of conts){const [name,where]=c.name.split(' · ');assert.ok(text.includes('\n'+name+'|'),name);assert.ok(text.includes('\n'+where+'|'));assert.doesNotMatch(c.name,/Libertadores|Sudamericana|Recopa|Champions|CONMEBOL|CONCACAF|Copa/i)}
 for(const c of [m,s])for(const [city] of c.finals)assert.ok(cities88.includes(city))
})
test('C2: an older world has neither the guests nor these cups',()=>{
 for(const stage of [1,2]){
  const out=execFileSync(process.execPath,['--input-type=module','-e',`globalThis.LANDS90=${stage}
const {cups90,newClubs90,guests96}=await import(${json(new URL('lands90.mjs',import.meta.url).href)}),{teamData}=await import(${json(new URL('world.mjs',import.meta.url).href)})
process.stdout.write(JSON.stringify([cups90.filter(c=>c.zone).length,newClubs90.filter(c=>typeof c[3]==='string').length,guests96('S').length+guests96('N').length,teamData.filter(t=>t[6]).length]))`],{env:{...process.env,NODE_OPTIONS:''}}).toString()
  assert.equal(out,'[0,0,0,0]','stage '+stage)
 }
})
// The table of a group counted by hand: [id, points, goal difference, goals], the best first.
function table(ids,games){
 const t=new Map(ids.map(id=>[id,[id,0,0,0]]))
 for(const [a,b,x,y] of games){const l=t.get(a),r=t.get(b);if(!l||!r)continue;l[2]+=x-y;r[2]+=y-x;l[3]+=x;r[3]+=y;if(x>y)l[1]+=3;else if(x<y)r[1]+=3;else{l[1]++;r[1]++}}
 return [...t.values()].sort((a,b)=>b[1]-a[1]||b[2]-a[2]||b[3]-a[3])
}
// v96: the qualifying of the south, two legs a round. The main cup: six guests (the fourth seats of six countries) in round 1,
// their three winners and thirteen more in round 2, where the stronger half of those thirteen is at home in the return, and
// the ladder of round 3; its four winners go to the groups, its four beaten to the second cup. The second cup: two clubs
// of one country in each tie of its first stage. Level after two matches: penalties at once.
function qual(w,e,at){
 const main=e.cont96===1,pre=e.pre96,entrants=e.all96||e.ids
 assert.deepEqual(pre,main?[6,6,16,16,8,8]:[32,32],at);assert.equal(e.legs96,1)
 assert.equal(entrants.length,main?47:48,at);assert.equal(new Set(entrants).size,entrants.length,at)
 let k=0,alive=new Set(entrants),won=[]
 for(let r=0;r<pre.length;r+=2){
  if(e.round<=r)break
  const n=pre[r],one=e.games.slice(k,k+n/2),two=e.games.slice(k+n/2,k+n);assert.equal(one.length,n/2,at+' round '+r)
  for(const [a,b] of one){assert.ok(alive.has(a)&&alive.has(b),at);if(!main)assert.equal(landOf(a),landOf(b),at+' one country: '+team(a)+' '+team(b))}
  if(main&&!r){assert.ok(one.flat().slice(0,0)&&one.every(([a,b])=>south.has(a)&&south.has(b)),at);assert.equal(new Set(one.flatMap(x=>x.slice(0,2)).map(landOf)).size,6,at+' six countries')}
  if(main&&r===2)for(const [a,b] of one)assert.ok(!won.includes(b),at+' a club that comes in with round 2 is at home in the return')
  if(main&&r===4)one.forEach(([a,b],i)=>assert.deepEqual([a,b].sort(),won.slice(2*i,2*i+2).sort(),at+' the ladder of round 3'))
  if(e.round<r+2){k+=one.length;break}
  won=[]
  two.forEach(([a,b,x,y,p],i)=>{
   assert.deepEqual([a,b],[one[i][1],one[i][0]],at+' the return');const diff=x-y+one[i][3]-one[i][2],win=p??(diff>0?a:b)
   if(p==null)assert.ok(diff!==0,at+' level');else assert.equal(diff,0,at+' penalties at once');won.push(win);alive.delete(win===a?b:a)
  })
  k+=n
 }
 if(e.round<pre.length)return
 // After the qualifying the groups: 32 clubs, the four of the last round of the main cup among them.
 assert.equal(e.ids.length,32,at);for(const id of e.ids)assert.ok(alive.has(id)||!main&&w.events.some(x=>x.cont96===1&&x.year96===e.year96&&x.out96?.includes(id)),at+' '+team(id))
 if(main){assert.equal(e.out96.length,4);for(const id of won)assert.ok(e.ids.includes(id),at);const second=w.events.find(x=>x.cont96===2&&x.zone96===e.zone96&&x.year96===e.year96);if(second?.round>=2)for(const id of e.out96)assert.ok(second.ids.includes(id),at+' beaten into the second cup')}
}
// One cup of the south or of the north, whatever its state.
function look(w,e,at){
 if(e.legs96){qual(w,e,at);if(e.round<e.pre96.length)return;const n=e.pre96.reduce((a,x)=>a+x/2,0);e={...e,games:e.games.slice(n),round:e.round-e.pre96.length,...(e.games96?{games96:e.games96-n}:{}),pre96:undefined,legs96:undefined,phase:e.phase-e.pre96.length}}
 const c=cup(e.name),pool=c.pool,size=pool?32:c.tier===3?2:27
 assert.equal(e.kind,'cup',at);assert.equal(e.cont96,c.tier);assert.equal(e.zone96,c.zone);assert.equal(e.ids.length,size,at);assert.equal(new Set(e.ids).size,size,at)
 assert.ok(!e.ids.some(reserve90),at+' no second team');assert.deepEqual(e.play90,c.play);assert.deepEqual(e.legs95,c.legs)
 // v96: both continents go straight to penalties in a level two-legged tie (extra time only in the final); the north counts the goals away first.
 assert.deepEqual([!!e.short84,!!e.away96],[c.tier<3,c.zone==='N'],at)
 const guests=c.zone==='S'?south:north
 for(const id of e.ids)assert.ok(guests.has(id)||Object.values(codes96(c.zone)).includes(lands.indexOf(landOf(id))),at+' '+team(id)+' is from this continent')
 let k=0,after=new Set(e.ids)
 if(pool){
  const groups=groups84(e);assert.equal(groups.length,8,at);for(const ids of groups)assert.equal(ids.length,4)
  // Pots by strength do not put three clubs of one country together. (Audit: the draw now repairs itself, world.mjs.)
  for(const ids of groups)assert.ok(Math.max(...Object.values(byLand(ids)))<=2,at+' '+ids.map(team))
  const done=Math.min(e.round,6);k=done*16
  for(let r=0;r<done;r++)for(const [a,b] of e.games.slice(r*16,r*16+16))assert.equal(groups.findIndex(ids=>ids.includes(a)),groups.findIndex(ids=>ids.includes(b)),at)
  if(e.round<6){assert.equal(ladder90(e).length,0);return}
  for(const ids of groups)for(const a of ids)for(const b of ids)if(a!==b)assert.equal(count(e.games.slice(0,96),x=>x[0]===a&&x[1]===b),1,at+' home and away')
  assert.equal(e.games96,96,at)
  const tables=groups.map(ids=>table(ids,e.games.slice(0,96)))
  for(const [i,ids] of groups.entries())assert.deepEqual(standings(e).filter(id=>ids.includes(id)).map(id=>e.table[id][0]),tables[i].map(x=>x[1]),at+' points of group '+i)
  const first=e.games.slice(96,96+c.play[0]/2)
  if(c.tier===1){
   // The first two go on; a winner of a group is away first, against the second of another group.
   after=new Set(tables.flatMap(t=>[t[0][0],t[1][0]]))
   // Audit B1: the last sixteen are drawn, a winner against a second, and two clubs of one group may meet again.
   if(first.length)for(const [a,b] of first){const ga=groups.findIndex(ids=>ids.includes(a)),gb=groups.findIndex(ids=>ids.includes(b));assert.equal(tables[gb][0][1],e.table[b][0],at+' the winner of a group is at home in the return');assert.equal(tables[ga][1][1],e.table[a][0],at+' against a second')}
  }else{
   // The winners wait for the last sixteen. The seconds meet the thirds of the main cup of that year, who are at home first.
   const main=w.events.find(x=>x.name===MAIN&&x.year96===e.year96);assert.ok(main,at)
   if(main.round>=main.phase){
    const thirds=groups84(main).map(ids=>standings(main).filter(id=>ids.includes(id))[2])
    assert.deepEqual([...e.more96].sort(),thirds.slice().sort(),at+' the thirds of the main cup');assert.ok(!e.more96.some(id=>e.ids.includes(id)))
    const seconds=tables.map(t=>t[1][0]),winners=tables.map(t=>t[0][0])
    for(const [i,t] of tables.entries()){assert.equal(e.table[seconds[i]][0],t[1][1]);assert.equal(e.table[winners[i]][0],t[0][1])}
    after=new Set([...e.more96,...tables.flatMap(t=>[t[0][0],t[1][0]])])
    if(first.length){
     assert.equal(first.length,8);for(const [a,b] of first){assert.ok(e.more96.includes(a),at+' a third is at home first');assert.ok(!e.more96.includes(b)&&!winners.includes(b)&&e.ids.includes(b),at)}
     assert.ok(!first.flat().slice(0,2).some(id=>winners.includes(id)))
    }
    // The last sixteen: a winner of a group against a club that came through, and at home in the return.
    const next=e.games.slice(96+16,96+16+8)
    if(next.length)for(const [a,b] of next){assert.ok(winners.includes(b),at+' '+team(b));assert.ok(!winners.includes(a),at)}
   }
  }
 }else if(c.byes){
  // Five wait: the best of the countries with leagues and the best guest. The other 22 play the first round.
  const byes=e.ids.slice(-5),first=e.games.slice(0,11);// Audit B2: who waits by the rules of 2027: a champion of Mexico, the play-off winner of the USA, the best of Central America, the best of the Caribbean and one more of the two leagues.
  assert.equal(count(byes,id=>north.has(id)),2,at);assert.ok(byes.some(id=>landOf(id)==='Meksyk')&&byes.some(id=>['USA','Kanada'].includes(landOf(id)))&&byes.some(id=>landOf(id)==='Jamajka'),at)
  assert.equal(count(e.ids,id=>landOf(id)==='Meksyk')+count(e.ids,id=>['USA'].includes(landOf(id)))+count(e.ids,id=>landOf(id)==='Kanada'),18,at);/* v96: Canada's three seats: the winner of its cup first, then its own clubs; the winner may be one of them (three) or a club of the league of the USA (two). */assert.ok([2,3].includes(count(e.ids,id=>landOf(id)==='Kanada'&&north.has(id))),at);assert.equal(count(e.ids,id=>landOf(id)==='Jamajka'),2,at);assert.ok([11,12].includes(count(e.ids,id=>north.has(id))),at)
  for(const x of first)for(const id of x.slice(0,2))assert.ok(!byes.includes(id),at+' '+team(id)+' waits')
  if(e.round>2)for(const id of byes)assert.ok(e.games.slice(22,30).some(x=>x.includes(id)),at+' '+team(id)+' comes in with the last sixteen')
 }
 // The ladder: every round has the clubs it should, a return has the pairs of the first match turned.
 const from=pool?6:0,alive=after
 // Audit B1: one draw. After it the winners of neighbouring ties meet, and in the main cup of the south the club
 // with the better record in its group (a winner before a second, then points, goal difference, goals) is at home in the return.
 let last=null
 const heads=pool?new Set(groups84(e).map(ids=>standings(e).filter(id=>ids.includes(id))[0])):null,record=id=>[heads.has(id)?0:1,-e.table[id][0],e.table[id][2]-e.table[id][1],-e.table[id][1]]
 const better=(a,b)=>{const x=record(a),y=record(b),i=x.findIndex((v,i)=>v!==y[i]);return i<0?0:x[i]-y[i]}
 c.play.forEach((m,s)=>{
  for(let leg=0;leg<c.legs[s];leg++){
   const r=from+c.legs.slice(0,s).reduce((a,b)=>a+b,0)+leg;if(r>=e.round)return
   assert.deepEqual(step90(e,r),{step:s,leg,legs:c.legs[s]},at)
   const round=e.games.slice(k,k+m/2);k+=m/2;assert.equal(round.length,m/2,at+' step '+s);assert.equal(new Set(round.flatMap(x=>x.slice(0,2))).size,m,at+' step '+s)
   for(const x of round)for(const id of x.slice(0,2))assert.ok(alive.has(id),at+' out already '+team(id))
   if(leg){const before=e.games.slice(k-m,k-m/2);round.forEach(([a,b],i)=>assert.deepEqual([a,b],[before[i][1],before[i][0]],at+' return'))}
   if(!leg&&last?.length===m)round.forEach(([a,b],i)=>assert.deepEqual([a,b].sort((x,y)=>x-y),[last[2*i],last[2*i+1]].sort((x,y)=>x-y),at+' the bracket at step '+s))
   if(!leg&&c.tier===1&&pool&&s&&c.legs[s]===2)for(const [a,b] of round)assert.ok(better(b,a)<=0,at+' the better record is at home in the return: '+team(b)+' / '+team(a))
   if(leg===c.legs[s]-1)last=[]
   if(leg===c.legs[s]-1)for(const [i,x] of round.entries()){
    const [a,b,p,q,pens]=x,was=leg?e.games[k-m+i]:null,diff=p-q+(was?was[3]-was[2]:0),away=e.away96&&was?Math.sign(was[3]-q):0,winner=pens??(diff>0||!diff&&away>0?a:b);last.push(winner)
    // v96: in the north a level tie goes by the goals away first (those of the visitors of each match), then to penalties.
    if(pens==null)assert.ok(diff!==0||away!==0,at+' level');else assert.ok(diff===0&&!away,at+' penalties')
    alive.delete(winner===a?b:a)
   }
  }
 })
 assert.equal(k,e.games.length,at+' games')
 if(e.winner!=null){
  // The main cup ends after 13 rounds and 125 matches, the second after 15 and 141, the north after 9 and 51.
  assert.deepEqual([e.round,e.games.length],{[MAIN]:[13,125],[SECOND]:[15,141],[SUPER]:[2,2],[NORTH]:[9,51]}[e.name],at)
  const left=[...alive].filter(id=>pool?e.games.slice(96).some(x=>x.includes(id)):true)
  assert.ok(left.includes(e.winner),at);assert.ok(e.games.at(-1).slice(0,2).includes(e.winner),at)
  const list=ladder90(e);assert.match(list[0][0],/^Finał/,at)
  if(e.name===SECOND)assert.ok(list.some(x=>/^Baraż o 1\/8 finału · Pierwszy mecz$/.test(x[0]))&&list.some(x=>/^1\/8 finału · Rewanż$/.test(x[0])),list.map(x=>x[0]).join())
  if(e.name===NORTH)assert.ok(list.some(x=>/^Pierwsza runda · Rewanż$/.test(x[0]))&&list.some(x=>/^1\/8 finału/.test(x[0])),list.map(x=>x[0]).join())
 }
}
test('C2: a new career finds the cups of both continents, whatever the seed',()=>{
 for(let seed=1;seed<=12;seed++){
  const c=begin(g,{seed,origin:land(['BR','AR','US','MX','CO','CL'][seed%6])}),w=c.world,now=w.events.filter(e=>e.cont96)
  assert.deepEqual(now.map(e=>e.name),[MAIN,SECOND,NORTH],'seed '+seed)
  const [m,s,n]=now
  // The spring of the year that runs was played in silence: the groups are over, the ladder waits for the autumn.
  for(const e of [m,s]){
   // (The play-off of the second cup is in the first days of August, before the player's first match.)
   assert.equal(e.year96,2026);assert.ok(e===m?e.round===12:e.round>=8&&e.round<=10,e.name+' '+e.round);assert.equal(e.winner,undefined);look(w,e,'seed '+seed+' '+e.name)
   const i=w.events.indexOf(e);assert.deepEqual(w.calendar.filter(x=>x[1]===i).map(x=>x[0]),cup(e.name).dates.slice(e.round),e.name)
  }
  assert.equal(n.round,0);assert.deepEqual(w.calendar.filter(x=>x[1]===w.events.indexOf(n)).map(x=>x[0]),cup(NORTH).dates);look(w,n,'seed '+seed+' north')
  // v96: everybody who came in, the qualifying included; the second cup without the four beaten of the main cup.
  const M=m.all96,S=s.all96.filter(id=>!m.out96.includes(id))
  assert.ok(!M.some(id=>S.includes(id)),'nobody in both')
  // The strongest clubs of every country, the main cup first: 8 of Brazil and 7 of Argentina with the seats of the holders.
  const ours=byLand(M.filter(id=>!south.has(id)));assert.ok(ours.Brazylia>=7&&ours.Argentyna>=6&&ours.Kolumbia>=4&&ours.Chile>=4,json(ours));assert.deepEqual(byLand(S.filter(id=>!south.has(id))),{Brazylia:6,Argentyna:6,Kolumbia:4,Chile:4})
  assert.equal(M.length,47);assert.equal(count(S,id=>south.has(id)),24)
  for(const n of Object.values(byLand(M.filter(id=>south.has(id)))))assert.ok(n>=4&&n<=5,'four seats of every guest country, five with a holder')
  for(const n of Object.values(byLand(S.filter(id=>south.has(id)))))assert.equal(n,4,'four clubs of every guest country in the second cup')
  for(const name of ['Brazylia','Argentyna','Kolumbia','Chile']){
   const d=top90(lands.indexOf(name)),of=e=>(e===m?M:e===s?S:e.ids).filter(id=>landOf(id)===name),weak=Math.min(...of(m).map(id=>w.power[id]))
   assert.ok(of(m).every(id=>w.divisions[d].includes(id)),name+' from the first level');assert.ok(of(s).every(id=>w.power[id]<=weak),name+' the best in the main cup')
   assert.ok(w.divisions[d].filter(id=>!reserve90(id)&&!M.includes(id)&&!S.includes(id)).every(id=>w.power[id]<=Math.min(...of(s).map(id=>w.power[id]))),name+' the next in the second')
  }
  // Audit B2: six of Mexico and six of the USA, one of Canada and three more of the two leagues; eleven guests.
  {const mx=count(n.ids,id=>!north.has(id)&&landOf(id)==='Meksyk');assert.ok(mx>=6&&mx<=9,'Mexico '+mx);assert.equal(count(n.ids,id=>!north.has(id)),16);assert.equal(count(n.ids,id=>north.has(id)),11)}
  assert.ok(n.ids.some(id=>cup('Puchar kraju · USA').out.includes(id)),'a club of Canada from the league of the USA')
  // Every guest has an eleven and a strength, and the names of its men are of its language.
  for(const id of [...south,...north]){assert.equal(w.rosters[id].length,11);assert.equal(w.power[id],clubs90[id-firstClub90][4])}
  // Nothing of the quiet spring is news.
  assert.ok(!c.log.some(t=>/Puchar/.test(t)),c.log.join())
 }
})
// A game season seen at its end: the cups that closed in it and those that began.
function watch(seen,state){
 return (name,c)=>{
  const w=c.world
  if(name==='match'){
   const f=upcoming(c),t=f.t
   if(t.cont96){
    seen.add('played '+t.name.split(' · ')[0])
    if(t.pool96&&t.round<t.phase&&!(t.pre96?.length>t.round)){assert.match(f.stage,/^Faza grupowa \d$/);seen.add('group match')}
    // v96: the qualifying of the south, two legs a round.
    if(t.legs96&&t.pre96.length>t.round){assert.match(f.stage,/^(Runda wstępna|Runda [23]) · (pierwszy mecz|rewanż)$/);seen.add('qualifying')}
    if(t.round>=t.phase&&t.pairs.length===1&&t.alive.length===2&&t.cont96<3){
     // The finals of the south are on neutral ground, in a town of the list; the north ends at a finalist's.
     assert.equal(final88(t),!cup(t.name).home,t.name);assert.equal(!!f.neutral88,!cup(t.name).home)
     if(f.neutral88){const a=arena88(t,c.season,[team(f.me),team(f.opponent)]);assert.ok(cup(t.name).finals.some(v=>v[0]===a.city),a.city)}
     seen.add('final '+t.name.split(' · ')[0])
    }
   }
   return
  }
  if(name!=='end')return
  const find=(x,year)=>w.events.filter(e=>e.name===x&&e.year96===year)
  for(const x of [MAIN,SECOND]){
   const all=w.events.filter(e=>e.name===x),[done]=find(x,2025+c.season),[open]=find(x,2026+c.season)
   assert.equal(all.length,2,x+' '+c.season);assert.ok(done.winner!=null,x+' '+c.season);assert.equal(open.winner,undefined);/* v96: the qualifying and the groups */assert.equal(open.round,open.phase,x)
   look(w,done,'season '+c.season+' '+x);look(w,open,'season '+c.season+' '+x+' open')
   const rows=w.history.at(-1).history.filter(r=>r[0]===x);assert.equal(rows.length,1,x);assert.equal(rows[0][1],done.winner,x)
   // The cup is an honour of the player only when his club won it (and he played in it: the rule of every cup).
   if(done.winner===w.me)seen.add('won');else assert.ok(!c.archive.at(-1).honors.includes(x),x)
  }
  const [m0]=find(MAIN,2025+c.season),[s0]=find(SECOND,2025+c.season),[m1]=find(MAIN,2026+c.season),[s1]=find(SECOND,2026+c.season)
  // v96: everybody who came in, the qualifying included; the second cup without the four beaten of the main cup.
  const M1=m1.all96||m1.ids,S1=(s1.all96||s1.ids).filter(id=>!m1.out96?.includes(id))
  assert.ok(!M1.some(id=>S1.includes(id)),'nobody in both')
  // The winners of both cups play the main one of the next year, whatever their league says.
  assert.ok(M1.includes(m0.winner)&&M1.includes(s0.winner),'the holders are in')
  // The two of them meet in February, over two matches, the winner of the second cup at home first.
  const sup=w.events.find(e=>e.name===SUPER)
  if(m0.winner===s0.winner)assert.equal(sup,undefined)
  else{assert.equal(sup.year96,2026+c.season);assert.deepEqual(sup.ids,[s0.winner,m0.winner]);assert.equal(sup.games.length,2);assert.deepEqual(sup.games[0].slice(0,2),[s0.winner,m0.winner]);assert.ok(sup.ids.includes(sup.winner));look(w,sup,'season '+c.season+' super')}
  // Who plays the cups of the year that began: the champions of the year that ended and the best of its table.
  for(const [code,n] of Object.entries(codes96('S'))){
   const d=top90(n),old=w.events.find(e=>e.closed95===d);assert.ok(old,'the closed year of '+code)
   const order=final96(old),champs=old.rule90?.crown&&crowns96(old).length?crowns96(old):[order[0]],mine=M1.filter(id=>lands.indexOf(landOf(id))===n),theirs=S1.filter(id=>lands.indexOf(landOf(id))===n)
   for(const id of champs)assert.ok(M1.includes(id),code+' the champion '+team(id))
      assert.ok(mine.length>=seatsIn96(cup(MAIN),code)&&mine.length<=seatsIn96(cup(MAIN),code)+2,code+' '+mine.length);assert.equal(theirs.length,seatsIn96(cup(SECOND),code),code)
   // A holder and the winner of a cup of the country can come from a lower level, as in life; nobody else.
   // (Audit B13: Chile's league cup ends in July now, after the cups of the continent were filled in January:
   // its winner of the year before is the one with a place; that cup is kept among the events to be looked at.)
   const past=x=>x.dates.every(d=>d>230)?w.events.find(e=>e.name===x.name&&e.kept96)?.winner:w.events.findLast(e=>e.name===x.name&&e.winner!=null)?.winner
   const cups=cups90.filter(x=>x.land===n).map(past)
   for(const id of [...mine,...theirs])assert.ok(placed.has(id)||old.ids.includes(id)||cups.includes(id)||id===m0.winner||id===s0.winner,code+' '+team(id)+' played the first level last year')
   // Whoever is in the main cup by the table stands above everybody of the second cup who is there by the table.
   const byTable=ids=>ids.filter(id=>old.ids.includes(id)&&!champs.includes(id)&&!cups.includes(id)&&id!==m0.winner&&id!==s0.winner)
   if(byTable(mine).length&&byTable(theirs).length)assert.ok(Math.max(...byTable(mine).map(id=>order.indexOf(id)))<Math.min(...byTable(theirs).map(id=>order.indexOf(id))),code+' the table')
   // The winner of the cup of Brazil and of Argentina and of the league cup of Chile plays the main cup. The cup of
   // Colombia and of Chile gives a place in the second one, unless the league gave its winner the main cup.
   const won=cups[code==='CL'?1:0],low=['CO','CL'].includes(code)&&cups[0]
   if(code!=='CO'&&won!=null&&!reserve90(won))assert.ok(M1.includes(won),code+' the cup winner '+team(won))
   if(low!=null&&low!==false&&!reserve90(low))assert.ok(M1.includes(low)||S1.includes(low),code+' the cup winner '+team(low))
  }
  assert.equal(count(M1,id=>south.has(id))+count(M1,id=>!south.has(id)),47)
  // The north: one cup a season, with the clubs of the league year before it.
  const nc=w.events.filter(e=>e.name===NORTH);assert.equal(nc.length,1);assert.ok(nc[0].winner!=null,'north '+c.season);look(w,nc[0],'season '+c.season+' north')
  assert.equal(w.history.at(-1).history.filter(r=>r[0]===NORTH)[0][1],nc[0].winner)
  if(state.mx){
   const mx=nc[0].ids.filter(id=>landOf(id)==='Meksyk'&&!north.has(id));for(const id of state.mx)assert.ok(mx.includes(id),'the six of Mexico: both champions and the table '+team(id));assert.ok(mx.length>=6&&mx.length<=9);assert.ok(state.us==null||nc[0].ids.includes(state.us),'the champion of the USA '+team(state.us))
  }
  const MX=w.events[top90(land('MX'))],US=w.events[top90(land('US'))]
  state.mx=[...new Set([...crowns96(MX),...final96(MX)])].slice(0,6);const ca=cups90.find(c=>c.land===land('US')&&c.out)?.out||[]
  // v96: a Canadian club of the league of the USA gets its seat through Canada's cup, as in life: the seat of the
  // champion then goes to the best club based in the USA.
  state.us=crowns96(US).filter(id=>!ca.includes(id)).at(-1)??final96(US).find(id=>!ca.includes(id))
  seen.add('year '+c.season)
 }
}
// Four years in a row from every country, with the checker of the whole world.
const careers=[['BR',61],['AR',62],['US',63],['MX',64],['CO',65],['CL',66]]
careers.forEach(([code,seed],i)=>{
 if(i%parts!==part-1)return
 test('C2: four seasons from '+code+' with seed '+seed,()=>{
  const wrong=[],seen=new Set(),see=checker(g,t=>wrong.push(t)),mineToo=watch(seen,{})
  play(g,{seed,origin:land(code),nationality:3,seasons:4},(name,c)=>{see(name,c);mineToo(name,c)})
  assert.deepEqual([...new Set(wrong)],[]);for(const k of [1,2,3,4])assert.ok(seen.has('year '+k),'year '+k)
 })
})
// The player himself in these cups. Seeds found by trying: the bot's club has to be good enough in the right year.
// BR 16: four matches of a group of the second cup. US 2: he joins a club of the cup of the north and plays it from the
// first round to the final at a finalist's ground. AR 7: he joins a holder of a cup of the south, plays the two
// matches of the winners and six of a group of the main cup.
// Stage 3D: offers across an ocean follow real paths now, so the careers of the seeds changed (BR 32, US 32 and
// MX 38 no longer meet these cups). The bot is led instead: `want` takes the offer of a club that plays the cup.
const toNorth=w=>id=>w.events.some(e=>e.cont96&&e.zone96==='N'&&e.ids.includes(id))
const toHolder=w=>id=>w.events.some(e=>e.cont96&&e.cont96<3&&e.zone96==='S'&&(e.winner===id||e.winner==null&&e.alive?.length<=4&&e.alive.includes(id)))
// Audit of stage 3: the new forms of Argentina and Colombia moved the courses again. AR 7 (BR 16 before) plays a group of
// the second cup with a club of Colombia; US 14 (US 2 before) the cup of the north to its final; BR 4 (AR 7 before)
// joins a holder and plays the two matches of the winners. A holder is one of the best clubs of the continent and
// asks only for a player who is good enough: that bot plays with the highest skill (of about fifty seeds none met one otherwise).
// Audit B8, B2, B13, B16: the leagues play in June and July, the north has its seats of 2027, Chile's league cup is
// played mid-year and the final of the north has its host by record: the courses moved again. US 14 (led north)
// plays a group of the second cup; US 2 plays the cup of the north to its final; BR 18 with the highest skill joins
// a holder and plays the two matches of the winners and a group of the main cup.
// Europe by the book (v96) takes other random numbers in its draws, so the courses moved once more: US 5, US 24 and BR 3.
// The Americas of 2027 (v96: line-ups, grounds, the USA cup sized to its clubs) moved them again: US 13 and BR 13; of 24
// seeds from Brazil none joined a holder now, so BR 13 plays the main cup of the south and its groups. The real tie-breaks
// of both continents (v96: straight to penalties, the goals away in the north) moved the two of the USA: US 19 and US 28.
// The summer cup of both northern leagues and the super cups of the south (v96, group 3) moved them again: US 31, US 9, BR 28.
// The real eighteen of 2027 in the first summer cup, its knock-out on neutral ground and its winner's bye (v96, group 3
// fixes) moved the two of the USA: US 1 and US 4.
// Canada's own cup (its ten clubs and its winner in the cup of the north) and Chile's super cup in one town moved all three:
// US 2, US 11 and BR 57 (of 58 seeds from Brazil only 57 and 58 still reach a holder).
// v96: no seed is looked for any more. The career is put into the cup by hand: as soon as the cup of the year (or of the
// season, in the north) is drawn, the player's club takes the seat of a club of its country there, in the qualifying or
// straight in the groups, and that club takes the player's seat wherever he had one. The style 'stay' keeps him at home.
const placed=new Set()
function into96(c,name,part){
 const w=c.world,me=w.me,t=w.events.find(e=>e.name===name&&e.round===0&&e.winner==null)
 if(!t)return false
 if(t.ids.includes(me))return true
 const [from,to]=!t.pre96?[0,t.ids.length]:t.cont96===1?part==='qual'?[6,19]:[19,47]:part==='qual'?[0,32]:[32,44]
 const held=new Set(w.events.filter(e=>e.cont96&&e.winner!=null).map(e=>e.winner)),seats=t.ids.slice(from,to).filter(id=>!held.has(id)),x=seats.findLast(id=>landOf(id)===landOf(me))??seats.at(-1)
 placed.add(me)
 for(const e of w.events)if(e.cont96&&e.winner==null)for(const list of [e.ids,e.alive])list?.forEach((id,i)=>{if(id===x&&e===t)list[i]=me;else if(id===me&&e!==t)list[i]=x})
 return true
}
const inside=[['BR','direct',MAIN,['played Wielki Puchar Południa','group match']],['BR','qual',MAIN,['played Wielki Puchar Południa','qualifying']],
 ['CO','qual',SECOND,['played Puchar Dwóch Oceanów','qualifying']],['US','any',NORTH,['played Wielki Puchar Północy']]]
inside.forEach(([code,part,name,want],i)=>{
 if((i+1)%parts!==part-1&&parts>1)return
 test('C2: the player in a cup of his continent, from '+code+' in '+name.split(' · ')[0]+' ('+part+')',()=>{
  const seed=1,style='stay',wrong=[],seen=new Set(),see=checker(g,t=>wrong.push(t)),mineToo=watch(seen,{}),stages=[];let saved=0,put=false
  play(g,{seed,origin:land(code),nationality:3,seasons:2,style},(name2,c)=>{
   // Once: the first cup drawn after the start.
   if(!put&&c.world?.events)put=into96(c,name,part);see(name2,c);mineToo(name2,c)
   if(name2!=='match')return
   const f=upcoming(c),t=f.t;if(!t.cont96)return
   stages.push(f.stage)
   // The hub never takes them for a cup of Europe, and the rival is of this continent.
   assert.notEqual(t.kind,'world');assert.ok(t.ids.includes(f.opponent)||t.more96?.includes(f.opponent)||t.all96?.includes(f.opponent),team(f.opponent))
   // Saved in the middle of a running cup and read again, the career goes on to the letter, packed or plain.
   if(saved++)return
   const text=json(c)
   for(const make of [write90,json])assert.ok(json(read90(make(JSON.parse(text))))===text,make.name)
   const run=t=>{begin(g,{seed:3});const x=read90(t),o=options({seed,style});for(let n=0;n<45&&x.season===c.season;n++)step(g,x,o);return json(x)}
   const a=run(text),b=run(write90(JSON.parse(text)));assert.ok(a===b,'the same course');assert.notEqual(a,text)
   const after=JSON.parse(a),e=after.world.events.find(x=>x.name===t.name&&x.year96===t.year96);assert.ok(after.season>c.season||e.round>t.round,'the cup went on')
  })
  assert.deepEqual([...new Set(wrong)],[]);assert.equal(saved>0,true);for(const k of want)assert.ok(seen.has(k),k+' / '+[...seen].join()+' / '+stages.join())
 })
})
// A career of an older game, begun by the game itself with fewer countries.
const old=(stage,o)=>JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',`globalThis.LANDS90=${stage}
const {load,play}=await import(${json(new URL('bot90.mjs',import.meta.url).href)}),g=await load(${json(here)});let n=0
class Stop extends Error{}
try{play(g,{seed:7,seasons:3,...${json(o)}},(name,c)=>{if(name==='match'&&c.season===2&&++n===20){process.stdout.write(JSON.stringify(c));throw new Stop()}})}catch(e){if(!(e instanceof Stop))throw e}`],{maxBuffer:1e8,env:{...process.env,NODE_OPTIONS:''}}).toString())
;[[0,{origin:1},21],[1,{origin:6},27],[2,{origin:14},64]].forEach(([stage,o,size],i)=>{
 if((i+2)%parts!==part-1&&parts>1)return
 test('C2: a career with '+size+' leagues ends its season without these cups and finds them in the summer',()=>{
  const c=old(stage,o),wrong=[],seen=new Set(),see=checker(g,t=>wrong.push(t)),mineToo=watch(seen,{});let joined=0
  if(stage===2)c.world.version=5
  assert.equal(c.world.divisions.length,size);assert.ok(!c.world.events.some(e=>e.cont96));assert.equal(c.world.rosters[1707],undefined)
  play(g,{career:c,seed:7,seasons:3},(name,c)=>{
   const w=c.world;see(name,c)
   if(c.season===2){assert.ok(!w.events.some(e=>e.cont96),'not in the season that runs');return}
   if(name==='season'&&c.season===3){
    joined++;assert.equal(w.divisions.length,85);assert.equal(w.version,world90)
    // The year that runs has its groups played, the cup of the north is whole before him.
    assert.deepEqual(w.events.filter(e=>e.cont96).map(e=>[e.name,e.year96,e.round>=6]),[[MAIN,2028,true],[SECOND,2028,true],[NORTH,undefined,false]])
    for(const id of [...south,...north]){assert.equal(w.rosters[id].length,11);assert.equal(w.power[id],clubs90[id-firstClub90][4])}
   }
   mineToo(name,c)
  })
  assert.equal(joined,1);assert.deepEqual([...new Set(wrong)],[]);assert.ok(seen.has('year 3')&&seen.has('year 4'),[...seen].join())
 })
})
// v96: the match of the player in a return of the north carries the goals away and who is at home; the south does not.
test('C2: the tie of the player knows the goals away of the north',()=>{
 const north=cups90.find(c=>c.zone==='N'&&c.tier===1),south=cups90.find(c=>c.zone==='S'&&c.tier===1)
 const tie=(c,home)=>tie47({},{t:{name:c.name,kind:'cup',cont96:c.tier,phase:0,round:1,play90:c.play,legs95:c.legs,ids:[1,2,3,4],alive:[1,2,3,4],first:[[2,1,2,1]],games:[[2,1,2,1]],pairs:[[1,2],[3,4]],short84:1,...(c.zone==='N'?{away96:1}:{})},me:1,opponent:2,home})
 assert.deepEqual(tie(north,true),{first:[1,2],legs:true,short:true,away96:1,home96:true})
 assert.deepEqual(tie(south,false),{first:[1,2],legs:true,short:true})
})
