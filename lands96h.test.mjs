// v96: Europe by the book. Every rule that was brought in line with the regulations of 2026/27 has its
// line here: the number of clubs, the legs, the days, the places. And a career begun before them goes on.
// node --test lands96h.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {load,play,checker} from './bot90.mjs'
import {leagues,lands,rules90,bars90,cups90,supers96,finals96,europe96d,semis96,real96,yearRounds90,clubsOf90,newSeats90,teams90,firstClub90,europe90} from './lands90.mjs'
import {plan90} from './clubs90.mjs'
import {six96,draw27,teamData,places95,ranking95,team} from './world.mjs'
import {ruleText90,cupText95,notes95} from './rules95.mjs'
import {matchDay31} from './weather.mjs'
import {weeks90,weeks83} from './tour83.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here),json=JSON.stringify
const league=name=>leagues.findIndex(l=>l[0]===name),bar=name=>bars90.find(b=>b.name===name),land=name=>lands.indexOf(name)
const date=day=>matchDay31(1,day).toISOString().slice(5,10)
const shape=b=>[b.seats.map(s=>s[1]),b.play,b.legs]
test('Europe: the switch is on in the default world',()=>assert.equal(real96,true))
test('Europe: play-offs as they are played',()=>{
 // England 2: six clubs, 5 v 8 and 6 v 7 in one match, semi-finals over two legs, the final in May.
 const en=bar('Baraż · Liga Angielska 2');assert.deepEqual(shape(en),[[5,8,6,7,3,4],[4,4,2],[1,2,1]]);assert.equal(en.neutral,1)
 assert.ok(en.days.flat().every(d=>date(d)>='05-01'&&date(d)<='05-31'))
 assert.deepEqual(shape(bar('Baraż · Liga Angielska 3')),[[3,6,4,5],[4,2],[2,1]])
 // Poland: places 3 to 6, single matches.
 for(const v of [2,3])assert.deepEqual(shape(bar('Baraż · Liga Polska '+v)),[[3,6,4,5],[4,2],[1,1]])
 // Germany: 16th against 3rd over two legs, at both borders.
 for(const b of bars90.filter(b=>lands[leagues[b.d][1]]==='Niemcy')){assert.deepEqual(b.legs,[2]);assert.equal(b.prize,'tie');assert.deepEqual(b.seats.map(s=>s[1]),[16,3])}
 assert.equal(bars90.filter(b=>lands[leagues[b.d][1]]==='Niemcy').length,2)
 // Spain 2: four go down, 3 to 6 over two legs. Italy 2: six clubs and a tie of 16th and 17th.
 assert.equal(rules90[league('Liga Hiszpańska 2')].down,4);assert.deepEqual(bar('Baraż · Liga Hiszpańska 2').legs,[2,2])
 const it=bars90.filter(b=>b.d===league('Liga Włoska 2'));assert.equal(it.length,2)
 assert.deepEqual(it.map(b=>b.seats.length).sort(),[2,6]);assert.deepEqual(it.find(b=>b.seats.length===6).legs,[1,2,2])
 // Italy 3: twenty-eight clubs for the fourth place in the league above.
 assert.equal(bars90.filter(b=>lands[leagues[b.d][1]]==='Włochy').reduce((n,b)=>Math.max(n,b.seats.length),0),28)
 // France: 4 v 5, then the third, then two legs with the 16th of the league above.
 const fr=bars90.find(b=>b.d===league('Liga Francuska 2')&&b.prize==='tie');assert.deepEqual(fr.legs,[1,1,2]);assert.equal(fr.seats.length,4)
 // The Netherlands: the second league is closed below, and seven clubs play three rounds over two legs.
 assert.equal(rules90[league('Liga Holenderska 2')].down,0);assert.equal(rules90[league('Liga Holenderska 3')].up,0)
 const nl=bars90.find(b=>b.d===league('Liga Holenderska 2'));assert.equal(nl.seats.length,7);assert.deepEqual(nl.legs,[2,2,2])
 // Turkey, Ireland, Norway: the legs of every step.
 assert.deepEqual(bars90.find(b=>b.d===league('Liga Turecka 2')&&b.play.length===3).legs,[1,2,1])
 const ie=bar('Baraż · Liga Irlandzka 2');assert.deepEqual(ie.legs,[2,1,1]);assert.deepEqual(ie.neutral,[1,2])
 const no=bar('Baraż · Liga Norweska 2');assert.equal(no.seats.length,5);assert.equal(no.legs.at(-1),2)
 // The last place in Europe: four clubs in the Netherlands, three in Austria, one match in Denmark.
 const euro=n=>bars90.find(b=>b.prize==='euro'&&lands[leagues[b.d][1]]===n)
 assert.deepEqual([euro('Holandia'),euro('Austria'),euro('Dania'),euro('Rumunia')].map(b=>[b.seats.length,b.legs]),[[4,[1,1]],[3,[1,2]],[2,[1]],[3,[1,1]]])
})
test('Europe: Christmas football, tie-breaks and the words for them',()=>{
 const days=name=>{const d=league(name),r=rules90[d],n=yearRounds90(d,leagues[d][3].length),h=Math.ceil(n/2);return r.weeks?weeks90(n,r.weeks):[...weeks83(h,0),...weeks83(n-h,1)]}
 const festive=name=>days(name).filter(d=>date(d)>='12-24'||date(d)<='01-04').length
 for(const name of ['Liga Angielska 1','Liga Angielska 2','Liga Szkocka 1','Liga Portugalska 1'])assert.ok(festive(name)>=2,name+' '+festive(name))
 for(const name of ['Liga Niemiecka 1','Liga Hiszpańska 1','Liga Francuska 1','Liga Polska 1','Liga Turecka 1'])assert.equal(days(name).filter(d=>date(d)>='12-24'&&date(d)<='12-31').length,0,name)
 for(const [name,tie] of [['Liga Polska 1','h2h'],['Liga Hiszpańska 1','h2h'],['Liga Włoska 1','h2h'],['Liga Turecka 1','h2h'],['Liga Portugalska 1','h2h'],['Liga Belgijska 1','wins'],['Liga Angielska 1',undefined],['Liga Niemiecka 1',undefined]]){
  assert.equal(rules90[league(name)].tie,tie,name);assert.equal(notes95(league(name)).some(s=>/najpierw/.test(s)),!!tie,name)
 }
 for(const name of ['Liga Holenderska 1','Liga Austriacka 1','Liga Duńska 1'])assert.ok(ruleText90(league(name)).some(s=>/Puchar Odkrywców|Pucharze Odkrywców/.test(s)),name)
 assert.equal(cupText95(land('Szwecja'),'Puchar kraju · Szwecja').length,3);assert.ok(/cztery grupy po sześć/.test(cupText95(land('Rumunia'),'Puchar kraju · Rumunia').join(' ')))
})
test('Europe: cups and super cups',()=>{
 // The finals of the first six countries and of the later ones on their real days.
 assert.deepEqual(Object.entries(finals96).map(([n,d])=>n+' '+date(d)),['Polska 05-03','Anglia 05-22','Niemcy 05-29','Hiszpania 04-24','Włochy 05-19','Francja 05-15'])
 assert.deepEqual(semis96,['Puchar kraju · Anglia',/* v96: the super cup of Chile plays in the town of its final */'Superpuchar · Chile'])
 const cup=n=>cups90.find(c=>c.name==='Puchar kraju · '+n)
 assert.deepEqual([cup('Szwecja').pool,cup('Szwecja').pre.play],[{groups:8,size:4,rounds:3,take:1},[62]])
 assert.deepEqual([cup('Rumunia').pool,cup('Rumunia').pre.play],[{groups:4,size:6,rounds:3,take:2},[40,32,16]])
 assert.equal(cup('Szkocja').neutral,4)
 // Twelve super cups: four clubs in Spain and Turkey, at the champion's ground in four countries, Ireland in February.
 // (v96, group 3 of the Americas: Brazil, Chile and Colombia follow, lands96j checks them.)
 const eu=supers96.filter(s=>europe90.includes(s.land))
 assert.equal(eu.length,12);assert.deepEqual(eu.filter(s=>s.four).map(s=>lands[s.land]),['Hiszpania','Turcja'])
 assert.deepEqual(eu.filter(s=>s.home).map(s=>lands[s.land]),['Niemcy','Holandia','Belgia','Irlandia'])
 const ie=eu.find(s=>s.year);assert.equal(lands[ie.land],'Irlandia');assert.equal(date(ie.days[0]).slice(0,2),'02')
 assert.equal(date(supers96.find(s=>lands[s.land]==='Włochy').days[0]).slice(0,2),'12')
})
test('Europe: the three cups of the continent',()=>{
 // Eight, eight and six rounds, then eight days of ties and a final of its own for every cup.
 assert.deepEqual(europe96d.map(d=>d.length),[17,17,15]);assert.deepEqual(europe96d.map(d=>date(d.at(-1))),['06-05','05-26','06-02'])
 assert.ok(date(europe96d[0][0])>='09-07'&&date(europe96d[0][0])<='09-11');assert.ok(date(europe96d[2][0])>='10-10'&&date(europe96d[2][5])<='12-18')
 assert.ok(date(europe96d[0][7])>='01-24'&&date(europe96d[0][7])<='01-29')
 // Six pots of six: one opponent from each pot, three matches at home.
 const ids=[...Array(36).keys()].map(i=>firstClub90+i*7),rounds=six96(ids,11),pot=id=>Math.floor(ids.indexOf(id)/6),home=new Map(),met=new Map()
 assert.equal(rounds.length,6)
 for(const round of rounds){assert.equal(new Set(round.flat()).size,36);for(const [a,b] of round){home.set(a,(home.get(a)||0)+1);for(const [x,y] of [[a,b],[b,a]])met.set(x,[...(met.get(x)||[]),pot(y)])}}
 for(const id of ids){assert.equal(home.get(id),3);assert.deepEqual(met.get(id).sort(),[0,1,2,3,4,5])}
 // The second cup is drawn like the first: four pots of nine, two opponents from each.
 const club=[...Array(36).keys()].map(i=>firstClub90+i*9),days=draw27(club,5),pot9=id=>Math.floor(club.indexOf(id)/9),seen=new Map()
 for(const day of days)for(const [a,b] of day)for(const [x,y] of [[a,b],[b,a]])seen.set(x,[...(seen.get(x)||[]),pot9(y)])
 for(const id of club)assert.deepEqual(seen.get(id).sort(),[0,0,1,1,2,2,3,3])
})
test('Europe: the line-ups of 2027, grounds and shirts',()=>{
 const ids=name=>leagues[league(name)][3],first=name=>plan90.flatMap(p=>p.leagues).find(l=>l.name===name).ids
 // The Americas of 2027 change two sizes (lands96i.test.mjs): Argentina's metropolitan group 23, USA's third level 16.
 const size={'Liga Argentyńska 3 · 1':23,'Liga Amerykańska 3':16}
 for(const l of plan90.flatMap(p=>p.leagues))assert.equal(ids(l.name).length,size[l.name]??l.ids.length,l.name)
 const moved=name=>[first(name).filter(id=>!ids(name).includes(id)).map(team),ids(name).filter(id=>!first(name).includes(id)).map(team)]
 assert.deepEqual(moved('Liga Irlandzka 1'),[['Drogheda Viaduct','Sligo Innisfree'],['Cork Shandon','Dublin Scribes']])
 assert.deepEqual(moved('Liga Norweska 1'),[['Kristiansand Posebyen','Ålesund Brosundet'],['Haugesund Sild','Drammen Spiralen']])
 assert.deepEqual(moved('Liga Szwedzka 1'),[['Halmstad Tylösand','Degerfors Valsverk'],['Norrköping Strykjärnet','Falkenberg Tullbron']])
 assert.deepEqual(moved('Liga Szwedzka 2')[1],['Halmstad Tylösand','Degerfors Valsverk','Stockholm Gamla Stan','Trelleborg Palmer'])
 assert.deepEqual(moved('Liga Norweska 2')[1],['Kristiansand Posebyen','Ålesund Brosundet','Eidsvoll Gullgruve','Grimstad Skjærgård'])
 assert.deepEqual([...moved('Liga Norweska 3 · 1')[1],...moved('Liga Norweska 3 · 2')[1]].filter(n=>teams90.findIndex(t=>t[0]===n)>=1061),['Volda Rotsethornet','Asker Vardåsen','Tromsø Ishavet','Lillehammer Maihaugen'])
 // Nobody stands in two leagues, and the four clubs that left are in none.
 const all=leagues.flatMap(l=>l[3]);assert.equal(new Set(all).size,all.length);for(const id of [1180,1192,1193,1194])assert.ok(!all.includes(id))
 assert.deepEqual([1753,1754,1755,1756].map(id=>teamData[id][3]),Array(4).fill('Norwegia'))
 assert.deepEqual([790,1196,334,1173].map(id=>newSeats90[id]),[77563,55634,32900,7000])
 assert.deepEqual(teamData.find(t=>t[0]==='Eskilstuna Saxar').slice(1,3),['#F58220','#111111'])
})
// Two seasons of a bot: everything above is really played, and the places of the countries are the real list.
test('Europe: two seasons by the book',()=>{
 const wrong=[],see=checker(g,t=>wrong.push(t)),supers=new Set(),pools=new Set(),finals={};let ends=0,bars=0
 play(g,{seed:5,origin:15,nationality:3,seasons:2},(name,c)=>{
  see(name,c);const w=c.world
  // The calendar of a season is whole at its first step: the last day of each cup of Europe is its final.
  if(!finals[c.season])finals[c.season]=['Liga Elity','Puchar Kontynentu','Puchar Odkrywców'].map(n=>{const i=w.events.findIndex(e=>e.name===n),days=w.calendar.filter(x=>x[1]===i).map(x=>x[0]);return [Math.max(...days),new Set(days).size]})
  if(name!=='end')return
  ends++
  for(const e of w.events){
   if(e.super96&&e.winner!=null&&!/ · (Brazylia|Chile|Kolumbia)$/.test(e.name))supers.add(e.name+(e.play90.length>1?' 4':''))
   if(e.pre96&&e.winner!=null)pools.add(e.name+' '+e.all96.length+' '+e.ids.length)
  }
  const list=ranking95(w),p=places95(w)
  // The access list. The holders of the two first cups may add a place in the first cup to their country.
  assert.deepEqual(list.map(n=>p[n].slice(1).join('')),['210','210','210','210','211','211','211','211','211','212','122','122','121','121','121','121','121','031'])
  const elite=list.map(n=>p[n][0]),base=[4,4,4,4,3,2,1,1,1,0,0,0,0,0,0,0,0,0];assert.ok(elite.every((n,i)=>n===base[i]||n===base[i]+1),elite.join());assert.ok(elite.reduce((a,b)=>a+b)<=26)
  assert.ok(w.entries.every(x=>x.length===36&&new Set(x).size===36));assert.equal(new Set(w.entries.flat()).size,108);assert.equal(w.quali95.length,20)
  // The winner of a play-off for Europe is in the third cup, unless the table sent it higher.
  for(const e of w.events.filter(e=>e.bar90?.prize==='euro')){assert.ok(e.winner!=null,e.name);assert.ok(w.entries.flat().includes(e.winner),e.name);bars++}
  const worlds=['Liga Elity','Puchar Kontynentu','Puchar Odkrywców'].map(n=>w.events.find(e=>e.name===n));assert.deepEqual(finals[c.season],[[500,17],[482,17],[494,15]]);assert.ok(worlds.every(e=>e.draw27&&e.pots27&&e.winner!=null));assert.deepEqual(worlds.map(e=>e.pots27.length),[4,4,6])
 })
 assert.equal(ends,2);assert.equal(bars,8);assert.deepEqual([...new Set(wrong)],[])
 assert.equal(supers.size,12,[...supers].join());assert.ok(supers.has('Superpuchar · Hiszpania 4')&&supers.has('Superpuchar · Turcja 4'))
 /* v96: and the two cups of the south with their qualifying (47 and 48 clubs, 32 in the groups) */assert.deepEqual([...pools].sort(),['Puchar Dwóch Oceanów · Ameryka Południowa 48 32','Puchar kraju · Rumunia 68 24','Puchar kraju · Szwecja 63 32','Wielki Puchar Południa · Ameryka Południowa 47 32'])
})
// A career begun before these rules: made by the game itself with the switch off, then played on by this one.
const old=(o,stop)=>JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',`globalThis.REAL96=0
const {load,play}=await import(${json(new URL('bot90.mjs',import.meta.url).href)}),g=await load(${json(here)});let n=0
class Stop extends Error{}
try{play(g,{seed:7,seasons:2,nationality:3,...${json(o)}},(name,c)=>{if(name==='match'&&++n===${stop}){process.stdout.write(JSON.stringify(c));throw new Stop()}})}catch(e){if(!(e instanceof Stop))throw e}`],{maxBuffer:1e8,env:{...process.env,NODE_OPTIONS:''}}).toString())
for(const [o,stop,name] of [[{origin:16},4,'Norway, at the start'],[{origin:1},22,'England, in the winter'],[{origin:6},30,'the Netherlands, in the spring']])test('Europe: an older career goes on: '+name,()=>{
 const c=old(o,stop),w0=c.world,me=w0.me,d=w0.divisions.findIndex(x=>x.includes(me)),left=w0.calendar.filter(x=>x[1]===d).length,wrong=[],see=checker(g,t=>wrong.push(t))
 // It was made without them: no super cup of a country, the old line-up of Norway.
 assert.ok(!w0.events.some(e=>e.super96));assert.ok(w0.divisions.some(x=>x.includes(1180)));assert.ok(clubsOf90(w0).includes(1180)&&!clubsOf90(w0).includes(1753))
 let mine=0,seasons=0
 play(g,{career:c,seed:7,seasons:3},(name,c)=>{
  see(name,c)
  if(name==='match'&&c.season===1&&c.last?.event===d)mine++
  if(name==='season'){seasons++;assert.ok(c.world.divisions.some(x=>x.includes(1180)),'its clubs stay its clubs')}
 })
 // Expected only: the season that was running ends by the rule it began with where the new rule moves fewer clubs.
 // And the two leagues of the Americas that 2027 made larger or smaller keep the size of the plan (lands96i).
 const rest=[...new Set(wrong)].filter(t=>!/^season \d+ moves /.test(t)&&!/^season \d+ size Liga (Argentyńska 3 · 1|Amerykańska 3)$/.test(t));assert.deepEqual(rest,[])
 assert.ok(seasons>=2);assert.ok(left>0)
})
