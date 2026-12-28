import test from 'node:test'
import assert from 'node:assert/strict'
import {career35,players35} from './bot35.mjs'
import {all88,choices52,lines88,answer52,close52,titles88} from './laurels88.mjs'
import {open52} from './gala52.mjs'
import {mods49,goalPanel49,round49} from './events49.mjs'
const full=()=>{const {c}=career35(players35.great,2,1);c.ties.fill(100);c.morale=c.energy=100;c.world.trust=100;if(c.kin37)c.kin37.family=c.kin37.friend=100;delete c.support;delete c.scenes52;return c}
const kinds=[{kind:'gala',place:0},{kind:'gala',place:1},{kind:'lost',name:'Liga Elity'},{kind:'up',name:'Awans'},{kind:'cup',name:'Liga Elity'},{kind:'cup',name:'Puchar kraju · Niemcy',captain:true},{kind:'title',name:'Mistrzostwo · Liga Niemiecka 1'},{kind:'cup',name:'Mistrzostwa świata'}]
const scene=k=>({...k,label:'Kryształowa Piłka',top:[0,1,2].map(i=>({me:i===k.place}))})
test('v88: every answer brings something even when every bar is full',()=>{
 const c=full()
 for(const x of all88.flat())assert.ok(lines88(c,x).join('').length>10,x.text)
 for(const k of kinds){
  c.scenes52=[scene(k)];const list=choices52(c,c.scenes52[0])
  assert.equal(list.length,k.kind==='gala'&&!k.place?4:3)
  for(let i=0;i<list.length;i++){
   const d=structuredClone(c),s=d.scenes52[0];if(s.kind==='gala')assert.ok(open52(d))
   const n=d.ev49?.mods.length||0
   assert.ok(answer52(d,i));assert.notEqual(s.fx,'');assert.doesNotMatch(s.fx,/bez zmian|undefined|NaN/)
   assert.ok(d.support==='morale'||d.ev49.mods.length>n);assert.ok(close52(d))
  }
 }
})
test('v88: the answers change from one moment to the next',()=>{
 const c=full()
 for(const k of kinds){
  let last=[]
  const all=new Set()
  for(let n=0;n<12;n++){
   c.scenes52=[scene(k)];if(k.kind==='gala')open52(c)
   const now=choices52(c,c.scenes52[0]).map(x=>x.text)
   assert.equal(new Set(now).size,now.length);assert.ok(now.every(t=>!last.includes(t)),k.kind+': '+now)
   // The same page after the game is opened again.
   assert.deepEqual(choices52(structuredClone(c),c.scenes52[0]).map(x=>x.text),now)
   now.forEach(t=>all.add(t));last=now;answer52(c,n%now.length);close52(c)
  }
  assert.ok(all.size>=9,k.kind+' '+all.size)
 }
})
test('v88: what was promised works in the next matches and is on the Play page',()=>{
 const c=full(),x=all88.flat().find(x=>x.mods?.[0].skill&&x.mods[0].n===3)
 c.ev49={...c.ev49,mods:[{...x.mods[0],key:'scene88',title:titles88.cup}],over:[],later:[],next:[],flags:{}}
 assert.equal(mods49(c).skill,.02);assert.match(goalPanel49(c),/Po zdobyciu trofeum.*celniejsze zagrania/)
 for(let i=0;i<3;i++)round49(c,{score:[1,0]},{home:true})
 assert.equal(mods49(c).skill,0);assert.equal(goalPanel49(c),'')
})
test('v88: after a national match nothing is about the club manager, a last season has no next year',()=>{
 const c=full(),seen=(k,n=14)=>{const out=[];c.turns88={};for(let i=0;i<n;i++){c.scenes52=[scene(k)];if(k.kind==='gala')open52(c);const list=choices52(c,c.scenes52[0]);out.push(...list);answer52(c,i%list.length);close52(c)}return out}
 for(const captain of [true,false])for(const k of [{kind:'cup',name:'Mistrzostwa świata',captain},{kind:'cup',name:'Mistrzostwa Europy',captain},{kind:'lost',name:'Mistrzostwa świata',captain}]){
  const list=seen(k);assert.ok(list.length>20)
  for(const x of list){assert.equal(x.fx.T,undefined,x.text);assert.doesNotMatch(x.text,/trenerowi/)}
 }
 assert.ok(seen({kind:'cup',name:'Mistrzostwa świata',captain:true}).some(x=>/selekcjonerowi/.test(x.text)))
 assert.ok(seen({kind:'cup',name:'Liga Elity',captain:true}).some(x=>x.fx.T))
 // The gala of the season after which he stops: nobody books a seat for next year.
 c.last63={season:c.season,age:c.age}
 for(const x of seen({kind:'gala',place:1}))assert.doesNotMatch(x.text+x.said,/przyszły rok|za rok/i,x.text)
})
