// Stage 3, phase D4: who asks for a player across an ocean. Europe among itself is as it was; between the
// continents only leagues a real move goes to. No amount changes here: the same clubs pay the same money.
// node --test lands96g.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {load,play} from './bot90.mjs'
import {leagues,zone96,rank90,tongue90,lands} from './lands90.mjs'
import {near96} from './world.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here)
const where=(w,id)=>{const d=w.divisions.findIndex(x=>x.includes(id));return d<0?null:{country:leagues[d][1],tier:leagues[d][2],d}}
test('D4: the rule, league by league',()=>{
 let world=null;play(g,{seed:1,origin:18,nationality:3,seasons:1},(name,c)=>{world??=structuredClone(c.world)})
 const w=world,first=(land,level)=>w.divisions[leagues.findIndex(l=>l[1]===land&&l[2]===level)][0]
 const sees=(from,level,to,tier)=>near96(w,first(from,level))({country:to,tier})
 // Inside a country and inside Europe nothing is closed.
 for(let land=0;land<lands.length;land++)for(const level of [1,2,3]){if(!leagues.some(l=>l[1]===land&&l[2]===level))continue
  for(const tier of [1,2,3])assert.ok(sees(land,level,land,tier))
  if(!zone96(land))for(let to=0;to<18;to++)for(const tier of [1,2,3])assert.ok(sees(land,level,to,tier),land+' '+to)}
 // Argentina 1: Brazil, Mexico and the USA down to the second level; Europe's first leagues, and the
 // second leagues of its five big countries only.
 assert.ok(sees(19,1,18,1)&&sees(19,1,21,2)&&sees(19,2,20,1)&&!sees(19,1,18,3)&&!sees(19,1,23,3))
 assert.ok(sees(19,1,9,1)&&sees(19,2,1,1)&&sees(19,1,1,2)&&!sees(19,1,9,2)&&!sees(19,1,0,2)&&!sees(19,1,3,3))
 assert.deepEqual(lands.flatMap((_,n)=>!zone96(n)&&rank90(n)===1?[n]:[]),[1,2,3,4,5])
 // The third level of the Americas is seen at home and by its continent, never from Europe.
 assert.ok(sees(23,3,19,1)&&sees(18,3,21,2)&&!sees(23,3,9,1)&&!sees(18,3,1,1))
 // From Europe: the first leagues of the Americas, for a man of the first two levels.
 assert.ok(sees(0,1,20,1)&&sees(3,2,18,1)&&!sees(0,1,20,2)&&!sees(1,1,22,3)&&!sees(0,3,20,1))
 // A world of package 95 has no such rule.
 const old={...w,divisions:w.divisions.slice(0,64)};for(const tier of [1,2,3])assert.ok(near96(old,old.divisions[0][0])({country:23,tier}))
})
test('D4: careers of both sides of the ocean: no offer breaks the rule, and the ocean is crossed both ways',()=>{
 const sum={},moves={};let offers=0
 for(const [origin,seed,style] of [[18,1,'climb'],[19,2,'climb'],[20,3,'climb'],[21,4,'climb'],[22,5,'climb'],[23,6,'climb'],[23,8,'stay'],[0,9,'climb'],[1,10,'climb'],[3,12,'climb']]){
  let seen=null,was=null,first=true
  play(g,{seed,origin,nationality:3,seasons:7,style},(name,c)=>{
   const w=c.world;if(!w)return
   const me=where(w,w.me);if(!me)return
   // The academy of each of the six countries starts there, with a board in the country's language.
   if(first){first=false;assert.equal(me.country,origin,'the career starts at home');if(origin>=18)assert.equal(tongue90(lands[origin]),['Portugalia','Hiszpania','Anglia','Hiszpania','Hiszpania','Hiszpania'][origin-18])}
   if(was&&was.country!==me.country){const k=(zone96(was.country)||'E')+'>'+(zone96(me.country)||'E');moves[k]=(moves[k]||0)+1}
   was=me
   const m=w.market;if(!m||m===seen)return;seen=m
   const near=near96(w),late=m.late49
   for(const o of m.offers){const x=where(w.next?{divisions:w.next}:w,o.id)||where(w,o.id);if(!x)continue;offers++
    const from=zone96(me.country)||'E',to=x.country===me.country?'home':zone96(x.country)||'E'
    ;(sum[from]??={})[to]=(sum[from][to]||0)+1
    // The childhood club, a coach who moved and a talk behind the scenes ask from anywhere.
    const free=o.id===c.home35?.id||o.id===w.call40?.club||o.tip49||late
    if(!free)assert.ok(near(x),'season '+c.season+': '+JSON.stringify(me)+' is asked by '+JSON.stringify(x))
   }})
 }
 console.log(JSON.stringify({offers,sum,moves}))
 assert.ok(offers>150,offers+' offers')
 // A player of the Americas hears mostly from home and from his continent, and Europe calls too.
 for(const z of ['S','N']){const s=sum[z],all=Object.values(s).reduce((a,b)=>a+b,0),own=(s.home||0)+(s.S||0)+(s.N||0)
  assert.ok(own>all*.5,z+' '+JSON.stringify(s));assert.ok((s.E||0)>0,z+' never hears from Europe '+JSON.stringify(s))}
 // The six countries are reached from Europe and left for Europe.
 assert.ok((sum.E.S||0)+(sum.E.N||0)>0,'Europe never hears from the Americas '+JSON.stringify(sum.E))
 assert.ok((moves['S>E']||0)+(moves['N>E']||0)>0,'nobody leaves for Europe '+JSON.stringify(moves))
})
