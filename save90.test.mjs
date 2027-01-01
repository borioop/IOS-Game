// v90: the small text of a career, the shut one, and the shorter book of records.
// node --test save90.test.mjs   (SAVES90=folder also opens every save that lies there)
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {load,play,begin,step,options} from './bot90.mjs'
import {leagues,lands,world90,newer90,firstClub90,player90,isClub90} from './lands90.mjs'
import {athlete,leaders,tools40,teamData,country90} from './world.mjs'
import {trim40} from './world40.mjs'
import {cloud57,sum57,open90} from './cloud57.mjs'
import {write90,read90,disk90,pack90,unpack90,short90,tidy90,light90} from './save90.mjs'
const g=await load(new URL('.',import.meta.url).pathname),json=JSON.stringify,copy=x=>JSON.parse(json(x))
// The same letters mean the same values and the same order of all keys.
const same=(c,name)=>{for(const make of [write90,disk90,json]){const back=read90(make(c));assert.ok(json(back)===json(c),name+' '+make.name)}}
const packed=c=>JSON.parse(write90(c)),all='events matches records rosters years'
// A season in Scotland: the table is split there, and it ends with a book of records.
const at={},{c}=play(g,{seed:141,origin:7,nationality:46,seasons:1,style:'stay'},(name,c)=>{
 if(name==='end')at.end=copy(c)
 if(name==='match'&&c.world.events.length>40&&!at.middle&&c.world.events[26].games.length>90)at.middle=copy(c)
})
test('every moment of a season comes back to the letter, in all three texts',()=>{
 assert.ok(at.end&&at.middle);assert.equal(at.end.world.version,world90)
 for(const [name,p] of Object.entries({...at,start:copy(c)})){
  same(p,name)
  const {parts,core}=packed(p);assert.equal(Object.keys(parts).sort().join(' '),all,name)
  // Hardly anything stays plain: every competition is packed, almost every table follows.
  assert.ok(core.world.events.every(e=>!e.games),name);
  // Stage 3 B1: the table of a second tournament starts again mid-season, so five leagues of the Americas keep
  // theirs plain (and the year event that waits beside them); packing them is the lighter save of phase D.
  // Stage 3 B2: Brazil 3 and Chile 3 begin their second phase from nothing, as the joint group of Portugal 3 does:
  // such a table does not follow from all games either, in the running year and in the closed one (phase D again).
  assert.ok(core.world.events.filter(e=>e.table&&!e.rule90?.halves&&!e.rule90?.split?.zero).length<4,name);assert.ok(core.world.events.filter(e=>e.table).length<16,name)
 }
 // The end of a season is the largest moment.
 const text=json(at.end),small=write90(at.end);assert.ok(small.length<.28*text.length,small.length+' of '+text.length);assert.ok(gzipSync(small).length<.4*gzipSync(text).length)
})
test('matches played from the packed copy are the ones played from the plain one',()=>{
 // `begin` sets the dice of the bot back.
 const run=text=>{begin(g,{seed:3});const c=read90(text),o=options({seed:141,style:'stay'});for(let i=0;i<5;i++)step(g,c,o);return json(c)}
 const plain=run(json(c));assert.notEqual(plain,json(c))
 for(const make of [write90,disk90])assert.ok(run(make(c))===plain,make.name)
})
test('a shape nobody expected is kept as it is, and nothing ever throws',()=>{
 // A small world, so that many broken careers can be tried.
 const p=copy(at.end),w=p.world,keep=[0,26,27,w.events.findIndex(e=>e.draw27)].concat(w.events.findIndex(e=>e.group),w.events.length-1).filter(i=>w.events[i])
 w.events=keep.map(i=>w.events[i]);w.records=Object.fromEntries(Object.entries(w.records).filter((_,i)=>i%40===0));w.history=w.history.slice(0,1);p.history=p.history.slice(0,9);same(p,'small')
 let s=7;const dice=n=>(s=(Math.imul(s,1664525)+1013904223)>>>8)%n
 const odd=[null,-1,.5,1e15,'x','',true,[],{},[1,[2]],{a:1},NaN,undefined,'1.2',-0,12345678901]
 const hurt=o=>{for(let i=0;i<30&&o&&typeof o==='object';i++){const k=Object.keys(o);if(!k.length)break;const key=k[dice(k.length)],v=o[key];if(v&&typeof v==='object'&&dice(5)){o=v;continue}
  const what=dice(4);if(!what)delete o[key];else if(what===1&&Array.isArray(o))o.splice(dice(o.length),0,odd[dice(odd.length)]);else if(what===2&&!Array.isArray(o))o[odd[dice(odd.length)]+'']=1;else o[key]=odd[dice(odd.length)];break}}
 for(let i=0;i<50;i++){const q=copy(p);for(let k=dice(3);k>=0;k--){const part=['events','records','rosters','history',''][dice(5)];hurt(q.world[part]||q)};assert.ok(json(read90(write90(q)))===json(q),'broken '+i)}
 for(const q of [null,1,'x',[],{},{world:null},{world:{}},{world:{events:[]}},{world:{events:[null,{},{ids:[1]}],records:[],rosters:{}}},{stage:'hub',ability:[1],history:[1]}])same(q,json(q))
 // Only the odd part stays plain.
 const q=copy(p);q.world.records['5.7']=[1,2];assert.equal(Object.keys(packed(q).parts).sort().join(' '),'events matches rosters years')
 const e=copy(p);e.world.events[1].games[3][2]=null;assert.equal(packed(e).core.world.events.filter(e=>e.games).length,1)
})
test('old saves open as before, a newer one stays closed, and an older game leaves the file alone',()=>{
 for(const text of ['null','1','"pl"','[1,2]','{"a":1}','[{"lean90":1}]'])assert.deepEqual(read90(text),JSON.parse(text))
 assert.equal(read90(null),null);assert.throws(()=>read90('{"stage":'));assert.throws(()=>read90(''))
 // A career of package 88 is written as package 88 writes it.
 const old=copy(at.end);old.world.version=2;assert.equal(disk90(old),json(old));assert.deepEqual(read90(json(old)),old)
 for(const text of [write90(c),disk90(c)]){
  const p=JSON.parse(text);assert.equal(p.stage,c.stage);assert.deepEqual(p.ability,c.ability);assert.equal(p.world.version,world90)
  // What packages 28 to 90 do with a career first: they stop, and write nothing.
  assert.throws(()=>{if(p.world){for(const id of p.world.divisions.flat())assert.ok(id>=0);for(const a of p.archive||[])a.honors.filter(Boolean)}})
 }
 const later=write90({...c,world:{...c.world,version:world90+1}});assert.ok(newer90(read90(later)));assert.ok(newer90(read90(disk90({...c,world:{...c.world,version:world90+1}}))))
 const none=copy(c);delete none.archive;same(none,'no archive')
})
test('the hub writes the shut text, keeps the last one beside it and never touches a newer one',()=>{
 const src=readFileSync(new URL('hub.mjs',import.meta.url),'utf8').split('\n'),cut=from=>{const a=src.findIndex(l=>l.startsWith(from));return src.slice(a,src.indexOf('}',a)+1).join('\n')}
 const disk=new Map(),st={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)},nothing=()=>{}
 const names={store:()=>st,read90,disk90,newer90,leagues,later57:nothing,major33:()=>true,prime80:()=>'',key:i=>'ot.szatnia.1.'+i,starRating:()=>1,...Object.fromEntries(['names42','names80','names84','strength31','home63','promise80','replan88','closeSavings65'].map(n=>[n,nothing]))}
 const hub=new Function(...Object.keys(names),"let unavailable=false,demo=false,slot=1,c=null,last90='';const shut90=new Set()\n"+cut('function read(key){')+'\n'+cut('function save(){')+'\nreturn {read,save,put(x){c=x},get off(){return unavailable}}')(...Object.values(names))
 const k='ot.szatnia.1.1',p=copy(c);disk.set(k,json(p));assert.deepEqual(hub.read(k),p)
 p.cash=1;hub.put(p);hub.save();const one=disk.get(k);assert.equal(one,disk90(p));assert.equal(disk.get(k+'.bak'),json(c))
 p.cash=2;hub.save();assert.equal(disk.get(k+'.bak'),one);assert.deepEqual(hub.read(k),p)
 // A broken file: the copy comes back. A packed one opens too.
 disk.set(k,one.slice(0,999));assert.equal(hub.read(k).cash,1);assert.equal(disk.get(k),one);disk.set(k,write90(p));assert.equal(hub.read(k).cash,2)
 const later=disk90({...p,world:{...p.world,version:world90+1}});disk.set(k,later);assert.equal(hub.read(k),null);hub.save();assert.ok(hub.off);assert.equal(disk.get(k),later)
})
test('the cloud gets the small text, and only a text that opens to the same save',async()=>{
 const cells=new Map(),phone=device=>{
  const disk=new Map(),store=()=>({getItem:k=>disk.get(k)??null,setItem:(k,v)=>{disk.set(k,v)},removeItem:k=>{disk.delete(k)}}),seen={writes:0}
  const ask=async(what,o={})=>{if(/start|heads/.test(what))return {works:true,device,heads:Object.fromEntries([...cells].map(([k,v])=>[k,v.head]))};if(what==='cloud.read')return cells.get(o.key)?.text;seen.writes++;cells.set(o.key,{head:o.head,text:o.text});return 'ok'}
  return {disk,seen,cloud:cloud57({ask,store,key:i=>'k'+i})}
 }
 const a=phone('a'),b=phone('b'),text=disk90(at.end)
 a.disk.set('k1',text);await a.cloud.start()
 const cell=cells.get('career.1'),[v,small]=open90(cell.text);assert.equal(v,world90);assert.ok(small.length<.3*text.length);assert.equal(JSON.parse(cell.head).sum,sum57(text));assert.equal(await unpack90(small,async()=>{}),text)
 await b.cloud.start();assert.equal(b.disk.get('k1'),text);assert.deepEqual(read90(b.disk.get('k1')),at.end)
 // A letter changed on the way: the copy is not opened.
 cells.set('career.1',{head:cell.head,text:cell.text.replace('"goals":"','"goals":"$')});const d=phone('d');await d.cloud.start();assert.equal(d.disk.has('k1'),false)
 // A text that would not come back to the letter travels as it is.
 const odd=' '+text;assert.equal(await pack90(odd,async()=>{}),odd);assert.equal(await unpack90(odd),odd)
 assert.equal(await pack90(text,async()=>{},{get world(){throw Error()}}),text)
 // Another copy comes while this one is being packed: it is not covered.
 cells.set('career.1',cell);const p=copy(at.end);p.cash+=5;a.disk.set('k1',disk90(p));const going=a.cloud.sync()
 const q=copy(at.end);q.played+=1;const theirs={head:json({...JSON.parse(cell.head),sum:sum57(disk90(q)),at:9e15,played:q.played,seen:{x:1}}),text:'v4|'+disk90(q)};cells.set('career.1',theirs);await a.cloud.news();await going
 assert.equal(cells.get('career.1').text,theirs.text);assert.ok(a.cloud.state.asks[1]);assert.equal(a.disk.get('k1'),disk90(p))
})
test('leaving the game: the copy goes out at once, although the timers of the page stand still',async()=>{
 const disk=new Map(),sent=[],store=()=>({getItem:k=>disk.get(k)??null,setItem:(k,v)=>{disk.set(k,v)},removeItem:k=>{disk.delete(k)}}),real=globalThis.setTimeout
 const cloud=cloud57({ask:async(what,o={})=>{if(/start|heads/.test(what))return {works:true,device:'a',heads:{}};if(what==='cloud.write')sent.push(o.text.slice(0,12));return 'ok'},store,key:i=>'k'+i})
 // Only what needs no timer happens now: answers of the phone and promises.
 const quiet=async()=>{for(let i=0;i<200;i++)await null},leave=async go=>{globalThis.document={hidden:true};globalThis.setTimeout=()=>0;try{go();await quiet()}finally{globalThis.setTimeout=real;delete globalThis.document}}
 await cloud.start();disk.set('k1',disk90(at.end));await leave(()=>cloud.sync());assert.deepEqual(sent,['v'+world90+'|{"lean90"'])
 // The copy was being packed in pieces when the player left.
 const p=copy(at.end);p.cash+=5;disk.set('k1',disk90(p));const going=cloud.sync();await quiet();assert.equal(sent.length,1);await leave(()=>cloud.sync());assert.equal(sent.length,2);await going
 // Copies turned off while one is being packed: nothing is sent any more.
 p.cash+=5;disk.set('k1',disk90(p));const last=cloud.sync();await quiet();cloud.turn(false);await last;assert.equal(sent.length,2)
})
// A world after thirty seasons: everybody who ever played has a line.
const aged=()=>{
 const p=copy(at.end),w=p.world;p.season=31
 const man=(club,j,turn)=>club>=firstClub90?player90+(club-firstClub90)*11+j+22000*turn:club*11+j+1+5896*turn
 // Who stands in the place of a man in season 31.
 const heir=id=>{const late=id>=player90,first=late?player90:1,all=late?22000:5896,x=(id-first)%all;return id>1000000&&!late?id:first+x+all*Math.floor((x*13%20+30)/20)}
 w.rosters=w.rosters.map(r=>r?.map(heir))
 let s=5;const dice=n=>(s=(Math.imul(s,1664525)+1013904223)>>>8)%n
 for(let club=0;club<w.rosters.length;club++)if(isClub90(club,w))for(let j=0;j<11;j++)for(let turn=0;turn<2;turn++){
  const id=man(club,j,turn),m=150+dice(400),goals=Math.floor(m*(j<3?.45:j<6?.2:.05)*dice(100)/100)
  w.records[club+'.'+id]=[goals,dice(1+m>>2),m,m*62+goals*12+dice(m),dice(1+m>>4),j===10?dice(1+m>>1):0,Math.min(goals,dice(30))]
 }
 return p
}
// The page 'Klasyfikacje' for all time: ten names of every list, as hub.mjs makes them.
function pages(p,extra){
 const w=p.world,self=athlete(p,0),men=new Map(),out=[]
 for(const x of leaders(p,{stats:w.records}).filter(x=>extra===2?x.club===w.me:extra===3?x.club===w.nation:!country90(x.club))){
  const was=men.get(x.id);if(!was){men.set(x.id,x);continue}
  was.r=(was.r*was.m+x.r*x.m)/(was.m+x.m);for(const f of ['m','points','g','a','star'])was[f]+=x[f]
 }
 for(const fits of [()=>true,x=>x.country===self.country,x=>x.role===self.role,x=>x.age===self.age])for(const key of ['g','a','points','r','star'])
  out.push([...men.values()].filter(x=>(!x.id||fits(x))&&x[key]>0).sort((a,b)=>b[key]-a[key]||a.m-b.m||a.name.localeCompare(b.name,'pl')).slice(0,10).map(x=>key==='r'?x.r.toFixed(1):x.name+' '+x.m+' '+x[key]))
 return out
}
test('the shorter book: no page changes, and what is near the player keeps every line',()=>{
 const p=aged(),w=p.world,before=copy(w.records),{gone,exact}=short90(p,tools40)
 assert.ok(gone.size>1000,gone.size+' lines')
 const played=new Set(Object.keys(before).filter(k=>k.endsWith('.0')).map(k=>parseInt(k))),now=new Set(w.rosters.flatMap(r=>r||[]))
 for(const k of gone){const [club,id]=k.split('.').map(Number);assert.ok(id&&!now.has(id)&&athlete(p,id).retired,k);assert.ok(!played.has(club)&&club!==w.me&&!country90(club)&&![teamData[w.me][3],teamData[w.nation][0]].includes(teamData[club][3]),k)}
 const lean=copy(p);trim40(lean,tools40,true);const book=lean.world.records
 for(const k of gone)if(before[k][0]<25&&before[k][1]<20&&before[k][5]<25)assert.ok(!book[k],k)
 // The rule of package 88 on the same book: every list shows the same ten men. (Two men whose
 // ratings differ by less than a hundredth may change places.)
 const today=copy(p);today.world.version=2;trim40(today,tools40);assert.ok(Object.keys(today.world.records).length>Object.keys(book).length+500,Object.keys(today.world.records).length+' '+Object.keys(book).length)
 for(const x of [1,2,3])assert.deepEqual(pages(lean,x),pages(today,x),'list '+x)
 // With the leagues of today nobody leaves: the book has every line the rule of package 88 keeps.
 // Stage 3: a career with more than 64 leagues gets the shorter book by itself. One that has not joined them keeps every line.
 const keys=x=>Object.keys(x.world.records).sort()
 const whole=copy(p);trim40(whole,tools40);assert.deepEqual(keys(whole),keys(lean));same(whole,'whole')
 const small=copy(p);small.world.divisions=small.world.divisions.slice(0,64);trim40(small,tools40);assert.deepEqual(keys(small),keys(today))
 // Numbers never change, only the second place of a rating far away.
 for(const k in book){const a=before[k],b=book[k];assert.ok(a.every((v,i)=>i===3||v===b[i]),k);assert.ok(Math.abs(a[3]-b[3])<=a[2]/20+.5,k);if(played.has(parseInt(k))||parseInt(k)===w.nation||exact.has(+k.split('.')[1]))assert.equal(a[3],b[3])}
 // The best of every club stay, so a club the player joins later still has its legends.
 const best={};for(const [k,l] of Object.entries(before))if(l[0]>=25)best[parseInt(k)]=Math.max(best[parseInt(k)]||0,l[0])
 for(const [k,l] of Object.entries(book))if(best[parseInt(k)]===l[0])delete best[parseInt(k)]
 assert.deepEqual(best,{})
 same(lean,'lean');assert.ok(write90(lean).length<write90(p).length);const again=copy(lean);tidy90(again,tools40,exact);assert.equal(json(again),json(lean),'a second time nothing moves')
})
test('a career without the new countries never sees any of this',()=>{
 const p=aged();p.world.version=2;const was=json(p);assert.equal(short90(p,tools40).gone.size,0);tidy90(p,tools40,new Set());light90(p,tools40);assert.equal(json(p),was)
 const lit=copy(at.end),own=json(lit.world.events[g.division(lit.world)]);light90(lit,{...tools40,level:d=>leagues[d][2]});assert.equal(json(lit.world.events[g.division(lit.world)]),own);assert.notEqual(json(lit),json(at.end));same(lit,'light')
 for(const [i,e] of lit.world.events.entries())for(const k in e.stats)assert.ok([0,1,2].every(j=>e.stats[k][j]===at.end.world.events[i].stats[k][j]),k)
})
test('saves of a folder',{skip:!process.env.SAVES90},()=>{
 for(const f of readdirSync(process.env.SAVES90).filter(f=>f.endsWith('.json'))){const p=JSON.parse(readFileSync(process.env.SAVES90+'/'+f,'utf8'));if(p?.ability&&p.stage)same(p,f)}
})
