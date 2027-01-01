// Stage 3, phase B2: Brazil 3 (the best eight in two groups, a final for the title), Chile 3
// (north and south, then two groups of seven from nothing) and relegation by the average of
// three years in Argentina 1 and Colombia 1.
// node --test lands96c.test.mjs      PART=1/4 runs a part of the careers.
import test from 'node:test'
import assert from 'node:assert/strict'
import {load,play,checker} from './bot90.mjs'
import {leagues,rules90,bars90,yearRounds90,left90,own95} from './lands90.mjs'
import {team,final96,year96,standings,avg96,down96,zones90,place95} from './world.mjs'
import {weeks90} from './tour83.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here)
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number)
const BR3=64,BR2=65,AR1=71,CO1=81,CL3=82,CL2=83,land=code=>18+['BR','AR','US','MX','CO','CL'].indexOf(code)
const played=row=>(row?.[4]||0)+(row?.[5]||0)+(row?.[6]||0)
// The table of some matches, counted by hand: points, goals, goals against of every club.
const count=(ids,games)=>{
 const t=new Map(ids.map(id=>[id,[0,0,0,0]]))
 for(const [a,b,x,y] of games){const l=t.get(a),r=t.get(b);l[1]+=x;l[2]+=y;r[1]+=y;r[2]+=x;l[3]++;r[3]++;if(x>y)l[0]+=3;else if(x<y)r[0]+=3;else{l[0]++;r[0]++}}
 return t
}
const sorted=(ids,t)=>ids.slice().sort((i,j)=>{const a=t.get(i),b=t.get(j);return b[0]-a[0]||b[1]-b[2]-a[1]+a[2]||b[1]-a[1]})
test('B2: the rules as they are written',()=>{
 assert.deepEqual([BR3,CL3,AR1,CO1].map(d=>leagues[d][0]),['Liga Brazylijska 3','Liga Chilijska 3','Liga Argentyńska 1','Liga Kolumbijska 1'])
 const br=rules90[BR3]
 assert.deepEqual(br.split,{after:23,groups:[[0,3,4,7],[1,2,5,6]],parts:[[4,6],[4,6],[16,0]],zero:1});assert.equal(br.up,4);assert.equal(br.down,0);assert.equal(rules90[BR2].down,4)
 assert.equal(yearRounds90(BR3,24),29);assert.equal(br.crown,1)
 const final=bars90.find(b=>b.d===BR3);assert.deepEqual([final.prize,final.play,final.legs,final.seats.map(s=>s[1])],['title',[2],[2],[1,2]])
 const cl=rules90[CL3]
 assert.deepEqual(cl.zones,[7,7]);assert.deepEqual(cl.split,{after:14,parts:[[7,14],[7,14]],zero:1});assert.equal(yearRounds90(CL3,14),28);assert.equal(cl.up,1);assert.equal(rules90[CL2].down,1)
 assert.deepEqual(cl.zoneIds[0].map(id=>team(id).split(' ')[0]).sort(),['Colina','Concón','Lo','Ovalle','Salamanca','San','Santiago']);assert.equal(new Set(cl.zoneIds.flat()).size,14)
 assert.ok(cl.zoneIds[1].map(team).some(n=>n.startsWith('Osorno')));assert.ok(cl.zoneIds[0].map(team).some(n=>n.startsWith('San Joaquín')))
 assert.deepEqual([rules90[AR1].down,rules90[AR1].avg,rules90[CO1].down,rules90[CO1].avg],[2,1,2,2])
 assert.deepEqual(rules90.flatMap((r,d)=>r.avg?[d]:[]),[AR1,CO1])
 // A day of its own for every round, and the final after the last of them, before the winter turn.
 for(const d of [BR3,CL3]){const days=weeks90(yearRounds90(d,leagues[d][3].length),rules90[d].weeks);assert.equal(new Set(days).size,days.length,leagues[d][0])
  if(d===BR3)assert.ok(Math.max(...days.filter(x=>x<230))<final.days[0][0]&&final.days[0][1]<230)}
})
// What a season of these leagues must look like, seen at the end of every game season.
function watch(seen,book){
 return (name,c)=>{
  const w=c.world
  if(name==='match'){
   for(const d of [BR3,CL3]){
    const e=w.events[d],marks=zones90(w,d)
    if(!e.parts90){
     // Before the groups: their places only lead on, and nobody is promoted yet.
     assert.deepEqual(marks.map((m,i)=>m==='playoff'?i:-1).filter(i=>i>=0),[...Array(d===BR3?8:7).keys()],e.name);assert.ok(!marks.includes('promote')&&!marks.includes('drop'))
    }else{
     assert.deepEqual(marks.map((m,i)=>m==='promote'?i:-1).filter(i=>i>=0),[...Array(d===BR3?4:1).keys()],e.name)
     for(const id of e.ids){assert.ok(left90(e,id)>=0);assert.ok(place95(e,id)>=1)}
    }
    if(e.ids.includes(w.me)&&e.round<(e.rule90.split?.after||0)&&e.rule90.zones)seen.add('left '+left90(e,w.me))
   }
   for(const d of [AR1,CO1]){
    // The marks of the table follow the clubs that would go down today.
    const e=w.events[d],table=standings(e),marks=zones90(w,d,table),down=down96(w,d)
    assert.equal(down.length,2);assert.deepEqual(table.filter((_,i)=>marks[i]==='drop').sort(),down.slice().sort(),e.name)
   }
   return
  }
  if(name!=='end')return
  const closed=d=>w.events.find(e=>e.closed95===d)
  const br=closed(BR3)
  if(br&&br.rule90.split?.groups){
   const first=count(br.ids,br.games.slice(0,23*12)),table=sorted(br.ids,first),[a,b,rest]=br.parts90
   assert.equal(br.games.length,23*12+6*4);assert.deepEqual([a.length,b.length,rest.length],[4,4,16])
   // The eight best of 23 rounds, in groups by their places; the others keep their order and play no more.
   assert.deepEqual(new Set([...a,...b]),new Set(table.slice(0,8)));assert.equal(new Set(rest).size,16)
   for(const [group,places] of [[a,[0,3,4,7]],[b,[1,2,5,6]]])assert.deepEqual(group.map(id=>first.get(id)[0]).sort((x,y)=>y-x),places.map(i=>first.get(table[i])[0]).sort((x,y)=>y-x))
   for(const id of rest){assert.equal(played(br.table[id]),23);assert.equal(br.table[id][0],first.get(id)[0])}
   // Six rounds from nothing, twice against each of the three.
   const second=count([...a,...b],br.games.slice(23*12))
   for(const group of [a,b])for(const id of group){assert.equal(played(br.table[id]),6);assert.equal(br.table[id][0],second.get(id)[0]);assert.equal(br.games.slice(23*12).filter(x=>x.slice(0,2).includes(id)&&group.includes(x[0])&&group.includes(x[1])).length,6)}
   const order=final96(br),winners=[sorted(a,second)[0],sorted(b,second)[0]]
   assert.deepEqual(new Set(order.slice(0,2)),new Set([standings({...br,ids:a,parts90:null})[0],standings({...br,ids:b,parts90:null})[0]]))
   assert.deepEqual(order.slice(8),rest);for(const id of order.slice(0,4))assert.ok(w.divisions[BR2].includes(id),'up '+team(id))
   assert.equal(order.slice(0,4).filter(id=>a.includes(id)).length,2);assert.equal(br.ids.filter(id=>w.divisions[BR2].includes(id)).length,4)
   // The final of the group winners, over two legs: its winner is the champion.
   const final=w.events.find(e=>e.name==='Finał · Liga Brazylijska 3')
   assert.ok(final,'no final');assert.deepEqual(new Set(final.ids),new Set(order.slice(0,2)));assert.equal(final.games.length,2);assert.ok(final.ids.includes(final.winner));assert.deepEqual(br.crown96,[final.winner])
   assert.equal(new Map(w.history.at(-1)?.history.map(r=>[r[0],r[1]])).get(final.name)??final.winner,final.winner)
   assert.ok(winners.every(id=>a.includes(id)||b.includes(id)));seen.add('BR 3')
  }
  const cl=closed(CL3)
  if(cl&&cl.rule90.split?.zero&&cl.zones96){
   const zones=cl.zones96,early=cl.games.slice(0,14*6),first=count(cl.ids,early),[top,low]=cl.parts90
   assert.equal(cl.games.length,28*6);assert.deepEqual(zones.map(z=>z.length),[7,7])
   // Twice against the six of the own zone, never against the other.
   for(const x of early)assert.equal(zones[0].includes(x[0]),zones[0].includes(x[1]))
   for(const id of cl.ids){assert.equal(first.get(id)[3],12);assert.equal(played(cl.table[id]),12);assert.equal(played(cl.phase96[id]),12);assert.equal(cl.phase96[id][0],first.get(id)[0])}
   const rows=zones.map(z=>sorted(z,first)),fourth=sorted([rows[0][3],rows[1][3]],first)
   assert.deepEqual(new Set(top),new Set([...rows[0].slice(0,3),...rows[1].slice(0,3)].concat(first.get(fourth[0])[0]===first.get(fourth[1])[0]?top.filter(id=>fourth.includes(id)):fourth[0])))
   assert.equal(top.length,7);assert.equal(low.length,7);assert.equal(top.filter(id=>fourth.includes(id)).length,1)
   // Then twice against the six of the own group, from nothing.
   const second=count(cl.ids,cl.games.slice(14*6))
   for(const x of cl.games.slice(14*6))assert.equal(top.includes(x[0]),top.includes(x[1]))
   for(const id of cl.ids)assert.equal(cl.table[id][0],second.get(id)[0])
   const order=final96(cl);assert.deepEqual(new Set(order.slice(0,7)),new Set(top));assert.ok(w.divisions[CL2].includes(order[0]),'up '+team(order[0]));assert.equal(cl.ids.filter(id=>w.divisions[CL2].includes(id)).length,1)
   // Who stays keeps its zone; the club that came down takes the free place.
   const now=w.events[CL3].zones96;for(const z of [0,1])for(const id of zones[z])if(w.divisions[CL3].includes(id))assert.ok(now[z].includes(id),'zone of '+team(id))
   seen.add('CL 3')
  }
  for(const [d,byAverage] of [[AR1,1],[CO1,2]]){
   const e=closed(d);if(!e?.rule90.avg)continue
   // A bankrupt club changes places with one from below, on top of the rule.
   if(Object.values(w.saga40?.clubs||{}).some(x=>x.kind==='upadlosc'&&x.since===c.season)){book[d]=Object.fromEntries(Object.entries(w.avg96?.[d]||{}).map(([id,rows])=>[id,rows.map(([p,m])=>[p,0,0,m])]));continue}
   // The average counted by hand: points and matches of the league matches of the last three years of a club on this level.
   const year=count(e.ids,e.games),past=book[d]||{},avg=id=>{const rowsOf=[...(past[id]||[]),year.get(id)];return rowsOf.reduce((n,x)=>n+x[0],0)/rowsOf.reduce((n,x)=>n+x[3],0)}
   // Audit A1, A2: a year of Argentina 1 has 30 league matches, a year of Colombia 1 has 40.
   for(const id of e.ids)assert.equal(year.get(id)[3],d===AR1?30:40)
   const place=final96(e),low=e.ids.slice().sort((i,j)=>avg(i)-avg(j)||place.indexOf(j)-place.indexOf(i)).slice(0,byAverage)
   const want=low.concat(place.slice().reverse().filter(id=>!low.includes(id)).slice(0,2-byAverage)),gone=e.ids.filter(id=>!w.divisions[d].includes(id))
   assert.deepEqual(gone.slice().sort(),want.slice().sort(),e.name+' '+gone.map(team)+' / '+want.map(team))
   if(d===AR1&&low[0]===place.at(-1))seen.add('both tables');if(low.some(id=>place.indexOf(id)<place.length-2))seen.add('saved by the table, down by the average')
   if(Object.values(past).some(x=>x.length===2))seen.add('three years')
   book[d]=Object.fromEntries(e.ids.filter(id=>w.divisions[d].includes(id)).map(id=>[id,[...(past[id]||[]),year.get(id)].slice(-2)]))
   assert.deepEqual(Object.keys(w.avg96[d]).map(Number).sort(),Object.keys(book[d]).map(Number).sort())
   for(const id of Object.keys(book[d]))assert.deepEqual(w.avg96[d][id],book[d][id].map(x=>[x[0],x[3]]))
   seen.add('avg '+d)
  }
 }
}
const career=(o,seen)=>{const wrong=[],see=checker(g,t=>wrong.push(t)),more=watch(seen,{}),{c}=play(g,{nationality:3,seasons:3,...o},(name,c)=>{see(name,c);more(name,c)});assert.deepEqual([...new Set(wrong)],[],JSON.stringify(o));return c}
const list=[['BR',8,3],['CL',8,3],['AR',9,5],['CO',9,5],['BR',10,3],['CL',11,3],['AR',12,3],['CO',13,3]]
list.forEach(([code,seed,seasons],i)=>{
 if(i%parts!==part-1)return
 test('B2: '+seasons+' seasons from '+code+' with seed '+seed,()=>{
  const seen=new Set();career({origin:land(code),seed,seasons},seen)
  for(const k of ['BR 3','CL 3','avg '+AR1,'avg '+CO1])assert.ok(seen.has(k),k+' / '+[...seen].join())
  if(seasons>=5)assert.ok(seen.has('three years'),[...seen].join())
 })
})
if(part===1)test('B2: a player of Chile 3 and of Brazil 3 plays the zones, the groups and the final',()=>{
 // (The audit of stage 3 moved the courses: Chile has seed 9 now, 5 before, to find the player in the zones of Chile 3.)
 for(const [code,d,seed] of [['CL',CL3,9],['BR',BR3,6]]){
  const seen=new Set(),c=career({origin:land(code),seed,seasons:2,want:id=>leagues[d][3].includes(id)},seen)
  assert.ok(seen.has(d===BR3?'BR 3':'CL 3'));assert.ok(!c.log.some(t=>/undefined|NaN/.test(t)))
  if(d===CL3)assert.ok([...seen].some(k=>k.startsWith('left ')),[...seen].join())
 }
})
