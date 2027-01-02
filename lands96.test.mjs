// Stage 3, phase A: six countries of the Americas live in the world: Brazil, Argentina, the USA
// (with Canada), Mexico, Colombia and Chile. node --test lands96.test.mjs
// PART=1/3 runs a part of the careers, so that machines can share them.
import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {load,play,checker} from './bot90.mjs'
import {plan90,clubs90} from './clubs90.mjs'
import {leagues,lands,rules90,bars90,cups90,clubsOf90,yearRounds90,person90,firstClub90,world90,year90,code90,zone96,europe90,all96,wide90,steps96,rank90,tongue90,board90,pay90,reserve90} from './lands90.mjs'
import {teamData,team,info,ranking95,places95,academy} from './world.mjs'
import {weeks90} from './tour83.mjs'
import {write90,read90} from './save90.mjs'
import {words44} from './words44.mjs'
import {pairs78,tongues78} from './lang78.mjs'
import {set44,say44} from './lang44.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here)
const codes=['BR','AR','US','MX','CO','CL'],first=18,land=code=>first+codes.indexOf(code)
const at=(code,level)=>leagues.flatMap((l,i)=>l[1]===land(code)&&l[2]===level?[i]:[])
const run=(o,see2=()=>{})=>{const wrong=[],see=checker(g,t=>wrong.push(t)),{c}=play(g,{nationality:3,...o},(name,c)=>{see(name,c);see2(name,c)});assert.deepEqual([...new Set(wrong)],[],lands[o.origin]);return c}
test('stage 3: the numbers that stand in every save',()=>{
 // (Phase C2: 46 guest clubs of the cups of the continents stand after the clubs with a league: 1753, not 1707.)
 // (v96: eleven clubs of 2027 from 1757; twelve clubs left the leagues of Argentina, the USA and Chile.)
 assert.equal(leagues.length,85);/* v96: ten more clubs of Canada for its cup *//* v96: and 48 small clubs of the state championships of Brazil */assert.equal(teamData.length,1850);assert.equal(clubsOf90().length,1465);assert.equal(world90,6)
 assert.deepEqual(lands.slice(first),['Brazylia','Argentyna','USA','Meksyk','Kolumbia','Chile']);assert.deepEqual(codes.map(land).map(code90),codes)
 assert.deepEqual(steps96,[21,27,64,85])
 // Order inside a country: the third level (its groups), the second, the first.
 assert.deepEqual([64,66,67,71,73,74,77,78,81,82,84].map(d=>leagues[d][0]),['Liga Brazylijska 3','Liga Brazylijska 1','Liga Argentyńska 3 · 1','Liga Argentyńska 1','Liga Amerykańska 2','Liga Amerykańska 1','Liga Meksykańska 1','Liga Kolumbijska 3 · 1','Liga Kolumbijska 1','Liga Chilijska 3','Liga Chilijska 1'])
 assert.deepEqual(codes.map(c=>[1,2,3].map(l=>at(c,l).reduce((n,d)=>n+leagues[d][3].length,0))),[[20,20,24],[30,36,45],[30,24,16],[18,16,18],[20,16,28],[16,16,14]])
 assert.equal(new Set(teamData.map(t=>t[0])).size,1850)
 for(let d=64;d<85;d++)for(const id of leagues[d][3]){assert.equal(teamData[id][3],lands[leagues[d][1]]);assert.ok(info({power:[]},id).capacity>=300,team(id));assert.ok(clubs90[id-firstClub90][4]>=20&&clubs90[id-firstClub90][4]<=99)}
 // Every man of the new clubs has a number of his own, in every generation.
 const men=new Set();for(let id=1299;id<1753;id++)for(let j=0;j<11;j++)for(const season of [1,21,41])men.add(person90(id,j,season));assert.equal(men.size,454*11*3)
 assert.ok(Math.min(...men)>person90(1298,10,1));assert.ok(Math.max(...[...Array(454*11)].map((_,i)=>person90(1299+Math.floor(i/11),i%11,1)))<person90(692,0,21))
})
test('stage 3: two zones, and Europe keeps its eighteen countries',()=>{
 assert.deepEqual(codes.map(c=>zone96(land(c))),['S','S','N','N','S','S']);assert.deepEqual(europe90,[...Array(18).keys()])
 assert.deepEqual(codes.map(c=>tongue90(lands[land(c)])),['Portugalia','Hiszpania','Anglia','Hiszpania','Hiszpania','Hiszpania'])
 assert.deepEqual(codes.map(c=>board90(land(c))),['ACADEMIA','ACADEMIA','ACADEMY','ACADEMIA','ACADEMIA','ACADEMIA'])
 for(const c of codes){assert.ok(rank90(land(c))>=1&&rank90(land(c))<=5);assert.ok(pay90(land(c))>0&&pay90(land(c))<=1)}
})
test('stage 3: calendars: the year in the south and below the top of the USA, autumn to spring in Mexico and at the top of the USA',()=>{
 for(const c of ['BR','AR','CO','CL'])for(const l of [1,2,3])for(const d of at(c,l))assert.ok(year90(d),leagues[d][0])
 for(const l of [2,3])for(const d of at('US',l))assert.ok(year90(d));assert.ok(!year90(at('US',1)[0]))
 for(const l of [1,2,3])assert.ok(!year90(at('MX',l)[0]))
 for(let d=64;d<85;d++){
  const r=rules90[d],n=leagues[d][3].length,total=yearRounds90(d,n)
  assert.ok(total>=n-1,leagues[d][0])
  // A day for every round, none of them twice, none in a window of the national teams.
  if(r.weeks){const days=weeks90(total,r.weeks);assert.equal(new Set(days).size,total,leagues[d][0]);assert.equal(days.filter(x=>x<=230).length,r.weeks.autumn??total/2)}
 }
 assert.deepEqual(rules90[at('US',2)[0]].zones,[12,12])
})
test('stage 3: as many go down as come up, and closed leagues move nobody',()=>{
 for(const c of codes)for(const level of [1,2]){
  const high=at(c,level),low=at(c,level+1)
  const down=high.reduce((n,d)=>n+rules90[d].down,0)+bars90.filter(b=>b.prize==='down'&&high.includes(b.d)).length
  const up=low.reduce((n,d)=>n+rules90[d].up,0)+bars90.filter(b=>b.prize==='up'&&low.includes(b.d)).length
  assert.equal(down,up,c+' '+level)
  if(c==='US'||c==='MX')assert.equal(down,0)
 }
 assert.deepEqual(codes.map(c=>[1,2].map(l=>at(c,l).reduce((n,d)=>n+rules90[d].down,0))),[[4,4],[2,4],[0,0],[0,0],[2,2],[2,1]])
 for(const b of bars90.filter(b=>b.d>=64)){
  assert.equal(b.play.length,b.legs.length);/* Audit A2: groups first send so many clubs to the ladder. */let left=b.pool?b.pool.groups*b.pool.take:b.seats.length;for(const n of b.play){assert.ok(n%2===0&&n<=left,b.name);left-=n/2}assert.equal(left,1,b.name)
  // Phase B1: seats by the place in the table, or by a title, a zone or another play-off (lands96b.test.mjs).
  for(const [l,place,kind] of b.seats)assert.ok(l>=64&&(kind||place>=1&&place<=leagues[l][3].length),b.name)
  if(b.prize!=='title')assert.ok(year90(b.d)&&b.days.flat().every(x=>x>/* Audit B8: Argentina 2 ends in October now */100&&x<230),b.name)
 }
})
// Phase C1: Mexico has no cup of the country (the real one has not been played since 2020), the other cups run by
// calendar year, and the two of Chile begin in groups. Their form is tested in lands96d.test.mjs.
test('stage 3: a cup for every country but Mexico',()=>{
 const mine=cups90.filter(c=>c.land>=first&&!c.state96)/* v96: the state championships: lands96k.test.mjs */
 assert.deepEqual(mine.map(c=>c.name),['Puchar kraju · Brazylia','Puchar kraju · Argentyna','Puchar kraju · USA','Puchar kraju · Kolumbia','Puchar kraju · Chile','Puchar ligi · Chile',/* v96: Canada's own cup, with the clubs of the USA's country */'Puchar Kanady'])
 for(const c of mine){assert.equal(c.dates.length,(c.pool?.rounds||0)+(c.legs||c.play.map(()=>1)).reduce((a,b)=>a+b),c.name);assert.equal(c.from,undefined);assert.equal(c.year,1)}
})
test('stage 3: every new name is said in ten languages',()=>{
 const texts=new Set([...leagues.slice(64).map(l=>l[0]),...bars90.filter(b=>b.d>=64).map(b=>b.name),...cups90.filter(c=>c.land>=first).map(c=>c.name),...lands.slice(first)])
 const books=[['en',new Map(words44.trim().split('\n').map(l=>l.split('|')))],...tongues78.map(k=>[k,new Map(pairs78(k))])]
 for(const [k,book] of books){
  set44(k,'EUR')
  for(const name of leagues.slice(64).map(l=>l[0].replace(/( \d)?( · \d)?$/,'')))assert.ok(book.has(name),k+': '+name)
  for(const t of texts){const x=say44(t);if(!/^(USA|Chile)$/.test(t))assert.notEqual(x,t,k+': '+t);assert.doesNotMatch(x,/[ąęłńśźż]|Liga [A-Z]\p{L}+(ska|ńska)/u,k+': '+x)}
 }
 set44('pl','PLN')
})
test('stage 3: an academy in each of the six countries',()=>{
 for(const c of codes){
  const origin=land(c),ids=[0,1,2].map(i=>academy({origin,trial:0,report:{seed:5}},i))
  for(const id of ids){assert.equal(teamData[id][3],lands[origin]);assert.ok(at(c,3).some(d=>leagues[d][3].includes(id)));assert.ok(!reserve90(id))}
 }
})
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number)
// A career from every country, three seasons, every rule of the checker on the way: sizes of
// the leagues, clubs that move, ladders, cups, two matches on a day, Europe's 108 places.
for(const c of codes)if(codes.indexOf(c)%parts===part-1)test('stage 3: three seasons from '+c+' keep every rule',()=>{
 const origin=land(c),turns=new Map();let cupSeen=0,bars=0
 const career=run({seed:origin*20+3,origin,seasons:3,style:'stay'},(name,c2)=>{
  const w=c2.world
  if(name==='end'){
   // Europe is Europe: nobody from the Americas has a place in its cups or its ranking.
   assert.ok(w.entries.flat().every(id=>!zone96(lands.indexOf(teamData[id][3]))));assert.equal(new Set(w.entries.flat()).size,108)
   assert.equal(new Set(ranking95(w)).size,18);assert.ok(ranking95(w).every(n=>n<18));assert.equal(places95(w).length,18)
   for(const e of w.events){if(e.kind==='cup'&&lands.indexOf(e.name.split(' · ')[1])===origin)cupSeen++;if(e.bar90&&e.d>=64)bars++}
   for(let d=64;d<85;d++)if(year90(d)){const k=w.events[d].year95;turns.set(d,(turns.get(d)||new Set()).add(k))}
  }
 }),w=career.world
 assert.equal(w.version,world90);assert.equal(w.divisions.length,85);assert.ok(all96(w)&&wide90(w));assert.equal(w.coeff.length,24)
 // Leagues of the calendar year turn in the winter: a new year in every season.
 for(const [d,years] of turns)assert.equal(years.size,3,leagues[d][0])
 // Stage 3 C1: Mexico has no cup (the real one has not been played since 2020).
 assert.ok(c==='MX'?cupSeen===0:cupSeen>=3,'cups '+cupSeen);assert.ok(bars>0)
 // The small text of the cloud gives the same career, letter for letter.
 assert.equal(JSON.stringify(read90(write90(career))),JSON.stringify(career))
})
// From the first and the second level too: the bot takes a better club when one asks.
if(part===1)test('stage 3: careers climb into the upper levels of the new countries',()=>{
 const seen=new Set()
 for(const c of codes){
  const origin=land(c)
  for(const seed of [origin*7+1,origin*7+2]){
   run({seed,origin,seasons:3,style:'climb',skill:2,want:id=>teamData[id][3]===lands[origin]},(name,c2)=>{
    if(name!=='match')return;const d=c2.world.divisions.findIndex(ids=>ids.includes(c2.world.me));if(leagues[d][1]===origin)seen.add(c+leagues[d][2])
   })
  }
 }
 for(const c of codes)assert.ok(seen.has(c+3),c)
 assert.ok([...seen].filter(x=>!x.endsWith('3')).length>=3,[...seen].join())
})
// A career of an older game, begun by the game itself with fewer countries.
const old=(stage,o)=>JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',`globalThis.LANDS90=${stage}
const {load,play}=await import(${JSON.stringify(new URL('bot90.mjs',import.meta.url).href)}),g=await load(${JSON.stringify(here)});let n=0
class Stop extends Error{}
try{play(g,{seed:7,seasons:3,...${JSON.stringify(o)}},(name,c)=>{if(name==='match'&&c.season===2&&++n===20){process.stdout.write(JSON.stringify(c));throw new Stop()}})}catch(e){if(!(e instanceof Stop))throw e}`],{maxBuffer:1e8,env:{...process.env,NODE_OPTIONS:''}}).toString())
if(part===parts)test('stage 3: careers with 21, 27 and 64 leagues end their season as begun and join with the next one',()=>{
 for(const [stage,o,size] of [[0,{origin:1},21],[1,{origin:6},27],[2,{origin:14},64],[2,{origin:0},64]]){
  const c=old(stage,o),names=c.world.events.map(e=>e.name).join(),wrong=[],see=checker(g,t=>wrong.push(t));let joined=0
  // The save of package 95 carries the number of its world.
  if(stage===2)c.world.version=5
  assert.equal(c.world.divisions.length,size);
  play(g,{career:c,seed:7,seasons:3},(name,c)=>{
   const w=c.world;see(name,c)
   if(c.season===2){assert.equal(w.divisions.length,size);assert.equal(w.events.filter(e=>e.kind!=='playoff').map(e=>e.name).join(),names.split(',').filter(n=>w.events.some(e=>e.name===n&&e.kind!=='playoff')).join())}
   if(name==='season'&&c.season===3){
    joined++;assert.equal(w.divisions.length,85);assert.equal(w.version,world90);assert.equal(w.coeff.length,24)
    for(const id of [1299,1500,1705])assert.equal(w.power[id],clubs90[id-firstClub90][4])
    for(let d=64;d<85;d++){assert.deepEqual(w.divisions[d],leagues[d][3]);assert.equal(w.events[d].name,leagues[d][0]);for(const id of leagues[d][3])assert.equal(w.rosters[id].length,w.rosters[w.me].length)}
    // What he knew stays as it was: his club, and the strength of the old clubs up to a summer's change.
    assert.equal(w.divisions.findIndex(ids=>ids.includes(w.me))<size,true)
   }
  })
  assert.equal(joined,1);assert.deepEqual([...new Set(wrong)],[],'stage '+stage)
 }
})
