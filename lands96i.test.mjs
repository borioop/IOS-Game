// v96: the Americas of 2027. Every club that changed has its line here, the way WERYFIKACJA and the pages of
// 2026 and 2027 give it: who left a league, who joined, the grounds and the shirts. A career begun before goes on.
// node --test lands96i.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {load,play,checker} from './bot90.mjs'
import {leagues,lands,clubsOf90,newSeats90,teams90,firstClub90} from './lands90.mjs'
import {plan90} from './clubs90.mjs'
import {team,teamData} from './world.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here),json=JSON.stringify
const ids=name=>leagues.find(l=>l[0]===name)[3],first=name=>plan90.flatMap(p=>p.leagues).find(l=>l.name===name).ids
const moved=name=>[first(name).filter(id=>!ids(name).includes(id)).map(team),ids(name).filter(id=>!first(name).includes(id)).map(team)]
test('Americas: the line-ups of 2027',()=>{
 // Argentina: the metropolitan group of the third level has 23 clubs, the provincial one 22 real towns.
 assert.equal(ids('Liga Argentyńska 3 · 1').length,23);assert.equal(ids('Liga Argentyńska 3 · 2').length,22)
 assert.deepEqual(moved('Liga Argentyńska 3 · 1')[0].sort(),['Ituzaingó Arboleda','Villa Lynch Ovillos'])
 assert.deepEqual(moved('Liga Argentyńska 3 · 1')[1].sort(),['Berazategui Vidrieros','Luján Peregrinos','Zárate Puente'])
 assert.deepEqual(moved('Liga Argentyńska 3 · 2')[0].sort(),['Neuquén Pehuenes','Resistencia Algodón','Tandil Picapedreros','Zárate Puente'])
 assert.deepEqual(moved('Liga Argentyńska 3 · 2')[1].sort(),['General Alvear Viñateros','Gualeguaychú Comparsas','Ingeniero White Estibadores','Palpalá Fundidores'])
 // USA: five clubs of the third level stop, three come; Sarasota stays (it has new owners).
 assert.equal(ids('Liga Amerykańska 3').length,16)
 assert.deepEqual(moved('Liga Amerykańska 3')[0].sort(),['Corpus Christi Bayfront','Paterson Great Falls','Spokane Lilacs','Statesboro Pecans','Westchester Aqueduct'])
 assert.deepEqual(moved('Liga Amerykańska 3')[1].sort(),['Eugene Timberline','Fort Lauderdale Canals','Thousand Oaks Chaparral'])
 assert.ok(ids('Liga Amerykańska 3').map(team).includes('Sarasota Trapeze'))
 // Chile: the clubs of Lo Barnechea and San Joaquín out, Buin and Quintero in.
 assert.deepEqual(moved('Liga Chilijska 3'),[['Lo Barnechea Nieves','San Joaquín Telares'],['Buin Viñedos','Quintero Bahía']])
 // Nobody stands in two leagues; the new clubs belong to their countries.
 const all=leagues.flatMap(l=>l[3]);assert.equal(new Set(all).size,all.length)
 for(const id of [1443,1449,1468,1469,1461,1530,1537,1539,1540,1544,1697,1706])assert.ok(!all.includes(id),String(id))
 assert.deepEqual([1757,1762,1763,1765,1766,1767].map(id=>teamData[id][3]),['Argentyna','Argentyna','USA','USA','Chile','Chile'])
})
test('Americas: grounds, a town and a shirt',()=>{
 assert.ok(teams90.some(t=>t[0]==='Piedecuesta Obleas')&&!teams90.some(t=>t[0]==='Floridablanca Obleas'))
 assert.deepEqual([1632,1551,1361,1612,1374].map(id=>newSeats90[id]),[5500,72000,44500,42000,49592])
 assert.deepEqual(teamData.find(t=>t[0]==='La Paz Perlas').slice(1,3),['#111111','#C9A227'])
})
test('Americas: a season in Argentina by the book',()=>{
 const wrong=[],see=checker(g,t=>wrong.push(t));let ends=0
 play(g,{seed:3,origin:lands.indexOf('Argentyna'),nationality:3,seasons:1},(name,c)=>{see(name,c);if(name==='end')ends++})
 assert.equal(ends,1);assert.deepEqual([...new Set(wrong)],[])
})
// A career begun before the line-ups of 2027, made by the game with the switch off and played on by this one.
const old=(o,stop)=>JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',`globalThis.REAL96=0
const {load,play}=await import(${json(new URL('bot90.mjs',import.meta.url).href)}),g=await load(${json(here)});let n=0
class Stop extends Error{}
try{play(g,{seed:7,seasons:2,nationality:3,...${json(o)}},(name,c)=>{if(name==='match'&&++n===${stop}){process.stdout.write(JSON.stringify(c));throw new Stop()}})}catch(e){if(!(e instanceof Stop))throw e}`],{maxBuffer:1e8,env:{...process.env,NODE_OPTIONS:''}}).toString())
test('Americas: an older career in the USA goes on with its own clubs',()=>{
 const c=old({origin:lands.indexOf('USA')},12),w0=c.world,wrong=[],see=checker(g,t=>wrong.push(t))
 assert.ok(w0.divisions.some(x=>x.includes(1530)));assert.ok(clubsOf90(w0).includes(1530)&&!clubsOf90(w0).includes(1763))
 let seasons=0
 play(g,{career:c,seed:7,seasons:3},(name,c)=>{see(name,c);if(name==='season'){seasons++;assert.ok(c.world.divisions.some(x=>x.includes(1530)),'its clubs stay its clubs');assert.ok(!c.world.divisions.some(x=>x.includes(1763)))}})
 // Expected only: the two leagues keep the size they had, the plan's, where 2027 changed it.
 const rest=[...new Set(wrong)].filter(t=>!/^season \d+ moves /.test(t)&&!/^season \d+ size Liga (Argentyńska 3 · 1|Amerykańska 3)$/.test(t));assert.deepEqual(rest,[])
 assert.ok(seasons>=2)
})
