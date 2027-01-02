// v96, group 3 of the Americas: the competitions that were missing, in their real form of 2027.
// node --test lands96j.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {load,play} from './bot90.mjs'
import {lands,leagues,homeLeague90,summerCup96,semis96} from './lands90.mjs'
import {final88} from './finals88.mjs'
const teams90Of=id=>leagues[homeLeague90(id)][1]
const here=new URL('.',import.meta.url).pathname,g=await load(here)
// An event keeps its days in the calendar: every day it was ever given is gathered while it lives.
const seen=(origin,seed,seasons,pick)=>{const found=new Map();play(g,{seed,origin,nationality:3,seasons},(name,c)=>{const w=c.world;(w?.events||[]).forEach((e,i)=>{if(!pick(e))return
 const key=e.name+'#'+e.ids?.join(','),was=found.get(key),days=w.calendar.filter(x=>x[1]===i).map(x=>x[0])
 found.set(key,{...structuredClone(e),dates:[...new Set([...(was?.dates||[]),...days])].sort((a,b)=>a-b)})})});return [...found.values()]}
test('super cups of Brazil, Chile and Colombia open the year as the federations set them',()=>{
 const all=seen(18,3,2,e=>/^Superpuchar · (Brazylia|Chile|Kolumbia)$/.test(e.name))
 const br=all.filter(e=>e.name==='Superpuchar · Brazylia'),cl=all.filter(e=>e.name==='Superpuchar · Chile'),co=all.filter(e=>e.name==='Superpuchar · Kolumbia')
 assert.ok(br.length&&cl.length&&co.length,all.map(e=>e.name).join())
 // Brazil: one match on 24 January (day 276), the champion against the cup winner, on neutral ground.
 for(const e of br){assert.equal(e.ids.length,2);assert.deepEqual(e.play90,[2]);assert.equal(e.super96,1);assert.ok(e.dates.includes(276))}
 // Chile: four clubs, two semi-finals on 19-20 January and the final on 24 January, all in one town.
 for(const e of cl){assert.equal(e.ids.length,4);assert.deepEqual(e.play90,[4,2]);assert.equal(e.super96,1);assert.ok(e.dates.includes(268)&&e.dates.includes(277))}
 // …and the semi-finals are in the town of the final too: nobody is at home.
 assert.ok(semis96.includes('Superpuchar · Chile'))
 assert.equal(final88({name:'Superpuchar · Chile',kind:'cup',super96:1,play90:[4,2],pairs:[[1,2],[3,4]],alive:[1,2,3,4],round:0}),true)
 // Colombia: the two champions of the year over two legs, 20 and 27 January.
 for(const e of co){assert.equal(e.ids.length,2);assert.equal(e.super96,2);assert.deepEqual(e.legs95,[2]);assert.ok(e.dates.includes(271)&&e.dates.includes(281))}
})
test('the summer cup of both leagues of the north, as its schedule of 2027',()=>{
 const all=seen(20,4,3,e=>e.summer96)
 assert.ok(all.length>=2,'a summer cup every season')
 for(const e of all){
  // 36 clubs: every Mexican first-level club and 18 of the U.S. league, six sets of three and three.
  assert.equal(e.ids.length,36);assert.equal(e.sides96[0].length,18);assert.equal(e.sides96[1].length,18)
  const mx=new Set(e.sides96[0]),us=new Set(e.sides96[1])
  assert.ok(e.sides96[0].every(id=>lands[teams90Of(id)]==='Meksyk')&&e.sides96[1].every(id=>lands[teams90Of(id)]==='USA'))
  // Phase one: three matches each, all against the other league, 54 in all, on 9, 10 and 12 August.
  const one=e.games.slice(0,54)
  assert.ok(one.every(([a,b])=>mx.has(a)!==mx.has(b)))
  for(const id of e.ids)assert.equal(one.filter(([a,b])=>a===id||b===id).length,3)
  assert.equal(one.filter(([a])=>mx.has(a)).length,5,'five matches in Mexico')
  // (The first days are often gone before the bot looks: the days it saw are among the cup's own.)
  // The first edition is the one of 2027: its eighteen U.S. clubs are the real ones.
  if(e===all[0])assert.deepEqual([...us].sort(),summerCup96.first.slice().sort())
  assert.deepEqual(summerCup96.days,[1,3,5,27,37,46,47]);assert.ok(e.dates.every(d=>summerCup96.days.includes(d)))
  // A level match: penalties at once, so the points of a table are 3 a win, 2 or 1 after penalties.
  for(const id of e.ids){const mine=one.filter(([a,b])=>a===id||b===id),pts=mine.reduce((n,[a,b,x,y])=>{const g=a===id?x:y,h=a===id?y:x;return n+(g>h?3:g<h?0:1)},0)+(e.pens96||[]).filter(x=>x===id).length;assert.equal(e.table[id][0],pts)}
  assert.equal((e.pens96||[]).length,one.filter(([,,x,y])=>x===y).length)
  if(e.winner==null)continue
  // The ladder: first of one table against fourth of the other, single matches, a third-place match, a final.
  const q=e.games.slice(54,58)
  assert.ok(q.every(([a,b])=>us.has(a)&&mx.has(b)),'quarter-finals: a U.S. club against a Mexican club')
  assert.equal(e.games.length,54+4+2+1+1)
  assert.ok(e.bronze84!=null&&e.bronze84!==e.winner)
 }
})
test('the knock-out of the summer cup is on neutral ground, its league phase at the clubs',async()=>{
 const t={summer96:1,phase:3,pairs:[[1,2]],kind:'cup'}
 assert.equal(final88({...t,round:2}),false);assert.equal(final88({...t,round:3}),true);assert.equal(final88({...t,round:6}),true)
})
test('the first three of the summer cup play the cup of the north; the winner waits a round',()=>{
 const all=seen(21,5,3,e=>e.summer96&&e.winner!=null||e.zone96==='N'&&e.cont96===1),done=all.filter(e=>e.summer96),north=all.filter(e=>!e.summer96)
 let checked=0
 for(const s of done){const last=s.games.at(-1),podium=[s.winner,last[0]===s.winner?last[1]:last[0],s.bronze84]
  // the first cup of the north drawn after this summer cup (an earlier one can hold the same clubs by chance)
  const next=all.slice(all.indexOf(s)+1).find(n=>!n.summer96&&podium.every(id=>n.ids.includes(id)));if(!next)continue
  checked++;assert.equal(next.byes96,5);assert.ok(next.ids.slice(-5).includes(s.winner),'the winner rests in round one')}
 assert.ok(checked>=1,'a cup of the north after a summer cup: '+done.length+' / '+north.length)
})
// v96: the save rebuilds the table of the summer cup from its results and the winners of the penalties (pens96),
// so it is not kept as it is; a career in the middle of the cup comes back to the letter.
test('the save rebuilds the summer cup table from results and penalty winners',async()=>{
 const {write90,read90}=await import('./save90.mjs'),json=JSON.stringify
 let mid=null,done=null
 play(g,{seed:4,origin:20,nationality:3,seasons:3},(name,c)=>{const e=c.world?.events?.find(e=>e.summer96);if(!e||mid&&done)return
  if(!mid&&e.pens96?.length&&e.winner==null)mid=structuredClone(c);if(!done&&e.winner!=null&&e.pens96?.length)done=structuredClone(c)})
 assert.ok(mid&&done,'a summer cup with penalties in its league phase, running and finished')
 for(const c of [mid,done]){
  assert.ok(json(read90(write90(c)))===json(c))
  const i=c.world.events.findIndex(e=>e.summer96),core=JSON.parse(write90(c)).core.world.events[i]
  assert.equal(core.table,0,'the table follows')
 }
})

// Canada's cup in its form of 2026: fifteen clubs of Canada, the holder waits, seven single matches, two legs in the
// quarter- and semi-finals, one final at a finalist's ground; its winner has Canada's first seat in the big cup of the north.
test("Canada's cup has fifteen clubs of Canada and sends its winner to the cup of the north", ()=>{
 const canada=['Vancouver Seawall','Toronto Streetcars','Montréal Escaliers'],cups=[],north=[]
 play(g,{seed:3,origin:20,nationality:3,seasons:3},(name,c)=>{for(const e of c.world?.events||[]){
  if(e.name==='Puchar Kanady'&&e.winner!=null&&!cups.includes(e))cups.push(e)
  if(/^Wielki Puchar Północy/.test(e.name)&&!north.includes(e))north.push(e)}})
 assert.ok(cups.length>=2,'two editions')
 const names=id=>g.teams90[id-g.firstClub90][0],land=id=>g.teams90[id-g.firstClub90][3]
 for(const [i,e] of cups.entries()){
  assert.equal(e.ids.length,15)
  assert.deepEqual(e.ids.filter(id=>!canada.includes(names(id))).map(land).filter(l=>l!=='Kanada'),[],'only clubs of Canada')
  assert.deepEqual(e.play90,[14,8,4,2]);assert.deepEqual(e.legs95,[1,2,2,1])
  if(i)assert.equal(e.ids.at(-1),cups[i-1].winner,'the holder waits for the quarter-finals')
  assert.equal(final88({...e,round:3}),false,'the final is at the ground of a finalist')
 }
 const after=north.find(n=>cups.some(e=>n.ids.includes(e.winner)))
 assert.ok(after,'the winner plays in the cup of the north')
})
