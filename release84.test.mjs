// v84: the national teams under the eye of a critic: real groups, real formats, real names.
import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,tie47} from './career.mjs'
import {nations,team,upcoming,complete,advance,groupPairs83} from './world.mjs'
import {groups84,fixtures84,rule83,cups83,road84,nationId83,zone83,hosts84} from './tour83.mjs'
import {matchDay31} from './weather.mjs'
import {neutral83,atHome84,ground50} from './side50.mjs'
import {names84,name84} from './names42.mjs'
import {endLines} from './commentary.mjs'
import {stake38} from './stakes38.mjs'

const make=name=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:nations.indexOf(name),tests:[]});sign(c,0)
 c.ability=c.ability.map(()=>92);c.world.trust=100;return c
}
// Plays whole seasons; `look` sees the world after each of them.
function career(name,years,look,match){
 const c=make(name)
 for(let s=1;s<=years;s++){
  const w=c.world;let guard=0
  while(!w.end&&guard++<500){
   if(w.market){advance(c);continue}
   const f=upcoming(c);match?.(s,f,c)
   c.log=[];complete(c,{score:guard%4?[2,0]:[1,1],goals:1,assists:0,rating:8,minutes:90,passes:5})
  }
  assert.ok(w.end);look(s,w,c);c.age=20;advance(c)
 }
}
const ev=(w,name)=>w.events.find(e=>e.name===name),names=ids=>ids.map(team)
const day=(s,d)=>matchDay31(s,d).toISOString().slice(0,10)

test('v84: groups of twelve: six matches, two rivals from every pot, one at home and one away',()=>{
 const ids=Array.from({length:12},(_,i)=>i),t={ids,sizes84:[12],phase:6},met=ids.map(()=>[]),home=ids.map(()=>[])
 for(let k=0;k<6;k++){const r=fixtures84(t,k);assert.equal(r.length,6);assert.equal(new Set(r.flat()).size,12);for(const [a,b] of r){met[a].push(b);met[b].push(a);home[a].push(b)}}
 for(const i of ids){
  assert.equal(new Set(met[i]).size,6)
  for(const pot of [0,1,2]){const own=met[i].filter(x=>Math.floor(x/4)===pot);assert.equal(own.length,2);assert.equal(own.filter(x=>home[i].includes(x)).length,1)}
 }
})
test('v84: a group of five whose favourite is busy for two rounds: everybody meets everybody twice',()=>{
 const t={ids:[0,1,2,3,4],sizes84:[5],rest84:[0],phase:10},all=[]
 for(let k=0;k<10;k++){const r=fixtures84(t,k);if(k<2)assert.ok(!r.flat().includes(0));all.push(...r)}
 assert.equal(all.length,20);assert.equal(new Set(all.map(String)).size,20)
})
test('v84: Europe: the real groups of 2028, three leagues of eighteen, thirty-six teams in groups of twelve',()=>career('Polska',6,(s,w)=>{
 const L=w.events.filter(e=>e.letter&&(e.zone83||'EU')==='EU')
 if(s===1){
  assert.deepEqual(L.map(e=>e.ids.length),[16,16,16,6])
  const q=ev(w,road84.EU);assert.equal(q.round,4);const g=groups84(q).map(names)
  assert.deepEqual(g.map(x=>x.length),[4,4,4,4,4,4,5,5,5,5,5,5])
  assert.ok(g[0].includes('Polska')&&g[0].includes('Czechy')&&g[0].includes('Wyspy Owcze'))
  // The first of the five comes from the top league: the quarter-finalists of this career change places with the others.
  assert.deepEqual(['Węgry','Ukraina','Kazachstan','Liechtenstein'].filter(n=>!g[7].includes(n)),[]);assert.ok(names(L[0].ids).includes(g[7].find(n=>!['Węgry','Ukraina','Kazachstan','Liechtenstein'].includes(n))))
  // The four rounds of the spring belong to the groups of five only.
  const five=new Set(groups84(q).slice(6).flat());assert.ok(q.games.every(x=>five.has(x[0])&&five.has(x[1])))
 }
 if(s===2){
  const q=ev(w,road84.EU);assert.equal(q.round,10)
  const n={};for(const x of q.games)for(const id of x.slice(0,2))n[id]=(n[id]||0)+1
  groups84(q).forEach(ids=>ids.forEach(id=>assert.equal(n[id],2*(ids.length-1),team(id))))
  const euro=ev(w,cups83.EU);assert.equal(new Set(euro.ids).size,24);assert.equal(day(2,euro.dates83[0]),'2028-06-09');assert.equal(day(2,euro.dates83.at(-1)),'2028-07-09')
 }
 if(s===3||s===5){assert.deepEqual(L.map(e=>e.ids.length),[18,18,18]);assert.equal(new Set(L.flatMap(e=>e.ids)).size,54);assert.notEqual(L[0].bronze84,undefined)}
 if(s===4||s===6){
  const q=ev(w,s===4?road84.world:road84.EU);assert.deepEqual(groups84(q).map(g=>g.length),[12,12,12,6,6,6])
  const rule=rule83(q,s),marks=rule.marks(groups84(q)[0],0);assert.equal(marks.filter(x=>x==='promote').length,s===4?4:6);assert.equal(rule.marks(groups84(q)[4],4).filter(x=>x==='promote').length,0)
 }
}))
test('v84: North America: two groups of eight, four matches each, sixteen teams, a guest only once',()=>career('Meksyk',5,(s,w)=>{
 if(s%2===0)return
 const cup=ev(w,cups83.NA),A=w.events.find(e=>e.letter==='A'&&e.zone83==='NA')
 assert.equal(new Set(cup.ids).size,16);assert.equal(cup.ids.filter(id=>zone83(id)!=='NA').length,s===1?1:0)
 assert.equal(A.ids.length,16);assert.deepEqual(groups84(A).map(g=>g.length),[6,6])
 const first=cup.games.slice(0,32),n={};for(const x of first)for(const id of x.slice(0,2))n[id]=(n[id]||0)+1
 assert.ok(cup.ids.every(id=>n[id]===4));assert.equal(cup.games.length,32+7)
 const top=A.ids.slice(0,4);assert.ok(top.every(id=>A.eight84.includes(id)),'the four best start in the quarter-finals')
}))
test('v84: Africa: the groups of 2027, the three hosts, then twenty-eight teams',()=>career('Senegal',2,(s,w)=>{
 const cup=ev(w,cups83.AF),q=ev(w,road84.AF)
 assert.equal(cup.ids.length,s===1?24:28)
 if(s===1){
  assert.deepEqual(names(q.ids.slice(0,4)),['Maroko','Gabon','Niger','Lesotho'])
  const hosts=['Kenia','Tanzania','Uganda'].map(nationId83);assert.ok(hosts.every(id=>cup.ids.includes(id)))
  for(const g of groups84(q))assert.equal(g.filter(id=>cup.ids.includes(id)).length,2)
  const g=groups84(q).find(g=>g.includes(hosts[0]));assert.equal(rule83(q,1).marks(g,3)[g.indexOf(hosts[0])],'promote')
 }
 assert.notEqual(cup.bronze84,undefined)
}))
test('v84: Asia plays the groups that were drawn',()=>career('Japonia',2,(s,w)=>{
 if(s===2)assert.deepEqual(groups84(ev(w,cups83.AS)).map(names).at(-1),['Japonia','Katar','Tajlandia','Indonezja'])
}))
test('v84: the match for the third place: the beaten semi-finalists, a day before the final, never a final',()=>{
 const c=make('Argentyna');let third=0,went=0
 for(let s=1;s<=2;s++){
  const w=c.world;let guard=0
  while(!w.end&&guard++<500){
   if(w.market){advance(c);continue}
   const f=upcoming(c),semi=f.national&&f.stage==='Półfinał'
   if(f.stage==='Mecz o trzecie miejsce'){
    third++;assert.equal(stake38(c,f).kind,'braz');assert.ok(neutral83(f.t))
    assert.equal(tie47(c,{t:f.t,home:f.home,me:f.me,opponent:f.opponent}).short,true,'penalties at once')
   }
   if(semi)went++
   c.log=[];complete(c,{score:semi?[0,1]:[3,0],goals:1,assists:0,rating:8,minutes:90,passes:5})
  }
  if(s===2){
   const cup=ev(w,cups83.SA),[semiA,semiB,small,final]=cup.games.slice(-4),lost=([a,b,x,y,p])=>(p??(x>y?a:b))===a?b:a
   assert.deepEqual(new Set(small.slice(0,2)),new Set([lost(semiA),lost(semiB)]));assert.equal(team(cup.bronze84),'Argentyna');assert.ok(final.slice(0,2).includes(cup.winner))
   const [a,b]=cup.dates83.slice(-2).map(d=>day(s,d));assert.equal(new Date(b)-new Date(a),864e5)
  }
  c.age=20;advance(c)
 }
 assert.equal(went,1);assert.equal(third,1)
})
test('v84: hosts of 2030 are not in the race: three places and two play-offs for the other seven',()=>{
 const c=make('Peru'),ids=['Argentyna','Brazylia','Ekwador','Kolumbia','Urugwaj','Paragwaj','Peru','Chile','Boliwia','Wenezuela'].map(nationId83)
 const t={real83:true,ids,size:10,phase:18,name:road84.world,take83:'SAw'}
 assert.deepEqual(rule83(t,3).marks(ids,0),['promote','promote','promote','promote','promote','promote','playoff','playoff','',''])
 assert.deepEqual(rule83(t,7).marks(ids,0),['promote','promote','promote','promote','promote','promote','playoff','playoff','',''])
 const low=ids.slice().sort((a,b)=>(team(a)==='Argentyna')-(team(b)==='Argentyna'))
 assert.equal(rule83(t,3).marks(low,0).at(-1),'promote');assert.equal(rule83(t,7).marks(low,0).at(-1),'')
})
test('v84: straight to penalties where there is no extra time, extra time where there is',()=>{
 const c={world:{nation:1}},tie=(name,more)=>tie47(c,{t:{name,real83:true,kind:'national',phase:3,round:4,ids:[1,2,3,4],alive:[1,2,3,4],games:[],pairs:[[1,2],[3,4]],...more},national:true,me:1,opponent:2,home:true})
 assert.equal(tie(cups83.SA,{short84:true}).short,true)
 assert.equal(tie(cups83.SA,{short84:true,pairs:[[1,2]]}).short,undefined,'the final has extra time')
 assert.equal(tie(cups83.EU,{}).short,undefined)
 assert.equal(tie(cups83.AF,{losers84:[1,2],pairs:[[1,2]]}).short,true)
 assert.equal(tie(cups83.world,{losers84:[1,2],pairs:[[1,2]]}).short,undefined,'extra time for the third place in the world')
 assert.equal(endLines([1,1],undefined,{won:true,legs:false,pens:[4,3],short:true})[0].minute,90)
 assert.equal(endLines([1,1],undefined,{won:true,pens:[4,3]})[0].minute,120)
})
test('v84: competitions of older saves take the new names, the name of the player stays',()=>{
 const p={name:'Dywizja Narodów',world:{events:[{name:'Dywizja Narodów · A'},{name:'Eliminacje · Mistrzostwa świata · Runda 2'}]},archive:[{honors:['Dywizja Ameryki Północnej · A']}],table:{'Baraże międzykontynentalne':1}}
 names84(p);assert.equal(p.name,'Dywizja Narodów');assert.deepEqual(p.world.events.map(e=>e.name),['Liga Reprezentacji · A','Eliminacje mistrzostw świata · Runda 2'])
 assert.equal(p.archive[0].honors[0],'Liga Ameryki Północnej · A');assert.deepEqual(Object.keys(p.table),['Baraże interkontynentalne']);assert.equal(name84('Puchar kraju · Polska'),'Puchar kraju · Polska')
})
test('v84: countries that host together: all named, never in one group, at home in the groups',()=>{
 const names=(cup,s)=>hosts84(cup,s).map(team)
 assert.deepEqual(names('EU',2),['Anglia','Szkocja','Walia','Irlandia']);assert.deepEqual(names('world',4),['Hiszpania','Portugalia','Maroko'])
 assert.deepEqual(names('AF',1),['Kenia','Tanzania','Uganda']);assert.deepEqual(names('SA',2),['USA']);assert.equal(names('world',8).length,1)
 let seen=0
 career('Kenia',1,(s,w)=>{
  const t=w.events.find(e=>e.name===cups83.AF),hosts=t.hosts84;seen++
  assert.deepEqual(hosts.map(team),['Kenia','Tanzania','Uganda'])
  assert.equal(new Set(hosts.map(id=>Math.floor(t.ids.indexOf(id)/t.size))).size,3,'one host in a group')
  for(const id of hosts){const own=t.games.slice(0,t.ids.length*(t.size-1)/2).filter(g=>g[0]===id||g[1]===id);assert.equal(own.length,3);assert.ok(own.every(g=>g[0]===id),team(id)+' stands on the left at home')}
 })
 assert.equal(seen,1)
 const [ke,tz,sn]=['Kenia','Tanzania','Senegal'].map(nationId83),t={real83:true,neutral83:true,phase:3,round:1,host83:ke,hosts84:[ke,tz]},at=(me,opponent,home,more)=>ground50({t:{...t,...more},me,opponent,home})
 assert.equal(at(tz,sn,true),'home');assert.equal(at(sn,tz,false),'away');assert.equal(at(tz,sn,true,{round:3}),'neutral');assert.equal(at(ke,sn,true,{round:3}),'home')
 assert.equal(atHome84({host83:ke,phase:3,round:0},tz),false,'a tournament saved by version 83 has one host')
})
