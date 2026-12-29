import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cloud57,plan57,sum57,head57,merge57,slim57,sure57} from './cloud57.mjs'
import {awards57,tables57,report57} from './center57.mjs'
import {nudges57} from './nudge57.mjs'
import {copies57,phonePanel57} from './copies57.mjs'
import {phone57} from './phone57.mjs'
import {career35,players35} from './bot35.mjs'
import {badges,trophiesPanel} from './stories.mjs'
import {legacy27} from './records27.mjs'
import {set44,say44} from './lang44.mjs'
const played=career35(players35.good,1,4).c
const save=(name,games)=>JSON.stringify({name,number:9,season:1,played:games,goals:games,assists:0,ability:[1,2,3,4,5],stage:'hub'})
// One iCloud and as many phones as a test needs.
function world(limit=1e9){
  const cells=new Map(),phone=(device,fail={})=>{
    const disk=new Map(),store=()=>({getItem:k=>disk.get(k)??null,setItem:(k,v)=>{disk.set(k,v)},removeItem:k=>{disk.delete(k)}}),news=[]
    const ask=async(what,o={})=>{
      if(fail.off)return null
      const heads=()=>({works:!fail.dead,device,heads:Object.fromEntries([...cells].map(([k,v])=>[k,v.head]))})
      if(what==='cloud.start'||what==='cloud.heads')return heads()
      if(what==='cloud.read'){const t=cells.get(o.key)?.text;fail.during?.();return fail.broken?t?.slice(0,-9):t}
      const rest=[...cells].reduce((n,[k,v])=>k===o.key?n:n+v.text.length,0)
      if(rest+o.text.length>limit)return 'full'
      cells.set(o.key,{head:o.head,text:o.text});return 'ok'
    }
    const cloud=cloud57({ask,store,key:i=>'k'+i,now:()=>1000,told:(...a)=>news.push(a)})
    return {disk,cloud,news}
  }
  return {cells,phone}
}
test('a copy is replaced without a question only when nothing is lost',()=>{
  const at=sum=>({sum})
  assert.equal(plan57(null,null,null),'none')
  assert.equal(plan57('a',null,null),'send')
  assert.equal(plan57('a','a',at('a')),'link')
  assert.equal(plan57('b','a',at('a')),'send')
  assert.equal(plan57('a','a',at('b')),'take')
  assert.equal(plan57('b','a',at('c')),'ask')
  assert.equal(plan57('b',null,at('c')),'ask')
  assert.equal(plan57(null,null,at('c')),'take')
  assert.equal(plan57(null,'a',at('a')),'end')
  assert.equal(plan57(null,'a',at('b')),'take')
  assert.equal(plan57('a','a',{gone:true,was:'a'}),'ask')
  assert.equal(plan57('n',null,{gone:true,was:'a'}),'send')
  assert.equal(plan57(null,null,{gone:true,was:'a'}),'none')
})
test('a new phone gets the career, both phones then play on in turns',async()=>{
  const w=world(),a=w.phone('iPhone'),b=w.phone('iPad')
  a.disk.set('k1',save('Jan',5));await a.cloud.start();await b.cloud.start()
  assert.equal(b.disk.get('k1'),save('Jan',5));assert.deepEqual(b.news,[['take',1]])
  b.disk.set('k1',save('Jan',6));await b.cloud.sync();await a.cloud.news()
  assert.equal(a.disk.get('k1'),save('Jan',6));assert.equal(a.disk.get('k1.bak'),save('Jan',5))
  a.disk.set('k1',save('Jan',7));await a.cloud.sync();await b.cloud.news()
  assert.equal(b.disk.get('k1'),save('Jan',7));assert.deepEqual([a.cloud.state.asks,b.cloud.state.asks],[{},{}])
})
test('two different careers wait for the player, who may keep both',async()=>{
  for(const [what,first,second,cloud] of [['mine','B','','B'],['cloud','A','','A'],['both','B','A','B']]){
    const w=world(),a=w.phone('iPhone'),b=w.phone('iPad')
    a.disk.set('k1',save('A',5));await a.cloud.start()
    b.disk.set('k1',save('B',9));await b.cloud.start()
    assert.equal(b.cloud.state.asks[1].name,'A');assert.equal(b.disk.get('k1'),save('B',9));assert.equal(JSON.parse(w.cells.get('career.1').text).name,'A')
    assert.equal(await b.cloud.choose(1,what),true)
    const name=k=>b.disk.get(k)?JSON.parse(b.disk.get(k)).name:''
    assert.deepEqual([name('k1'),name('k2')],[first,second],what);assert.equal(JSON.parse(w.cells.get('career.1').text).name,cloud)
    if(what==='cloud')assert.equal(JSON.parse(b.disk.get('k1.bak')).name,'B')
    assert.deepEqual(b.cloud.state.asks,{});await b.cloud.sync();assert.deepEqual(b.cloud.state.asks,{})
  }
})
test('a career on the pitch, a broken copy and a race are never overwritten',async()=>{
  const w=world(),a=w.phone('iPhone'),fail={},b=w.phone('iPad',fail)
  a.disk.set('k1',save('A',5));await a.cloud.start();await b.cloud.start()
  a.disk.set('k1',save('A',6));await a.cloud.sync()
  await b.cloud.news(()=>false);assert.equal(b.disk.get('k1'),save('A',5))
  fail.broken=true;await b.cloud.news();assert.equal(b.disk.get('k1'),save('A',5));fail.broken=false
  fail.during=()=>b.disk.set('k1',save('A',99));await b.cloud.news();assert.equal(b.disk.get('k1'),save('A',99));fail.during=null
  await b.cloud.news();assert.equal(b.cloud.state.asks[1].played,6);assert.equal(b.disk.get('k1'),save('A',99))
})
test('no iCloud, no room and a switch turned off leave the save alone',async()=>{
  for(const fail of [{off:true},{dead:true}]){
    const w=world(),a=w.phone('iPhone',fail);a.disk.set('k1',save('A',5));await a.cloud.start()
    assert.equal(w.cells.size,0);assert.equal(a.disk.get('k1'),save('A',5));assert.equal(a.cloud.state.works,false)
  }
  const small=world(50),b=small.phone('iPhone');b.disk.set('k1',save('A',5));await b.cloud.start()
  assert.equal(b.cloud.state.full,true);assert.equal(small.cells.size,0)
  const w=world(),d=w.phone('iPhone');d.cloud.turn(false);d.disk.set('k1',save('A',5));await d.cloud.start();assert.equal(w.cells.size,0);assert.equal(d.cloud.on(),false)
  d.cloud.turn(true);await d.cloud.sync();assert.equal(w.cells.size,1)
})
test('a finished career moves both galleries, the other phone is asked first',async()=>{
  const w=world(),a=w.phone('iPhone'),b=w.phone('iPad')
  a.disk.set('k1',save('A',5));await a.cloud.start();await b.cloud.start()
  a.disk.delete('k1');a.disk.set('ot.gallery','['+save('A',5)+']');await a.cloud.sync();await b.cloud.news()
  assert.equal(b.disk.get('k1'),save('A',5));assert.equal(b.cloud.state.asks[1].gone,true);assert.equal(JSON.parse(b.disk.get('ot.gallery')).length,1)
  await b.cloud.choose(1,'cloud');assert.equal(b.disk.has('k1'),false)
  await b.cloud.sync();await a.cloud.news();assert.equal(a.disk.has('k1'),false);assert.deepEqual(a.cloud.state.asks,{})
  a.disk.set('k1',save('N',0));await a.cloud.sync();await b.cloud.news();assert.equal(JSON.parse(b.disk.get('k1')).name,'N')
  assert.equal(merge57([{name:'A',played:1}],[{name:'A',played:1},{name:'B',played:2}]).length,2)
})
test('a gallery record without the tables of the world shows the same',()=>{
  const full=structuredClone(played),slim=slim57(structuredClone(played))
  assert.equal(trophiesPanel(slim)+legacy27(slim),trophiesPanel(full)+legacy27(full))
  assert.ok(JSON.stringify(slim).length<JSON.stringify(full).length*.5);assert.ok(played.world.records)
})
test('Game Center: limits of Apple, real medals and only what is better',()=>{
  assert.ok(awards57.length<=100);assert.equal(awards57.reduce((n,a)=>n+a.points,0),1000);assert.ok(awards57.every(a=>a.points>0&&a.points<=100))
  assert.equal(new Set([...awards57,...tables57].map(a=>a.id)).size,awards57.length+tables57.length)
  const known=new Set(badges(played).map(b=>b.id));for(const a of awards57)assert.ok(known.has(a.medal),a.medal)
  for(const a of awards57)for(const t of [...a.pl,...a.en])assert.ok(t&&t.length<200)
  const r=report57(played);assert.equal(r.achievements['ot.debiut'],100);assert.equal(r.scores['ot.t.gole'],played.goals)
  assert.ok(Object.values(r.achievements).every(v=>Number.isInteger(v)&&v>0&&v<=100))
  assert.deepEqual(report57(played,{...r.achievements,...r.scores}),{achievements:{},scores:{}})
})
test('reminders: three at most, in the evening, about this career, in both languages',()=>{
  const now=new Date(2027,0,5,22,40),list=nudges57(structuredClone(played),now)
  assert.ok(list.length>=2&&list.length<=3)
  for(const n of list){const d=new Date(+now+n.after*1000);assert.equal(d.getHours(),18);assert.ok(n.after>12*3600);assert.ok(n.title&&n.body)}
  assert.ok(list.every((n,i)=>!i||n.after>list[i-1].after));assert.ok(list.at(-1).body.includes(played.goals+' gol'))
  assert.deepEqual(nudges57(null),[]);assert.deepEqual(nudges57({name:'A'}),[])
  const lost=[];set44('en','EUR',(t,l)=>lost.push(...l.filter(w=>w!=='zł')))
  for(const n of list){say44(n.title);say44(n.body)}
  set44('pl','PLN');assert.deepEqual(lost,[])
})
test('the page and the phone speak the same words',()=>{
  const app=readFileSync(new URL('ios/SzatniaApp.swift',import.meta.url),'utf8'),page=['hub','cloud57'].map(f=>readFileSync(new URL(f+'.mjs',import.meta.url),'utf8')).join('')
  const said=[...page.matchAll(/(?:phone|ask)\('((?:cloud|center|nudge)\.\w+)'/g)].map(m=>m[1]),known=[...app.matchAll(/case "((?:cloud|center|nudge)\.\w+)"/g)].map(m=>m[1])
  assert.deepEqual([...new Set(said)].sort(),[...new Set(known)].sort())
  assert.equal(phone57({}),null)
  const rights=readFileSync(new URL('ios/Szatnia.entitlements',import.meta.url),'utf8');assert.match(rights,/game-center/);assert.match(rights,/ubiquity-kvstore/)
})
test('the panels name what is on, and names of players are escaped',()=>{
  const btn=(id,t)=>'<b '+id+'>'+t+'</b>',toggle=(id,t,on)=>id+on,esc=x=>String(x).replaceAll('<','&lt;')
  const html=copies57(1,head57({name:'<i>',number:7,season:2,played:12,goals:1},'s',0,'iPhone'),{gone:true,at:0,device:'iPad'},true,5000,{esc,btn})
  assert.ok(!html.includes('<i>'));assert.match(html,/12 meczów · 1 gol/);assert.match(html,/Zakończ też tutaj/);assert.ok(!html.includes('Zachowaj oba'))
  const cloud={on:()=>true,state:{works:true,asks:{2:{}},last:0}}
  assert.match(phonePanel57({cloud,center:'on',nudge:'on',quiet:true},0,{btn,toggle}),/cloud57true.*pick572.*nudge57false.*center57scores/s)
  assert.ok(!phonePanel57({cloud,center:'off',nudge:'ask'},0,{btn,toggle}).includes('center57'))
  assert.ok(sum57('a')!==sum57('b')&&sum57('ab')!==sum57('ba'))
})
test('a gallery that does not fit keeps the first records and is not sent again',async()=>{
  const one=save('A',5),w=world(one.length*2+8),a=w.phone('iPhone');let writes=0
  const set=w.cells.set.bind(w.cells);w.cells.set=(k,v)=>{writes++;return set(k,v)}
  a.disk.set('ot.gallery','['+[1,2,3,4].map(n=>save('Z'+n,n)).join()+']');await a.cloud.start()
  assert.equal(JSON.parse(w.cells.get('gallery').text).length,2);assert.equal(writes,1)
  await a.cloud.sync();await a.cloud.news();assert.equal(writes,1);assert.equal(JSON.parse(a.disk.get('ot.gallery')).length,4)
})
// Google Play: nothing tells a phone about a copy from another device, a list of copies
// takes a while, and a write says 'other' when a different copy than expected lies there.
function google(){
  const accounts={x:new Map(),y:new Map()}
  return {accounts,phone(device,disk=new Map()){
    // `tight`: only texts shorter than that fit. A plain write learns it too late, a sure one throws.
    const fits=v=>!me.tight||v.length<me.tight,store=()=>({getItem:k=>disk.get(k)??null,setItem:(k,v)=>{if(fits(v))disk.set(k,v)},sureItem(k,v){if(!fits(v))throw Error('full');disk.set(k,v)},removeItem:k=>{disk.delete(k)}}),news=[],me={who:'x',asked:0,writes:0,skew:0}
    let turn=Promise.resolve(),t=0
    const line=work=>turn=turn.then(async()=>{await new Promise(r=>setTimeout(r,3));return work()})
    const ask=(what,o={})=>line(()=>{
      const cells=accounts[me.who]
      if(what==='cloud.start'||what==='cloud.heads'){me.asked++;if(me.off)return {works:false,device,heads:{}};return {works:true,device,id:me.id,who:me.who,heads:Object.fromEntries([...cells].map(([k,v])=>[k,v.head]))}}
      if(what==='cloud.read'){me.during?.();return cells.get(o.key)?.text}
      me.writes++
      if((cells.has(o.key)?JSON.parse(cells.get(o.key).head).at:0)!==o.over&&!me.odd)return 'other'
      if(me.odd)return 'other'
      cells.set(o.key,{head:o.head,text:o.text});return me.late?'failed':'ok'
    })
    const cloud=cloud57({ask,store,key:i=>'k'+i,now:()=>++t*10+device.length+me.skew,told:(...a)=>news.push(a)})
    return {disk,cloud,news,me}
  }}
}
test('Android: a device that has not looked for a while asks instead of covering a newer copy',async()=>{
  const g=google(),tablet=g.phone('tablet'),phone=g.phone('phone')
  tablet.disk.set('k1',save('Jan',10));await tablet.cloud.start();await phone.cloud.start();assert.equal(phone.disk.get('k1'),save('Jan',10))
  phone.disk.set('k1',save('Jan',15));await phone.cloud.sync()
  tablet.disk.set('k1',save('Jan',11));await tablet.cloud.sync()
  assert.equal(JSON.parse(g.accounts.x.get('career.1').text).played,15);assert.equal(tablet.cloud.state.asks[1].played,15);assert.equal(tablet.disk.get('k1'),save('Jan',11))
  await phone.cloud.news();assert.equal(phone.disk.get('k1'),save('Jan',15));assert.deepEqual(phone.cloud.state.asks,{})
  await tablet.cloud.choose(1,'mine');assert.equal(JSON.parse(g.accounts.x.get('career.1').text).played,11);assert.deepEqual(tablet.cloud.state.asks,{})
})
test('Android: the answer of the player meets a copy that is newer again',async()=>{
  const g=google(),a=g.phone('tablet'),b=g.phone('phone')
  a.disk.set('k1',save('A',5));await a.cloud.start();b.disk.set('k1',save('B',9));await b.cloud.start();assert.equal(b.cloud.state.asks[1].played,5)
  a.disk.set('k1',save('A',6));await a.cloud.sync();await b.cloud.choose(1,'mine')
  assert.equal(b.cloud.state.asks[1].played,6);assert.equal(JSON.parse(g.accounts.x.get('career.1').text).name,'A');assert.equal(b.disk.get('k1'),save('B',9))
  await b.cloud.choose(1,'mine');assert.equal(JSON.parse(g.accounts.x.get('career.1').text).name,'B')
})
test('Android: leaving and coming back at once never brings the previous save back',async()=>{
  const g=google(),a=g.phone('phone');a.disk.set('k1',save('A',1));a.disk.set('k2',save('B',1));await a.cloud.start()
  for(let n=2;n<14;n++){
    a.disk.set('k1',save('A',n));const jobs=n%2?[a.cloud.sync(),a.cloud.news()]:[a.cloud.news(),a.cloud.sync()]
    if(n%3===0){await new Promise(r=>setTimeout(r,4));a.disk.set('k2',save('B',n));jobs.push(a.cloud.sync())}
    await Promise.all(jobs);await a.cloud.sync()
    assert.equal(a.disk.get('k1'),save('A',n));assert.equal(JSON.parse(g.accounts.x.get('career.1').text).played,n);assert.deepEqual(a.cloud.state.asks,{})
  }
  assert.deepEqual(a.news,[])
})
test('Android: another account asks, and a copy that never fits is not asked about for ever',async()=>{
  const g=google(),old=g.phone('tablet'),a=g.phone('phone')
  old.me.who='y';old.disk.set('k1',save('A',4));await old.cloud.start()
  a.disk.set('k1',save('A',300));await a.cloud.start();assert.deepEqual(a.news,[])
  a.me.who='y';await a.cloud.start();assert.equal(a.disk.get('k1'),save('A',300));assert.equal(a.cloud.state.asks[1].played,4);assert.deepEqual(a.news,[['who']])
  a.me.who='x';await a.cloud.start();assert.deepEqual(a.cloud.state.asks,{});assert.equal(a.disk.get('k1'),save('A',300))
  a.me.odd=true;a.me.asked=0;a.disk.set('k1',save('A',301));await a.cloud.sync();assert.equal(a.me.asked,1);assert.equal(a.disk.get('k1'),save('A',301))
})
test('Android: a player who is not signed in is told to sign in, with the button right there',()=>{
  const btn=(id,t)=>'<b '+id+'>'+t+'</b>',toggle=(id,t,on)=>id+on,cloud=(works,on=true)=>({on:()=>on,state:{works,none:false,asks:{},last:0}}),show=(c,center)=>phonePanel57({cloud:c,center,nudge:'on'},0,{btn,toggle})
  try{
    globalThis.otPhone71={large:false}
    assert.match(show(cloud(false),'login'),/cloud57true.*trafi na twoje konto Google.*center57login.*nudge57/s);assert.equal(show(cloud(false),'login').split('center57login').length,2);assert.ok(!show(cloud(false),'login').includes('niedostępne'))
    assert.match(show(cloud(false,false),'login'),/tylko na tym urządzeniu.*nudge57.*center57login/s);assert.match(show(cloud(false),'on'),/niedostępne/);assert.match(show(cloud(null),'on'),/Sprawdzam kopię…/)
  }finally{delete globalThis.otPhone71}
  assert.match(show(cloud(false),'login'),/iCloud jest teraz niedostępny.*nudge57.*center57login/s)
})
const head1=g=>JSON.parse(g.accounts.x.get('career.1').head),one=async(n=10)=>{
  const g=google(),a=g.phone('tablet'),b=g.phone('phone');a.disk.set('k1',save('Jan',n));await a.cloud.start();await b.cloud.start();return {g,a,b}
}
test('matches played without a network are never replaced in silence, whichever copy Google keeps',async()=>{
  const {g,a,b}=await one(),x=g.accounts.x,common=x.get('career.1')
  // Both play on from the same copy, one of them without a network: both writes are 'ok'.
  a.disk.set('k1',save('Jan',18));await a.cloud.sync();const tablet=x.get('career.1')
  x.set('career.1',common);b.disk.set('k1',save('Jan',13));await b.cloud.sync();const phone=x.get('career.1')
  // The phone was the last: the tablet keeps its career and asks.
  await a.cloud.news();assert.equal(a.disk.get('k1'),save('Jan',18));assert.equal(a.cloud.state.asks[1].played,13)
  // Or the tablet was the last: now the phone asks.
  x.set('career.1',tablet);await b.cloud.news();assert.equal(b.disk.get('k1'),save('Jan',13));assert.equal(b.cloud.state.asks[1].played,18)
  // The answer is known to the other device, which does not ask again.
  await a.cloud.news();assert.deepEqual(a.cloud.state.asks,{})
  await b.cloud.choose(1,'mine',b.cloud.state.asks[1].at);assert.equal(head1(g).played,13);assert.deepEqual(Object.keys(head1(g).seen).length,2)
  await a.cloud.news();assert.equal(a.disk.get('k1'),save('Jan',13));assert.deepEqual(a.cloud.state.asks,{})
  a.disk.set('k1',save('Jan',14));await a.cloud.sync();await b.cloud.news();assert.equal(b.disk.get('k1'),save('Jan',14));assert.deepEqual([a.cloud.state.asks,b.cloud.state.asks],[{},{}]);assert.ok(phone)
})
test('a copy that arrived although its answer got lost is known as ours',async()=>{
  const {g,a}=await one()
  a.me.late=true;for(const n of [11,12]){a.disk.set('k1',save('Jan',n));await a.cloud.sync()}
  a.me.late=false;a.disk.set('k1',save('Jan',13));await a.cloud.sync()
  assert.deepEqual(a.cloud.state.asks,{});assert.equal(head1(g).played,13);assert.equal(JSON.parse(a.disk.get('ot.cloud57')).tried[1],undefined)
})
test('the answer counts for the copy on the screen, once, and also without a network',async()=>{
  const {g,a,b}=await one(5),old=a.cloud
  b.disk.set('k1',save('B',9));b.disk.delete('ot.cloud57');await b.cloud.start();const shown=b.cloud.state.asks[1].at
  a.disk.set('k1',save('Jan',8));await old.sync();await b.cloud.news()
  assert.equal(await b.cloud.choose(1,'mine',shown),true);assert.equal(b.cloud.state.asks[1].played,8);assert.equal(head1(g).name,'Jan')
  // Two taps are one answer.
  const at=b.cloud.state.asks[1].at;assert.deepEqual(await Promise.all([b.cloud.choose(1,'both',at),b.cloud.choose(1,'both',at)]),[true,null])
  assert.deepEqual([1,2,3].map(i=>b.disk.get('k'+i)||''),[save('B',9),save('Jan',8),'']);assert.equal(JSON.parse(g.accounts.x.get('career.2').text).played,8)
  // No connection: no dead buttons, the career opens and the question returns later.
  const w=await one(5);w.b.disk.set('k1',save('B',9));w.b.disk.delete('ot.cloud57');await w.b.cloud.start();w.b.me.off=true;await w.b.cloud.news()
  assert.deepEqual(w.b.cloud.state.asks,{});for(const what of ['mine','cloud','both'])assert.equal(await w.b.cloud.choose(1,what),false)
  w.b.me.off=false;await w.b.cloud.news();assert.equal(w.b.cloud.state.asks[1].played,5)
  // 'mine' that could not be sent is not asked about again.
  w.b.me.odd=false;const real=w.g.accounts.x.get('career.1');w.b.me.late=true;await w.b.cloud.choose(1,'mine');w.g.accounts.x.set('career.1',real);w.b.me.late=false
  w.b.disk.set('k1',save('B',10));await w.b.cloud.news();assert.deepEqual(w.b.cloud.state.asks,{});assert.equal(head1(w.g).name,'B')
  // Copies turned off: nothing is asked and nothing is sent.
  const o=await one(5);o.b.disk.set('k1',save('B',9));o.b.disk.delete('ot.cloud57');await o.b.cloud.start();o.b.cloud.turn(false);const n=o.b.me.writes
  assert.deepEqual(o.b.cloud.state.asks,{});assert.equal(await o.b.cloud.choose(1,'mine'),false);assert.equal(o.b.me.writes,n)
})
test('keeping both never covers a career that has just appeared in the free place',async()=>{
  const {g,a,b}=await one(5);b.disk.set('k1',save('B',9));b.disk.delete('ot.cloud57');await b.cloud.start()
  a.disk.set('k2',save('New',2));const jobs=[a.cloud.sync(),b.cloud.choose(1,'both'),b.cloud.news()];await Promise.all(jobs);await b.cloud.news();await a.cloud.news();await b.cloud.news()
  const all=[...[1,2,3].map(i=>b.disk.get('k'+i)),...[1,2,3].map(i=>g.accounts.x.get('career.'+i)?.text),...[1,2,3].map(i=>a.disk.get('k'+i))]
  for(const t of [save('B',9),save('Jan',5),save('New',2)])assert.ok(all.includes(t),t)
  assert.equal(a.disk.get('k2'),save('New',2))
})
test('the gallery keeps a career that ended during the copy, an unread copy, and rests afterwards',async()=>{
  const g=google(),a=g.phone('tablet'),b=g.phone('phone');a.disk.set('ot.gallery','['+save('A',300)+']');await a.cloud.start()
  b.disk.set('k1',save('B',400));b.me.during=()=>{b.me.during=null;b.disk.delete('k1');b.disk.set('ot.gallery','['+save('B',400)+']')};await b.cloud.start()
  assert.deepEqual(JSON.parse(b.disk.get('ot.gallery')).map(p=>p.name).sort(),['A','B'])
  await a.cloud.news();await b.cloud.news();const n=a.me.writes+b.me.writes;for(let i=0;i<4;i++){await a.cloud.news();await b.cloud.news()}assert.equal(a.me.writes+b.me.writes,n)
  const c=g.phone('new one'),cell=g.accounts.x.get('gallery');g.accounts.x.set('gallery',{head:cell.head,text:''});await c.cloud.start();assert.equal(c.me.writes,0)
})
const big=(name,games,x={})=>JSON.stringify({...JSON.parse(save(name,games)),filler:'x'.repeat(900),...x})
test('a phone with no room never wipes a copy, and nothing ends before it is on the disk',async()=>{
  const g=google(),a=g.phone('tablet'),b=g.phone('phone'),text=()=>JSON.parse(g.accounts.x.get('career.1').text||'{}')
  a.disk.set('k1',big('Jan',10));await a.cloud.start();b.me.tight=900
  // A new phone: the copy does not fit, and stays where it is.
  await b.cloud.start();await b.cloud.sync();assert.deepEqual([b.disk.has('k1'),b.news,text().played],[false,[],10])
  // A phone with an older save does not send it over the newer one.
  b.me.tight=0;await b.cloud.sync();assert.equal(JSON.parse(b.disk.get('k1')).played,10);b.me.tight=900
  a.disk.set('k1',big('Jan',25));await a.cloud.sync();await b.cloud.news();await b.cloud.sync();assert.deepEqual([JSON.parse(b.disk.get('k1')).played,text().played],[10,25])
  // 'Both' is refused as long as the second one has no room.
  b.disk.set('k1',big('Bob',40));b.disk.delete('ot.cloud57');await b.cloud.news();assert.equal(await b.cloud.choose(1,'both'),false)
  assert.deepEqual([text().name,JSON.parse(b.disk.get('k1')).name,b.disk.has('k2')],['Jan','Bob',false]);assert.equal(b.cloud.state.asks[1].name,'Jan')
  // A place that got full does not stop the other ones.
  b.disk.set('k3',save('C',1));await b.cloud.sync();assert.ok(g.accounts.x.has('career.3'))
  assert.throws(()=>sure57({sureItem(){throw Error('full')}},'ot.gallery','x'));const hub=readFileSync(new URL('hub.mjs',import.meta.url),'utf8');assert.match(hub,/sure57\(store\(\),'ot\.gallery'[^\n]+\n\s+store\(\)\.removeItem\(key\(slot\)\)/)
})
test('a copy without a list, a new phone, a phone from a backup and a wrong clock never roll a career back',async()=>{
  const put=(g,t,seen)=>g.accounts.x.set('career.1',{head:JSON.stringify({...head57(JSON.parse(t),sum57(t),9e9,'old'),...(seen?{seen}:{})}),text:t}),games=p=>JSON.parse(p.disk.get('k1')).played
  // An older version of the game writes no list of saves: fewer matches or another player ask, more matches do not.
  for(const [t,asks] of [[save('Jan',9),true],[save('Tom',30),true],[save('Jan',12),false]]){const {g,b}=await one();put(g,t);await b.cloud.news();assert.equal(!!b.cloud.state.asks[1],asks,t);assert.equal(b.disk.get('k1'),asks?save('Jan',10):t)}
  // The new phone has written nothing yet: what it took still counts, also against a longer career.
  for(const n of [11,35]){
    const {g,a,b}=await one(),old=g.accounts.x.get('career.1');a.disk.set('k1',save('Jan',30));await a.cloud.sync();const c=g.phone('new one');await c.cloud.start();assert.equal(games(c),30)
    const now=g.accounts.x.get('career.1');g.accounts.x.set('career.1',old);b.disk.set('k1',save('Jan',n));await b.cloud.sync();await c.cloud.news();assert.equal(games(c),30);assert.equal(c.cloud.state.asks[1].played,n);assert.ok(now)
  }
  // A phone set up from the backup of another one is a different device.
  for(const n of [11,25]){
    const g=google(),a=g.phone('phone');a.me.id='A';a.disk.set('k1',save('Jan',10));await a.cloud.start();const common=g.accounts.x.get('career.1'),b=g.phone('phone',new Map(a.disk));b.me.id='B';b.me.skew=5e3
    await b.cloud.start();assert.notEqual(JSON.parse(a.disk.get('ot.cloud57')).me,JSON.parse(b.disk.get('ot.cloud57')).me)
    b.disk.set('k1',save('Jan',20));await b.cloud.sync();g.accounts.x.set('career.1',common);a.me.skew=9e3;a.disk.set('k1',save('Jan',n));await a.cloud.sync();await b.cloud.news();assert.equal(games(b),20);assert.equal(b.cloud.state.asks[1].played,n)
  }
  // The clock was ahead when the common copy was made.
  const g=google(),a=g.phone('phone'),b=g.phone('tablet');a.me.skew=9e5;a.disk.set('k1',save('Jan',10));await a.cloud.start();await b.cloud.start();a.me.skew=0
  const common=g.accounts.x.get('career.1');a.disk.set('k1',save('Jan',20));await a.cloud.sync();g.accounts.x.set('career.1',common);b.me.skew=5e3;b.disk.set('k1',save('Jan',25));await b.cloud.sync();await a.cloud.news()
  assert.equal(games(a),20);assert.equal(a.cloud.state.asks[1].played,25)
})
test('looking at the next match, or a lost answer, never turns a newer copy into a question',async()=>{
  const {g,a,b}=await one()
  a.disk.set('k1',save('Jan',11));await a.cloud.sync()
  b.disk.set('k1',JSON.stringify({...JSON.parse(save('Jan',10)),previewSeed:77,seen86:{shop:3}}));await b.cloud.news();assert.equal(b.disk.get('k1'),save('Jan',11));assert.deepEqual(b.cloud.state.asks,{})
  // The marks alone are not sent: the other device would take them for progress.
  const quiet=b.me.writes;b.disk.set('k1',JSON.stringify({...JSON.parse(save('Jan',11)),previewSeed:5}));await b.cloud.sync();assert.equal(b.me.writes,quiet);assert.equal(head1(g).device,'tablet')
  // Something real has changed: the player decides.
  a.disk.set('k1',save('Jan',12));await a.cloud.sync();b.disk.set('k1',JSON.stringify({...JSON.parse(save('Jan',11)),previewSeed:77,goals:12}));await b.cloud.news();assert.equal(b.cloud.state.asks[1].played,12);await b.cloud.choose(1,'cloud')
  // The game was closed before the answer came, and the other device has gone on from that copy.
  b.me.late=true;b.disk.set('k1',save('Jan',13));await b.cloud.sync();await a.cloud.news();assert.equal(a.disk.get('k1'),save('Jan',13));a.disk.set('k1',save('Jan',14));await a.cloud.sync();b.me.late=false
  await b.cloud.news();assert.deepEqual(b.cloud.state.asks,{});assert.equal(b.disk.get('k1'),save('Jan',14));assert.equal(head1(g).played,14)
})
test('the answer opens the career at once, and the gallery returns to an empty cloud',async()=>{
  const {g,b}=await one(5);b.disk.set('k1',save('B',9));b.disk.delete('ot.cloud57');await b.cloud.start()
  const order=[],set=g.accounts.x.set.bind(g.accounts.x);g.accounts.x.set=(k,v)=>{order.push(k);return set(k,v)}
  await b.cloud.choose(1,'mine',undefined,()=>order.push('open'));assert.deepEqual(order,['open','career.1'])
  b.disk.set('ot.gallery','['+save('Old',300)+']');await b.cloud.sync();assert.ok(g.accounts.x.has('gallery'));g.accounts.x.clear();await b.cloud.news()
  assert.equal(JSON.parse(g.accounts.x.get('gallery').text)[0].name,'Old');assert.equal(head1(g).name,'B');const n=b.me.writes;await b.cloud.news();assert.equal(b.me.writes,n)
})
test('answers for two careers do not wait for each other',async()=>{
  const g=google(),a=g.phone('tablet'),b=g.phone('phone');a.disk.set('k1',save('A',1));a.disk.set('k2',save('B',2));await a.cloud.start();b.disk.set('k1',save('C',3));b.disk.set('k2',save('D',4));await b.cloud.start()
  assert.deepEqual(Object.keys(b.cloud.state.asks),['1','2']);assert.deepEqual(await Promise.all([b.cloud.choose(1,'mine'),b.cloud.choose(2,'cloud')]),[true,true])
  assert.deepEqual([1,2].map(i=>JSON.parse(g.accounts.x.get('career.'+i).text).name),['C','B']);assert.equal(b.disk.get('k2'),save('B',2));await b.cloud.news();assert.deepEqual(b.cloud.state.asks,{})
})
test('an answer never writes during a match',async()=>{
  const g=google(),a=g.phone('tablet'),b=g.phone('phone');let match=false
  a.disk.set('k1',save('A',1));a.disk.set('k2',save('B',2));await a.cloud.start();b.disk.set('k1',save('C',3));await b.cloud.start(()=>!match)
  // The match has begun while the copy was on its way: nothing is replaced and the question stays.
  match=true;assert.equal(await b.cloud.choose(1,'cloud',undefined,undefined,()=>!match),false);assert.equal(b.disk.get('k1'),save('C',3));assert.ok(b.cloud.state.asks[1])
  // The tablet plays both careers on. The answer goes out, the other career waits for the end of the match.
  a.disk.set('k2',save('B',5));await a.cloud.sync();await b.cloud.choose(1,'mine',undefined,undefined,()=>!match);assert.equal(b.disk.get('k2'),save('B',2));assert.equal(JSON.parse(g.accounts.x.get('career.1').text).name,'C')
  match=false;await b.cloud.news();assert.equal(b.disk.get('k2'),save('B',5))
})
