// Stage 3, phase C1: the cups of the Americas in their real form. They run by calendar year: the spring in one
// game season, the final before the winter turn of the next. Chile begins in groups; Mexico has no cup.
// node --test lands96d.test.mjs      PART=1/4 runs a part of the careers.
import test from 'node:test'
import assert from 'node:assert/strict'
import {load,play,begin,step,options,checker} from './bot90.mjs'
import {leagues,lands,cups90,step90,start90} from './lands90.mjs'
import {team,ladder90,upcoming,pool96,stage88} from './world.mjs'
import {groups84,clear83} from './tour83.mjs'
import {final88} from './finals88.mjs'
import {write90,read90} from './save90.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here),json=JSON.stringify
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number)
const land=code=>18+['BR','AR','US','MX','CO','CL'].indexOf(code),level=(w,id)=>leagues[w.divisions.findIndex(ids=>ids.includes(id))][2]
// v96: the first round of the cup of the USA is sized to the clubs there are (fit96): a career reads it from its event.
const fitTo=(c,e)=>c?.fit96&&e?.play90?{...c,play:e.play90,dates:e.days96}:c
const cup=name=>cups90.find(c=>c.name===name),mine=cups90.filter(c=>c.land>=18&&!c.zone&&!c.state96)/* v96: the state championships of Brazil have lands96k.test.mjs */,spring=c=>c.dates.filter(d=>d>230).length
// Audit B13: Chile's league cup is played from the end of May to July, as in life, so it begins and ends in one
// spring of the game and never crosses the summer: 'over' are the cups that do.
const short=c=>c.dates.every(d=>d>230),over=mine.filter(c=>!short(c))
// Stage 3C2: the cups of the continents stand in cups90 as well (zone); lands96e.test.mjs looks at them, this file at the cups of the countries.
const BR='Puchar kraju · Brazylia',AR='Puchar kraju · Argentyna',US='Puchar kraju · USA',CO='Puchar kraju · Kolumbia',CL='Puchar kraju · Chile',CLL='Puchar ligi · Chile'
// The table of some matches, counted by hand: points, goals, goals against.
const count=(ids,games)=>{
 const t=new Map(ids.map(id=>[id,[0,0,0,0]]))
 for(const [a,b,x,y] of games){const l=t.get(a),r=t.get(b);l[1]+=x;l[2]+=y;r[1]+=y;r[2]+=x;l[3]++;r[3]++;if(x>y)l[0]+=3;else if(x<y)r[0]+=3;else{l[0]++;r[0]++}}
 return t
}
test('C1: the cups as they are written',()=>{
 assert.deepEqual(mine.map(c=>c.name),[BR,AR,US,CO,CL,CLL,/* v96 */'Puchar Kanady'])
 assert.ok(!cups90.some(c=>c.land===land('MX')),'Mexico has no cup')
 for(const c of mine){
  assert.equal(c.year,1,c.name)
  const rounds=(c.pool?.rounds||0)+(c.legs||c.play.map(()=>1)).reduce((a,b)=>a+b,0)
  assert.equal(c.dates.length,rounds,c.name);assert.equal(new Set(c.dates).size,rounds)
  // The spring first, then the autumn, each in the order of its days; the final before the winter turn.
  const at=spring(c);assert.ok(at>0&&(at<rounds||short(c)),c.name)
  for(let k=1;k<rounds;k++)if(k!==at)assert.ok(c.dates[k]>c.dates[k-1],c.name+' '+k)
  assert.ok(c.dates.slice(at).every(d=>d<230)&&c.dates.slice(0,at).every(d=>d>240),c.name)
  // No day in a window of the national teams, none on a league Saturday.
  for(const d of c.dates){assert.equal(clear83(d),d,c.name+' '+d);assert.notEqual(d%10,0,c.name+' '+d)}
 }
 const br=cup(BR);assert.deepEqual([br.play,br.legs,br.late],[[40,24,32,16,8,4,2],[1,1,2,2,2,2,1],{clubs:20,from:2}]);assert.equal(br.final[0],'Brasília');assert.ok(br.dates.at(-1)>=200&&br.dates.at(-1)<=210,'the first days of December')
 // Audit C2: the first level comes in at the end of April, the round of 16 is in August.
 assert.ok(br.dates[2]>=420&&br.dates[4]<40&&br.dates[4]<br.dates[5])
 // Audit A5: 64 clubs (all thirty of the first level, the best of the lower ones), one bracket drawn once,
 // every tie a single match on neutral ground, from the end of January to the first days of December.
 const ar=cup(AR);assert.deepEqual([ar.play,ar.legs,ar.late,ar.fixed,ar.neutral,ar.pick],[[64,32,16,8,4,2],undefined,undefined,1,64,[30,8,7,9,10]]);assert.equal(ar.pick.reduce((a,b)=>a+b),64);assert.equal(ar.final[0],'Santiago del Estero');assert.ok(ar.dates.at(-1)>=200)
 assert.ok(ar.dates[0]>270&&ar.dates[0]<290);assert.equal(ar.grounds.length,10);for(const [town,country,seats] of ar.grounds){assert.equal(country,'Argentyna');assert.ok(town.length>3&&seats>=15000)}
 const us=cup(US);// Audit A4: the form of 2027. Ten lower clubs play first, then the round of 64 takes in all the clubs
 // of the first level and the five best of the second together; the final is in the middle of December.
 assert.deepEqual([us.play,us.legs,us.late,us.home],[[10,64,32,16,8,4,2],undefined,{clubs:32,from:1},1]);assert.deepEqual(us.out.map(team).map(n=>n.split(' ')[0]).sort(),['Montréal','Toronto','Vancouver'])
 assert.ok(us.dates.at(-1)>=210&&us.dates.at(-1)<230,'the middle of December');assert.ok(us.dates[0]>400&&us.dates[0]<430,'the first round in April')
 const co=cup(CO);assert.deepEqual([co.play,co.legs,co.levels,co.home],[[8,32,16,8,4,2],[1,1,1,1,2,2],[1,2],1])
 const cl=cup(CL);assert.deepEqual([cl.pool,cl.play,cl.legs,cl.levels],[{groups:8,size:4,rounds:3,take:2},[16,8,4,2],[2,2,2,1],[1,2]]);/* Audit C4: the final is in the first days of November. */assert.ok(cl.dates.at(-1)>=150&&cl.dates.at(-1)<158);assert.equal(cl.final[0],'Santiago')
 const cll=cup(CLL);assert.deepEqual([cll.pool,cll.play,cll.legs,cll.levels,cll.neutral],[{groups:4,size:4,rounds:6,take:1},[4,2],[2,1],[1],undefined])
 // The two cups of Chile never share a day.
 assert.equal(new Set([...cl.dates,...cll.dates]).size,cl.dates.length+cll.dates.length)
})
// One cup event, whatever its state: the groups, the ladder, who came in when.
function look(w,e,label){
 const c=fitTo(cup(e.name),e),pool=c.pool,legs=c.legs||c.play.map(()=>1),at=label+' '+e.name+' '+e.year96
 assert.deepEqual(e.days96,c.dates,at);assert.equal(new Set(e.ids).size,e.ids.length,at)
 const n=pool?pool.groups*pool.size:c.play.reduce((sum,m,i)=>sum+(i?m-c.play[i-1]/2:m),0);assert.equal(e.ids.length,n,at)
 let k=0,through=null
 if(pool){
  const groups=groups84(e);assert.equal(groups.length,pool.groups,at)
  for(const ids of groups){
   assert.equal(ids.length,pool.size)
   // The cup of the country: two clubs of each level. (A club that changed its level in the winter keeps its pot.)
   if(e.name===CL&&e.round<=pool.rounds)assert.ok(ids.filter(id=>level(w,id)===1).length>=1&&ids.filter(id=>level(w,id)===2).length>=1,at)
  }
  const per=n/2,done=Math.min(e.round,pool.rounds)
  for(let r=0;r<done;r++){
   const round=e.games.slice(r*per,(r+1)*per);assert.deepEqual(round.map(x=>x.slice(0,2)),pool96(e,r),at+' round '+r)
   for(const [a,b] of round)assert.equal(groups.findIndex(ids=>ids.includes(a)),groups.findIndex(ids=>ids.includes(b)))
  }
  k=done*per
  if(pool.rounds===6)for(const ids of groups)for(const a of ids)for(const b of ids)if(a!==b&&done===6)assert.equal(e.games.slice(0,k).filter(x=>x[0]===a&&x[1]===b).length,1,at+' home and away')
  if(e.round<pool.rounds){assert.equal(ladder90(e).length,0);return}
  assert.equal(e.games96,k,at)
  // The tables of the groups by hand, and who went on.
  const tables=groups.map(ids=>{const t=count(ids,e.games.slice(0,k).filter(x=>ids.includes(x[0])));for(const id of ids){assert.equal(t.get(id)[3],pool.rounds,at);assert.equal(e.table[id][0],t.get(id)[0],at+' points')}
   return ids.slice().sort((i,j)=>e.table[j][0]-e.table[i][0])})
  for(const [i,ids] of groups.entries())for(let p=1;p<ids.length;p++)assert.ok(tables[i].map(id=>e.table[id][0]).every((v,j,a)=>!j||v<=a[j-1]))
  const first=e.games.slice(k,k+c.play[0]/2).map(x=>x.slice(0,2))
  if(first.length===c.play[0]/2){
   const best=through=new Set(first.flat());assert.equal(best.size,c.play[0],at)
   for(const ids of groups){const top=Math.min(...ids.filter(id=>best.has(id)).map(id=>e.table[id][0])),rest=Math.max(-1,...ids.filter(id=>!best.has(id)).map(id=>e.table[id][0]));assert.equal(ids.filter(id=>best.has(id)).length,pool.take,at);assert.ok(top>=rest,at+' the best go on')}
   // A winner of a group is away first, against the second of another group.
   if(pool.take===2)for(const [a,b] of first){const ga=groups.findIndex(ids=>ids.includes(a)),gb=groups.findIndex(ids=>ids.includes(b));assert.notEqual(ga,gb,at);assert.ok(e.table[b][0]>=Math.max(...groups[gb].filter(id=>id!==b).map(id=>e.table[id][0])),at+' winner at home in the return')}
  }
 }
 // The ladder: every round has the clubs it should, a return has the pairs of the first match turned.
 const from=pool?pool.rounds:0,alive=through||new Set(e.ids),entered=new Set();let last=null
 c.play.forEach((m,s)=>{
  for(let leg=0;leg<legs[s];leg++){
   const r=from+legs.slice(0,s).reduce((a,b)=>a+b,0)+leg;if(r>=e.round)return
   assert.equal(start90(e,s)+leg,r);assert.deepEqual(step90(e,r),{step:s,leg,legs:legs[s]},at)
   const round=e.games.slice(k,k+m/2);k+=m/2;assert.equal(round.length,m/2,at+' step '+s)
   assert.equal(new Set(round.flatMap(x=>x.slice(0,2))).size,m,at+' step '+s)
   for(const x of round)for(const id of x.slice(0,2)){assert.ok(alive.has(id),at+' out already '+team(id));entered.add(id)}
   if(leg){const before=e.games.slice(k-m,k-m/2);round.forEach(([a,b],i)=>assert.deepEqual([a,b],[before[i][1],before[i][0]],at+' return'))}
   // Audit A5: a bracket drawn once. The winners of two neighbouring ties meet.
   if(c.fixed&&!leg){if(last)round.forEach(([a,b],i)=>assert.deepEqual([a,b].sort(),[last[2*i],last[2*i+1]].sort(),at+' bracket step '+s));last=round.map(([a,b,p,q,pens])=>pens??(p>q?a:b))}
   if(leg===legs[s]-1)for(const [i,x] of round.entries()){
    const [a,b,p,q,pens]=x,was=leg?e.games[k-m+i]:null,diff=p-q+(was?was[3]-was[2]:0),winner=pens??(diff>0?a:b)
    if(pens==null)assert.notEqual(diff,0,at+' level');else assert.equal(diff,0,at+' penalties')
    alive.delete(winner===a?b:a)
   }
   if(e.name===BR&&s<2)for(const x of round)for(const id of x.slice(0,2))assert.ok(e.ids.indexOf(id)<44,at+' the first level waits')
   if(e.name===BR&&s===2&&!leg)assert.equal(round.flatMap(x=>x.slice(0,2)).filter(id=>e.ids.indexOf(id)>=44).length,20,at)
   if(e.name===US&&!s)for(const x of round)for(const id of x.slice(0,2))assert.ok(e.ids.indexOf(id)<e.ids.length-32,at)
   // Audit A4: the whole first level and five of the second come in together, in the round of 64.
   if(e.name===US&&s===1)assert.equal(round.flatMap(x=>x.slice(0,2)).filter(id=>e.ids.indexOf(id)>=e.ids.length-32).length,32,at)
  }
 })
 assert.equal(k,e.games.length,at+' games')
 if(e.winner!=null){assert.deepEqual([...alive],[e.winner],at);assert.equal(e.round,c.dates.length)}
 else assert.ok(alive.size>1||e.first,at)
 // The list of rounds on the page has every one that was played.
 const list=ladder90(e),played=e.round-from;if(played>0)assert.equal(list.length,played+(e.pairs?.length&&e.round>=from?1:0),at+' ladder '+list.map(x=>x[0]))
 if(e.winner!=null)assert.match(list[0][0],/^Finał/,at)
}
test('C1: a new career finds the spring of every cup played, whatever the seed',()=>{
 for(let seed=1;seed<=14;seed++){
  const c=begin(g,{seed,origin:land(['BR','AR','US','MX','CO','CL'][seed%6])}),w=c.world,now=w.events.filter(e=>e.year96&&!e.cont96&&!e.kept96)
  // Audit B13: the cup that ended in July is there to be looked at, with its winner.
  for(const x of mine.filter(short)){const e=w.events.filter(e=>e.name===x.name);assert.equal(e.length,1,x.name);assert.ok(e[0].kept96&&e[0].winner!=null&&e[0].year96===2026,x.name)}
  assert.deepEqual(now.map(e=>e.name),over.map(c=>c.name),'seed '+seed);assert.ok(!w.events.some(e=>/Meksyk$/.test(e.name)&&e.kind==='cup'))
  for(const e of now){
   const x=fitTo(cup(e.name),e);assert.equal(e.year96,2026);assert.equal(e.round,spring(x),e.name);assert.equal(e.winner,undefined)
   // The rest of its days are in the calendar of this season, in their order.
   const i=w.events.indexOf(e);assert.deepEqual(w.calendar.filter(x=>x[1]===i).map(x=>x[0]),x.dates.slice(e.round),e.name)
   look(w,e,'seed '+seed)
  }
  // v96: 35 clubs of the lower levels of 2027 (the third has 16) and the 32 of the first two.
  const us=now.find(e=>e.name===US);assert.equal(us.ids.length,67);assert.ok(!us.ids.some(id=>cup(US).out.includes(id)))
  assert.equal(us.ids.slice(35).filter(id=>level(w,id)===1).length,27);assert.equal(us.ids.slice(35).filter(id=>level(w,id)===2).length,5)
  assert.ok(us.ids.slice(0,35).every(id=>level(w,id)>1))
  // v96: Argentina's cup of 2027: 30 + 15 + 5 and 4 of the metropolitan group (its fourth level is not in the game) + 10 provincial.
  const arc=now.find(e=>e.name===AR),by=n=>arc.ids.filter(id=>leagues[w.divisions.findIndex(ids=>ids.includes(id))][0]===n).length
  assert.deepEqual(['Liga Argentyńska 1','Liga Argentyńska 2 · 1','Liga Argentyńska 2 · 2','Liga Argentyńska 3 · 1','Liga Argentyńska 3 · 2'].map(by),[30,8,7,9,10],'seed '+seed)
  const co=now.find(e=>e.name===CO);assert.ok(co.ids.every(id=>level(w,id)<3));assert.equal(co.ids.length,36)
  // Audit A5: thirty of the first level, fifteen of the second (eight and seven), nineteen of the third (seven and twelve).
  const ar=now.find(e=>e.name===AR);assert.equal(ar.ids.length,64);assert.deepEqual([1,2,3].map(l=>ar.ids.filter(id=>level(w,id)===l).length),[30,15,19]);assert.equal(now.find(e=>e.name===BR).ids.length,64)
  // Nothing of the quiet spring is news.
  assert.ok(!c.log.some(t=>/Puchar/.test(t)),c.log.join())
 }
})
// A game season seen at its end: the cup that closed in it and the one that began.
function watch(seen){
 return (name,c)=>{
  const w=c.world
  if(name==='match'){
   const f=upcoming(c),t=f.t
   if(t.year96){
    seen.add('played '+t.name.split(' · ')[1]+(t.days96[t.round]>230?' spring':' autumn'))
    if(t.pool96&&t.round<t.phase){assert.match(f.stage,/^Faza grupowa \d$/);seen.add('group match')}
    // The final: on neutral ground in Brazil, Argentina and Chile, at a finalist's in the USA and in Colombia.
    // Audit A5: in Argentina every tie is on neutral ground, in a town of neither club.
    if(cup(t.name).neutral>4){assert.ok(f.neutral88,t.name+' round '+t.round);const at=stage88(c,f).city;if(t.alive.length>2){assert.ok(cup(t.name).grounds.some(x=>x[0]===at),at);for(const id of [w.me,f.opponent])assert.ok(!team(id).startsWith(at+' '),team(id)+' at '+at)}seen.add('neutral round')}
    if(t.round>=t.phase&&t.pairs.length===1&&t.alive.length===2){assert.equal(final88(t),!cup(t.name).home,t.name);assert.equal(!!f.neutral88||!!f.hosted90,!cup(t.name).home);seen.add('final '+t.name.split(' · ')[1])}
   }
   return
  }
  if(name!=='end')return
  for(const x of mine){
   const all=w.events.filter(e=>e.name===x.name)
   if(short(x)){
    // The one of the year before was kept to be looked at; the one of this year ended in July.
    assert.equal(all.length,2,x.name+' '+c.season);assert.ok(all[0].kept96&&all[0].year96===2025+c.season&&all[0].winner!=null,x.name);const done=all[1]
    assert.ok(!done.kept96);assert.equal(done.year96,2026+c.season,x.name);assert.ok(done.winner!=null,x.name+' '+c.season);look(w,done,'season '+c.season)
    assert.ok(done.ids.every(id=>level(w,id)===1)||c.season>0,x.name)
    const rows=w.history.at(-1).history.filter(r=>r[0]===x.name);assert.equal(rows.length,1,x.name);assert.equal(rows[0][1],done.winner,x.name)
    seen.add('year '+x.name.split(' · ')[1]);continue
   }
   const [done,open]=all;assert.equal(all.length,2,x.name+' '+c.season);assert.ok(all.every(e=>e.kind==='cup'&&e.play90===x.play||json(e.play90)===json(x.play)||x.fit96&&json(e.play90.slice(-5))===json(x.play.slice(-5))))
   assert.equal(done.year96,2025+c.season,x.name);assert.ok(done.winner!=null,x.name+' '+c.season);assert.equal(open.year96,2026+c.season);assert.equal(open.winner,undefined);assert.equal(open.round,spring(fitTo(x,open)),x.name)
   look(w,done,'season '+c.season);look(w,open,'season '+c.season)
   // The closed cup is in the book of this season with its winner, the running one is not there yet.
   const rows=w.history.at(-1).history.filter(r=>r[0]===x.name);assert.equal(rows.length,1,x.name);assert.equal(rows[0][1],done.winner,x.name)
   // The numbers of the running cup wait for the season of its final.
   const key=Object.keys(open.stats)[0];if(key&&!done.stats[key]&&!w.events.some(e=>e!==open&&e.stats[key]))assert.equal(w.records[key],undefined,'records '+x.name)
   if(done.winner===w.me){assert.ok(c.archive.at(-1).honors.includes(x.name),'the trophy of '+x.name);seen.add('won')}
   assert.ok(!c.archive.at(-1).honors.includes(x.name)||done.winner===w.me)
   seen.add('year '+x.name.split(' · ')[1])
  }
 }
}
// The last column: the player's club is known to play its cup in this career (a bot may leave the country).
// (Phase C2 moved the courses: Colombia has seed 20 now, 11 before, to see a match of its cup.)
// (Audit A5, A2: Argentina's cup has 64 clubs and the courses moved again: Argentina has seed 24 now (9 before), Colombia 22 (20 before).)
// (Audit B8: the leagues play in June and July and the courses moved once more: Argentina has seed 29, Colombia 23.)
// (v96, the Americas of 2027: line-ups and the USA cup sized to its clubs moved them again: Argentina has seed 32.)
// (v96, group 3: the super cups of the year and the summer cup of the north moved Colombia to seed 1.)
// (v96, group 3 fixes: the real eighteen of 2027, the summer cup on neutral ground and its winner's bye moved Colombia to seed 2.)
const careers=[['BR',8,1],['AR',32,1],['US',10,1],['CO',2,1],['CL',12],['MX',13],['CL',14],['BR',15]]
careers.forEach(([code,seed,plays],i)=>{
 if(i%parts!==part-1)return
 test('C1: three seasons from '+code+' with seed '+seed,()=>{
  const wrong=[],seen=new Set(),see=checker(g,t=>wrong.push(t)),mineToo=watch(seen)
  play(g,{seed,origin:land(code),nationality:3,seasons:3},(name,c)=>{see(name,c);mineToo(name,c)})
  assert.deepEqual([...new Set(wrong)],[])
  for(const k of mine.map(x=>'year '+x.name.split(' · ')[1]))assert.ok(seen.has(k),k)
  if(code==='AR')assert.ok(seen.has('neutral round'),'a tie of the cup of Argentina on neutral ground');
  if(plays){const own=lands[land(code)];assert.ok(seen.has('played '+own+' autumn')||seen.has('played '+own+' spring'),'a match of the cup of '+own+' / '+[...seen].join())}
 })
})
// (Phase C2: the cups of the continents take random numbers of their own, so the courses moved. It was seed 32 with a
// bot that climbs; among 130 such seeds none has its club in that cup now, so the bot is one that stays: seed 2.)
// Seed 2 from the USA: in the third summer the player's club is among the last eight of the cup that began in
// the spring. The career is saved before the first match, read again and played on: quarter-final, semi-final, final.
if(part===1)test('C1: a career saved in the summer with its club in a running cup goes on to the letter',()=>{
 let found=null
 try{play(g,{seed:2,origin:land('US'),nationality:3,seasons:3,style:'stay'},(name,c)=>{if((name==='season'||name==='match')&&c.season===3){found=JSON.parse(json(c));throw new Error('stop')}})}catch(e){if(e.message!=='stop')throw e}
 const text=json(found),open=found.world.events.filter(e=>e.year96&&e.winner==null&&!e.cont96),me=found.world.me
 assert.deepEqual(open.map(e=>e.name),over.map(x=>x.name));assert.ok(open.every(e=>e.year96===2028&&e.round===spring(cup(e.name))))
 assert.ok(open.find(e=>e.name===US).alive.includes(me),'the club is still in the cup')
 for(const make of [write90,json])assert.ok(json(read90(make(found)))===text,make.name)
 const left=c=>c.world.events.some(e=>e.year96===2028&&e.winner==null),stages=[]
 const run=(t,note)=>{begin(g,{seed:3});const c=read90(t),o=options({seed:2,style:'stay'});for(let i=0;i<70&&c.season===3&&left(c);i++){const f=upcoming(c);if(note&&f.t.name===US)stages.push(f.t.round+' '+f.stage+(f.t.pairs.length===1?' '+final88(f.t):''));step(g,c,o)}return c}
 const a=run(text,1),b=run(write90(found));assert.ok(json(a)===json(b));assert.notEqual(json(a),text)
 // The cups went on with the matches of the autumn and found their winners; the player's next cup match was the quarter-final.
 // Audit A4: in the form of 2027 only the first round is in the spring, so the next cup match of a club of the
 // first level is the round of 64, right after the summer.
 assert.equal(a.season,3);assert.match(stages[0],/^1 /,stages.join());assert.ok(stages.length>=1&&stages.length<=6)
 for(const x of over){const e=a.world.events.find(e=>e.name===x.name&&e.year96===2028);assert.ok(e.winner!=null,x.name);look(a.world,e,'after the summer')}
})
// Seed 16 from Chile: the player's club plays the groups of its cup. (Phase C2 moved the courses: before it was
// seed 53 from Colombia, on loan in Chile.)
if(part===2)test('C1: the groups of a cup from the inside',()=>{
 const seen=new Set(),stages=[]
 play(g,{seed:16,origin:land('CL'),nationality:3,seasons:1,style:'climb'},(name,c)=>{
  watch(seen)(name,c)
  if(name==='match'){const f=upcoming(c);if(f.t.name===CL){stages.push(f.stage);assert.ok(groups84(f.t).some(ids=>ids.includes(c.world.me)&&(f.t.round>=3||ids.includes(f.opponent))),'a rival of the own group')}}
 })
 assert.deepEqual(stages.slice(0,3),['Faza grupowa 1','Faza grupowa 2','Faza grupowa 3']);assert.ok(seen.has('group match'))
})
