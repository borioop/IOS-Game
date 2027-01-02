// v96: the state championships of Brazil (lands90.mjs, states96a): seven states in their form of 2027, January to
// March before the national league, the game clubs of the state's first level with small clubs of real towns.
// node --test lands96k.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {load,begin,step,options} from './bot90.mjs'
import {cups90,newClubs90,firstClub90,stateOf96,stateFrom96,leagues} from './lands90.mjs'
import {team,teamData,upcoming} from './world.mjs'
import {write90,read90} from './save90.mjs'
import {trophy52,own52} from './gala52.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here)
const states=cups90.filter(c=>c.state96),BR=18
// The clubs of a form: games of the first phase, rounds, then the knock-out games (two legs count twice).
const want={'São Paulo':[16,64,8,8],'Rio de Janeiro':[12,36,6,9],'Minas Gerais':[12,36,6,14],'Paraná':[12,36,6,14],'Santa Catarina':[10,45,9,4],'Goiás':[12,48,8,10],'Paraíba':[10,45,9,5]}

test('the seven states, their small clubs and their days',()=>{
 assert.deepEqual(states.map(c=>c.name.split(' · ')[1]),Object.keys(want))
 const guests=stateOf96.flatMap(s=>s.guests)
 assert.equal(guests.length,48);assert.equal(guests[0],stateFrom96);assert.equal(guests.at(-1),firstClub90+newClubs90.length-1)
 for(const id of guests){assert.equal(teamData[id][3],'Brazylia');assert.equal(teamData[id][6],'B');assert.ok(!leagues.some(l=>l[3].includes(id)),team(id))}
 assert.equal(new Set(teamData.map(t=>t[0])).size,teamData.length,'no name twice')
 // Limeira, Itu, the second clubs of Campinas and Florianópolis and São João del-Rei are in the second state division in 2027.
 for(const id of [1338,1348,1355,1332,1353])assert.ok(!stateOf96.some(s=>s.clubs.includes(id)),team(id))
 for(const c of states){
  assert.equal(c.land,BR);assert.ok(c.dates.every(d=>d>250&&d<350),c.name);assert.deepEqual(c.dates,[...c.dates].sort((a,b)=>a-b))
  const [n,,rounds,ko]=want[c.name.split(' · ')[1]];assert.equal(c.state96.clubs.length+c.state96.guests.length,n,c.name)
  assert.equal(c.dates.length,rounds+c.legs.reduce((a,b)=>a+b,0)+(c.play.length===3&&c.play[1]===2&&c.play[2]===2?0:0),c.name)
  assert.equal(trophy52(c.name),'puchar');assert.match(own52(c.name),/^stanowe-[a-z-]+$/)
 }
})

test('a career in Santa Catarina: every state plays its form, the player in his own',()=>{
 // (Every state in full here: in the game a state the player is not in keeps only its final, see the last test.)
 globalThis.THIN96=0
 // The player starts at a club of Santa Catarina's first level; nothing is left to a seed.
 const c=begin(g,{seed:6,origin:BR}),o=options({seed:6,style:'stay'})
 assert.equal(team(c.world.me),'Florianópolis Tainhas')
 const done=new Map(),mine=[],played=new Set()
 for(let n=0;n<1500&&c.season<3;n++){
  const w=c.world,f=upcoming(c)
  if(f?.t.state96){played.add(f.t);if(!mine.some(x=>x[0]===c.season&&x[1]===f.date))mine.push([c.season,f.date,f.stage,f.opponent,f.home])}
  for(const t of w.events)if(t.state96&&t.winner!=null&&!done.has(t))done.set(t,{t})
  step(g,c,o)
 }
 assert.ok(done.size>=14,'seven states, two years: '+done.size)
 for(const {t} of done.values()){
  const [n,group,rounds,ko]=want[t.name.split(' · ')[1]]
  assert.equal(t.ids.length,n,t.name);assert.equal(t.games.length,group+ko,t.name);assert.equal(t.phase,rounds)
  // Nobody meets a club twice in the first phase, and everybody plays every round.
  const seen=new Set()
  for(const [a,b] of t.games.slice(0,group)){const k=[Math.min(a,b),Math.max(a,b)].join();assert.ok(!seen.has(k),t.name+' '+k);seen.add(k)}
  if(t.state96==='pots')for(let i=0;i<4;i++){const pot=t.ids.slice(i*4,i*4+4);assert.equal(t.games.slice(0,24).filter(([a,b])=>pot.includes(a)&&pot.includes(b)).length,6)}
  if(t.state96==='cross')for(const [a,b] of t.games.slice(0,group))assert.notEqual(t.ids.indexOf(a)<6,t.ids.indexOf(b)<6,t.name)
  if(t.state96==='three')for(const [a,b] of t.games.slice(0,group))assert.notEqual(t.ids.indexOf(a)>>2,t.ids.indexOf(b)>>2,t.name)
  assert.ok(t.ids.includes(t.winner));const clubs=new Set(Object.keys(t.stats).map(k=>+k.split('.')[0])),bad=[...clubs].filter(id=>!played.has(t)&&t.year96>2026||teamData[id][6]==='B'||clubs.size>1);assert.deepEqual(bad.slice(0,3),[],t.name+' keeps only the lines of the player\'s club')
 }
 assert.ok([...played].every(t=>Object.keys(t.stats).length>0));assert.ok(played.size>=1)
 // (The spring of 2026 before the career is played in silence with the player's club in it.)
 // The player's nine matches of the first phase, home and away in turn, never more than three away in a row.
 const first=mine.filter(x=>x[0]===1&&/^Faza ligowa/.test(x[2]));assert.equal(first.length,9)
 assert.ok(!/aaaa|HHHH/.test(first.map(x=>x[4]?'H':'a').join('')),first.map(x=>x[4]?'H':'a').join(''))
 // Between the championships the small clubs have no squads, so the save carries none of them.
 const x=read90(write90(c));for(const s of stateOf96)for(const id of s.guests){assert.ok(!c.world.rosters[id]);assert.ok(!x.world.rosters[id])}
 for(let n=0;n<400&&x.season===c.season;n++)step(g,x,o)
})

test('a state the player is not in keeps only its final, and the save carries it so',()=>{
 globalThis.THIN96=1
 const c=begin(g,{seed:6,origin:BR}),o=options({seed:6,style:'stay'})
 // To April of the first season, when all seven are over; at the turn of the season only the player's own stays.
 for(let n=0;n<900&&c.season<2&&!(c.world.calendar[0]?.[0]>350);n++)step(g,c,o)
 const w=c.world,st=w.events.filter(t=>t.state96&&t.winner!=null)
 assert.ok(st.length>=6)
 for(const t of st){
  if(t.ids.includes(w.me)){assert.ok(!t.thin96);continue}
  assert.equal(t.thin96,1);assert.equal(t.games.length,1);assert.ok(t.games[0].slice(0,2).includes(t.winner));assert.deepEqual(t.stats,{})
 }
 assert.equal(JSON.stringify(read90(write90(c)).world.events),JSON.stringify(w.events))
 for(let n=0;n<900&&c.season<2;n++)step(g,c,o)
 assert.ok(c.world.events.filter(t=>t.state96).every(t=>t.ids.includes(c.world.me)||t.winner==null))
})
