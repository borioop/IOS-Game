// v83: the national teams of the whole world. node --test release83.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guests83,names83,codes83,zones83,zoneNames83,short83} from './nations83.mjs'
import {cups83,plays83,zone83,sides83,clear83,ahead83,crown83,champs83,title83,both83,home83,golden,nationId83} from './tour83.mjs'
import {nations,upcoming,complete,advance,team,teamData,camp83,major33} from './world.mjs'
import {rookie,sign,setup} from './career.mjs'
import {matchDay31} from './weather.mjs'
import {ahead63} from './last63.mjs'
import {scene52,trophy52} from './gala52.mjs'
import {set44,say44,crest44,langs78} from './lang44.mjs'
import {catalog,shopAction} from './shop.mjs'
import {top83} from './legacy95.mjs'
import {trophyRoom52} from './scene52.mjs'
const make=name=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:nations.indexOf(name),tests:[]});sign(c,0);return c}
const languages=langs78.map(l=>l[0])
test('v83: 210 national teams, every one on its continent and with a name in ten languages',()=>{
 assert.equal(nations.length,210);assert.equal(new Set(nations).size,210);assert.equal(guests83.length,156)
 assert.deepEqual(zones83.map(z=>sides83(z).length),[54,10,41,54,46,11].map((n,i)=>i?guests83.filter(g=>g.zone===zones83[i]).length:n))
 // The thirty guests of the older saves keep their numbers.
 assert.deepEqual(guests83.slice(0,30).map(g=>g.name),['Argentyna','Brazylia','Urugwaj','Kolumbia','USA','Meksyk','Kanada','Japonia','Korea Południowa','Australia','Maroko','Senegal','Nigeria','Egipt','Chile','Ekwador','Paragwaj','Peru','Kostaryka','Panama','Jamajka','Iran','Arabia Saudyjska','Katar','Uzbekistan','Algieria','Ghana','Kamerun','Tunezja','Wybrzeże Kości Słoniowej'])
 assert.equal(Object.keys(codes83).length,156)
 for(const g of guests83){assert.ok(/^[A-Z]{2}$/.test(g.code),g.name);assert.ok(names83[g.names],g.name);assert.ok(g.power>=20&&g.power<=95,g.name)}
 for(const l of languages.filter(l=>l!=='pl')){
  const lost=[];set44(l,'EUR',(t,x)=>{if(x.length)lost.push(t)})
  const all=nations.map(n=>say44(n)).concat(Object.values(zoneNames83).map(n=>say44(n)))
  assert.deepEqual(lost,[],l)
  // Two countries never share a name, and every crest has one to three capital letters.
  assert.equal(new Set(all).size,all.length,l+' '+all.filter((x,i)=>all.indexOf(x)!==i))
  for(const n of nations)assert.match(crest44(say44(n)),/^\p{Lu}{1,3}$/u,l+' '+say44(n)+' '+crest44(say44(n)))
 }
 set44('pl','PLN')
})
test('v83: names of the generated players are never translated',()=>{
 for(const l of languages){
  set44(l,'EUR')
  for(const [first,last] of Object.values(names83)){
   assert.ok(first.length>=14&&last.length>=15);assert.equal(new Set(first).size,first.length);assert.equal(new Set(last).size,last.length)
   last.forEach((b,i)=>{const t=first[i%first.length]+' '+b;assert.equal(say44(t),t,l)})
  }
 }
 set44('pl','PLN')
})
test('v83: championships of six continents, their medals and headlines',()=>{
 assert.equal(new Set(Object.values(cups83)).size,7)
 for(const n of Object.values(cups83)){assert.ok(crown83(n)&&major33(n),n);assert.equal(trophy52(n)==='klucz',false);assert.match(golden(n),/^Mistrzowie .*szkołach$/)}
 assert.equal(crown83('Mistrzostwo · Polska'),false)
 assert.equal(champs83.length,6);for(const [cup,t] of champs83)assert.equal(scene52(cup)[2],t)
 for(const [name,cup,title,both] of [['Polska','Mistrzostwa Europy','Mistrzostwo Europy','Mistrz świata i Europy'],['Brazylia','Mistrzostwa Ameryki Południowej','Mistrzostwo Ameryki Południowej','Mistrz świata i Ameryki Południowej'],['Japonia','Mistrzostwa Azji','Mistrzostwo Azji','Mistrz świata i Azji']]){
  const c=make(name);assert.equal(home83(c),cup);assert.equal(title83(c),title);assert.equal(both83(c),both)
 }
})
test('v83: the calendar of the real years',()=>{
 const years=zone=>Array.from({length:12},(_,i)=>i+1).filter(s=>plays83(zone,s)).map(s=>2026+s)
 assert.deepEqual(years('world'),[2030,2034,2038]);assert.deepEqual(years('EU'),[2028,2032,2036]);assert.deepEqual(years('SA'),[2028,2032,2036])
 assert.deepEqual(years('NA'),[2027,2029,2031,2033,2035,2037]);assert.deepEqual(years('AF'),[2027,2028,2031,2033,2035,2037]);assert.deepEqual(years('AS'),[2028,2032,2036]);assert.deepEqual(years('OC'),[2028,2032,2036])
 // Clubs rest in the windows of September and October, November and March.
 for(const d of [80,90,100,160,170,380])assert.notEqual(clear83(d),d)
 for(const d of [10,60,120,230,300,470])assert.equal(clear83(d),d)
})
// A whole career without the pitch: every season of a country is checked.
function career(name,years,look){
 const c=make(name);c.ability=c.ability.map(()=>92)
 c.world.divisions.forEach((a,d)=>{const i=a.indexOf(c.world.me);if(i>=0){[a[i],c.world.divisions[0][3]]=[c.world.divisions[0][3],a[i]]}})
 for(let s=1;s<=years;s++){
  const w=c.world,seen=[];let last=0
  for(let g=0;g<400&&!w.end;g++){
   if(w.market){advance(c);continue}
   const f=upcoming(c);assert.ok(f.date>=last,name+' '+s);last=f.date
   const day=matchDay31(c.season,f.date).toISOString().slice(0,10)
   if(f.national){seen.push([day,f.t.name,f.stage,f.t.friendly83]);assert.notEqual(f.opponent,f.me);assert.ok(team(f.opponent));const a=ahead63(c,1)[0];assert.equal(a.opponent,f.opponent);assert.equal(a.home,f.home)
    if(seen.length===1){const m=setup(structuredClone(c));assert.equal(m.letters83,true);assert.deepEqual(m.teams,[f.me,f.opponent].map(id=>short83[nations.indexOf(team(id))]))}}
   else{(c.history??=[]).push({season:c.season,kind:f.t.kind,rating:8,goals:1,assists:0,score:[2,0],minutes:90});assert.equal(clear83(f.date)===f.date||!f.t.real83&&f.t.kind!=='league',true,name+' '+day+' '+f.t.name)}
   c.log=[];complete(c,{score:g%4?[2,0]:[1,2],goals:1,assists:0,rating:8,minutes:90,passes:5})
  }
  assert.ok(w.end)
  for(const e of w.events.filter(e=>e.real83&&!e.friendly83)){
   assert.equal(new Set(e.ids).size,e.ids.length,e.name);assert.ok(e.ids.every(i=>teamData[i]),e.name)
   if(e.through83)assert.equal(new Set(e.through83.concat(e.maybe83)).size,e.through83.length+e.maybe83.length,e.name)
  }
  const champions=w.history.at(-1).history.map(x=>x[0]).filter(crown83)
  assert.deepEqual(champions.slice().sort(),[...(s%4===0?['world']:[]),...zones83.filter(z=>plays83(z,s))].map(z=>cups83[z]).sort(),name+' '+s)
  for(const t of ahead83(c))assert.ok(t.hosts.length&&t.hosts.every(team)&&t.season>=c.season)
  look?.(s,seen,w)
  c.age=20;advance(c)
 }
}
const field=(w,name)=>w.events.find(e=>e.name===name)?.ids.length
test('v83: four seasons of a South American: eighteen rounds, the championship and the world',()=>career('Kolumbia',4,(s,seen,w)=>{
 if(s===2){assert.equal(field(w,'Mistrzostwa Ameryki Południowej'),16);assert.equal(seen.filter(x=>x[1]==='Eliminacje mistrzostw świata').length,6);assert.ok(seen.some(([d,n])=>n==='Mistrzostwa Ameryki Południowej'&&d>='2028-06-08'&&d<='2028-07-10'))}
 if(s===3)assert.equal(seen.filter(x=>x[1]==='Eliminacje mistrzostw świata').length,10)
 if(s===4){assert.equal(field(w,'Mistrzostwa świata'),48);assert.equal(seen.filter(x=>x[1]==='Eliminacje mistrzostw świata').length,2)}
}))
test('v83: four seasons of an African: two championships in two years, then the way to the world',()=>career('Senegal',4,(s,seen,w)=>{
 assert.equal(field(w,'Mistrzostwa Afryki'),[24,28][s-1])
 if(s===3)assert.equal(seen.filter(x=>x[1]==='Eliminacje mistrzostw świata').length>=8,true)
}))
test('v83: four seasons of an Asian: the championship is played in winter, the club goes on without him',()=>career('Japonia',4,(s,seen,w)=>{
 if(s===2){assert.equal(field(w,'Mistrzostwa Azji'),24);const days=seen.filter(x=>x[1]==='Mistrzostwa Azji').map(x=>x[0]);assert.ok(days.length>=3&&days.every(d=>d>='2027-12-23'&&d<='2028-01-23'),days.join())}
}))
test('v83: four seasons of a North American and of an islander',()=>{
 career('USA',3,(s,seen,w)=>assert.equal(field(w,'Mistrzostwa Ameryki Północnej'),s%2?16:undefined))
 career('Nowa Zelandia',3,(s,seen,w)=>assert.equal(field(w,'Mistrzostwa Oceanii'),s===2?8:undefined))
})
test('v83: a European plays the divisions one year and the qualifiers the next',()=>career('Polska',2,(s,seen,w)=>{
 if(s===1)assert.ok(seen.every(x=>/^(Liga Reprezentacji|Eliminacje mistrzostw Europy|Mecze towarzyskie)/.test(x[1])));else assert.equal(field(w,'Mistrzostwa Europy'),24)
}))
test('v83: the legacy says how high it goes, and stops there',()=>{
 const c=make('Polska'),row=n=>catalog(c).flatMap(g=>g.rows).find(r=>r.name===n)
 Object.assign(c,{season:20,cash:1e9})
 for(const [n,end] of [['Akademia juniorów','Punkty z treningu +1%'],['Fundacja sportowa','Atrakcyjność dla sponsorów +2']]){
  assert.equal(top83,10);assert.match(row(n).detail,/^Poziom 0 \/ 10 • /);assert.ok(row(n).detail.includes(end))
 }
 for(let i=0;i<12;i++)shopAction(c,'buyLegacyacademy')
 assert.equal(c.shop.life.academy,10);assert.match(row('Akademia juniorów').detail,/^Poziom 10 \/ 10 • Punkty z treningu \+10%/);assert.equal(row('Akademia juniorów').lock,'Najwyższy poziom')
})
test('v83: the score bar shows the letters known from television, no two countries share them',()=>{
 assert.equal(short83.length,nations.length);assert.equal(new Set(short83).size,210);assert.ok(short83.every(x=>/^[A-Z]{3}$/.test(x)))
 for(const [n,x] of [['Polska','POL'],['Niemcy','GER'],['Wyspy Owcze','FRO'],['Argentyna','ARG'],['Wenezuela','VEN'],['Angola','ANG'],['RPA','RSA'],['Zimbabwe','ZIM'],['Afganistan','AFG'],['Korea Południowa','KOR'],['Korea Północna','PRK'],['Zjednoczone Emiraty Arabskie','UAE'],['Anguilla','AIA'],['Wyspy Dziewicze USA','VIR'],['Fidżi','FIJ'],['Wyspy Salomona','SOL']])assert.equal(short83[nations.indexOf(n)],x,n)
})
test('v83: a cup won with the country shows the country, a cup of the club shows the club',()=>{
 const c=make('Senegal');c.archive=[{season:2,team:'Koziołki Poznań',honors:['Mistrzostwa Afryki','Puchar kraju · Polska']}]
 const room=trophyRoom52(c,s=>'Sezon '+s);assert.match(room,/Mistrzostwa Afryki<\/b><small>Sezon 2 · Senegal</);assert.match(room,/Sezon 2 · Koziołki Poznań</)
 // v89: so do the leagues of the national teams, and the awards won in them.
 for(const h of ['Liga Reprezentacji · A','Liga Ameryki Północnej · A','Król strzelców · Liga Reprezentacji']){c.archive=[{season:3,team:'Koziołki Poznań',honors:[h]}];const r=trophyRoom52(c,s=>'Sezon '+s);assert.match(r,/Sezon 3 · Senegal</,h);assert.doesNotMatch(r,/Koziołki/)}
})
test('v83: a Polish phone starts in Polish, every other unknown one in English',()=>{
 const hub=readFileSync(new URL('hub.mjs',import.meta.url),'utf8')
 assert.match(hub,/langs78\.find\(\(\[k\]\)=>k===\(navigator\.language/);assert.doesNotMatch(hub,/k!=='pl'/)
})
