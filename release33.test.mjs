import test from 'node:test'
import assert from 'node:assert/strict'
import {kick,stepBall,chip33,CHIP66,FREE66,carry33,drop33,roofPoint} from './physics.mjs'
import {act,update,press,create,landing33} from './game.mjs'
import {KINDS,build,setupOf} from './scenarios.mjs'
import {DEEP33,MID33,look33} from './plays33.mjs'
import {generate,proceed,seedFor} from './match.mjs'
import {createFx,spawn,stepFx} from './fx.mjs'
import {impact} from './contact.mjs'
import {ballon33,major33} from './world.mjs'
import {rookie,sign,settle,resume} from './career.mjs'

const kinds=['chainDeep','chainMid']
const setups=function*(step=1){
 for(const name of kinds){
  const type=KINDS.findIndex(k=>k.name===name)
  for(let v=0;v<KINDS[type].count;v+=step)yield build(setupOf(type,v),v*7919+5,[v%3,v%5])
 }
}
const play=s=>{for(let i=0;i<1400&&s.phase!=='end';i++)update(s,1/120);return s}

// ---- passes
test('a chip clears a rival in the way and comes down where the pull says',()=>{
 for(const kind of ['pass','shot'])for(const power of [.2,.5,.8])for(const lift of [CHIP66,.6,.9]){
  const b=kick({x:0,y:60,z:.11},{power,lift,kind,skill:1})
  let near=null,land=null,rise=Infinity
  for(let i=0;i<1200&&land==null;i++){
   stepBall(b,1/120)
   if(near==null&&60-b.y>=2)near=b.z
   if(b.vz>rise)land=60-b.y
   rise=b.vz
  }
  assert.ok(near>.95,`2 m away the ball is ${near} m high`)
  assert.ok(Math.abs(land-carry33(power,1))<1.6,`${land} instead of ${carry33(power,1)}`)
 }
 // One line for a shot, a volley and a pass. Corners and headers do not chip, and over a
 // wall the line lies lower.
 for(const kind of ['pass','shot','volley'])assert.ok(!chip33(kind,CHIP66-.01)&&chip33(kind,CHIP66)&&!chip33(kind,.9,true)&&!chip33(kind,FREE66-.01,false,FREE66))
 assert.ok(!chip33('header',.9)&&!chip33('dribble',.9))
 const low=impact({kind:'pass'},{x:0,y:0,r:100},0,36),high=impact({kind:'pass'},{x:0,y:0,r:100},0,42)
 assert.ok(!chip33('pass',low.lift)&&chip33('pass',high.lift))
})
test('drop33 foretells where a ball in the air can be met',()=>{
 const b=kick({x:0,y:60,z:.11},{power:.5,lift:.5,kind:'pass'})
 for(let i=0;i<40;i++)stepBall(b,1/120)
 const spot=drop33(b,1.5)
 while(b.vz>0||b.z>1.5)stepBall(b,1/120)
 assert.ok(Math.hypot(b.x-spot.x,b.y-spot.y)<.8)
})
test('a rival two metres away can be lobbed, a pass along the grass is his',()=>{
 let over=0,through=0
 for(let i=0;i<24;i++){
  const s=build(setupOf(KINDS.findIndex(k=>k.name==='chainMid'),i*5),i*31+3)
  const b=s.ball,mate=s.mates[0]
  for(const p of s.defenders)Object.assign(p,{x:-30+p.number*2,y:100})
  for(const p of s.mates)p.run33=null
  Object.assign(mate,{x:b.x,y:b.y-22})
  Object.assign(s.defenders[0],{x:b.x,y:b.y-2})
  // Two rivals far away keep the partner onside.
  Object.assign(s.defenders[1],{x:30,y:20})
  Object.assign(s.defenders[2],{x:-30,y:20})
  const low=structuredClone(s)
  act(s,{kind:'pass',angle:0,power:(22/.98-6)/39,lift:.45})
  act(low,{kind:'pass',angle:0,power:.6,lift:.1})
  over+=!!play(s).chainNext
  through+=!!play(low).chainNext
 }
 assert.ok(over>=22,over+' of 24 lobs')
 assert.equal(through,0)
})
test('every passing play has a way out along the ground or over the rivals',()=>{
 const names=new Set()
 for(const s of setups(5)){
  names.add(s.play33.name)
  const b=s.ball
  let ways=0
  for(const m of s.mates){
   if(!m.open33)continue
   const d=Math.hypot(m.x-b.x,m.y-b.y),angle=Math.atan2(m.x-b.x,b.y-m.y)
   for(const [lift,power] of [[.1,.3+d/60],[.5,(d/.98-6)/39]]){
    const t=structuredClone(s)
    act(t,{kind:'pass',angle,power:Math.max(.12,power),lift})
    ways+=!!play(t).chainNext
   }
  }
  assert.ok(ways,`${s.play33.name} ${s.setup} is a dead end`)
 }
 assert.equal(names.size,DEEP33.length+MID33.length)
 assert.equal(names.size,13)
})
test('plays start fair: nobody moves before the pull and partners who call are in the picture',()=>{
 for(const s of setups(5)){
  const before=s.players.map(p=>[p.x,p.y])
  for(let i=0;i<120;i++)update(s,1/120)
  assert.deepEqual(s.players.map(p=>[p.x,p.y]),before)
  assert.equal(s.look33,look33(s))
  s.aiming=true
  for(let i=0;i<120;i++){press(s,1/120);update(s,1/120)}
  assert.equal(s.phase,'aim',s.play33.name)
 }
})
test('the ring shows the landing spot, who reaches it and whether it is contested',()=>{
 const s=create(0)
 for(const p of s.defenders)Object.assign(p,{x:-30,y:90})
 const m=s.mates[0],b=s.ball
 for(const p of s.mates)Object.assign(p,{x:30,y:95})
 const power=.4,l=landing33(s,.3,power)
 assert.ok(!l.partner)
 Object.assign(m,{x:l.x+1,y:l.y})
 assert.equal(landing33(s,.3,power).partner,m)
 assert.ok(!landing33(s,.3,power).contested)
 Object.assign(s.defenders[0],{x:l.x,y:l.y})
 Object.assign(m,{x:l.x+4,y:l.y})
 assert.ok(landing33(s,.3,power).contested)
 assert.ok(Math.abs(Math.hypot(l.x-b.x,l.y-b.y)-l.metres)<.01)
})
test('a completed pass is named, counted and celebrated; a lost one ends the run',()=>{
 let s=null
 for(let i=0;i<400;i++){
  const t=generate(seedFor('chainDeep',i*977))
  if(t.play33.name!=='nad')continue
  const m=t.mates.find(p=>p.calls33),b=t.ball
  act(t,{kind:'pass',angle:Math.atan2(m.x-b.x,b.y-m.y),power:(Math.hypot(m.x-b.x,m.y-b.y)/.98-6)/39,lift:.5})
  if(play(t).chainNext){s=t;break}
 }
 assert.equal(s.pass33.title,'NAD PRESSINGIEM')
 assert.ok(s.pass33.beaten>0&&s.pass33.metres>15&&s.pass33.streak===1)
 const e=s.fx.find(e=>e.kind==='linked33'),sys=createFx()
 assert.ok(e.badge&&e.path.length>5)
 spawn(sys,e)
 assert.ok(sys.parts.some(q=>q.type==='badge33')&&sys.parts.some(q=>q.type==='ribbon33'))
 for(let i=0;i<300;i++)stepFx(sys,1/60)
 assert.equal(sys.parts.length,0)
 const n=proceed(s)
 assert.equal(n.streak33,1)
 assert.match(n.feed[0].text,/pressing|rywalem/i)
 // The next action has not been played yet, so losing it is what ends the run.
 n.kick33={x:0,y:0,rivals:[]};n.pass33=null;n.phase='end';n.chainNext=false
 assert.equal(proceed(n)?.streak33??0,0)
})
test('a match keeps bringing different passing plays',()=>{
 const seen=new Set()
 for(let i=0;i<260;i++)for(const name of kinds)seen.add(generate(seedFor(name,i*977)).play33.name)
 assert.ok(seen.size>=11,[...seen].join())
})

// ---- the roof of the net from outside
// Shots over the bar that come down on the net, played through the game.
const landings=[]
for(let seed=0;seed<9000&&landings.length<40;seed++){
 const s=create(0)
 const r=k=>{const v=Math.sin(seed*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)}
 s.seed=seed;s.mates=[];s.defenders=[];s.players=[s.hero,s.keeper]
 act(s,{kind:'shot',angle:(r(1)-.5)*.5,power:.5+.5*r(2),lift:.1+.5*r(3)})
 for(let i=0;i<900&&s.phase!=='out'&&s.phase!=='end';i++)update(s,1/120)
 if(s.roof33)landings.push(s)
}
test('a ball that comes down on the net rests on the mesh and never falls into the goal',()=>{
 assert.ok(landings.length>=25,landings.length+' landings')
 const rests=[]
 for(const origin of landings){
  const s=structuredClone(origin)
  let on=0,sag=0,first=null
  for(let i=0;i<420;i++){
   update(s,1/120)
   const b=s.ball
   if(b.roofTop?.on){first??=b.y;on++;sag=Math.max(sag,b.roofTop.depth)}
   assert.ok(!b.inNet&&!s.finish,'it is not a goal')
   assert.ok(!(b.z<1.95&&b.y>-1.6&&b.y<-.05&&Math.abs(b.x)<3.6),`seed ${s.seed} fell through the roof`)
  }
  assert.ok(on&&sag<.6,`seed ${s.seed}: ${on} steps, sag ${sag}`)
  if(first>-1.2)rests.push([on,sag])
  assert.ok(s.ball.z<.6&&(s.ball.y<-1.6||s.ball.y>0||Math.abs(s.ball.x)>3.6),'it rolls off to the ground')
  assert.ok(s.fx.some(e=>e.kind==='roofNet'),'the net is heard')
 }
 // Unless it only brushes the back edge, the ball visibly rests on the mesh.
 assert.ok(rests.length>=5&&rests.every(([on,sag])=>on>20&&sag>.05),JSON.stringify(rests))
})
test('the mesh sags under the ball and is flat again afterwards',()=>{
 const s=structuredClone(landings[0])
 let deepest=9
 for(let i=0;i<600;i++){
  update(s,1/120)
  const b=s.ball
  if(b.roofTop?.on)deepest=Math.min(deepest,roofPoint(b,b.x,Math.min(1,Math.max(0,-b.y/1.7)))[2])
 }
 assert.ok(deepest<2.41,deepest)
 assert.ok(Math.abs(roofPoint(s.ball,0,.5)[2]-2.44)<.02)
})

// ---- the Golden Ball
test('the Golden Ball needs the Champions League, the World Cup or the Euros',()=>{
 for(const name of ['Liga Elity','Mistrzostwa świata','Mistrzostwa świata 2030','Mistrzostwa Europy'])assert.ok(major33(name),name)
 for(const name of ['Mistrzostwo · Liga Polska 1','Puchar kraju','Puchar Kontynentu','Awans','Król strzelców',undefined])assert.ok(!major33(name),String(name))
})
test('winning only the domestic league never gives the Golden Ball',()=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 let n=0,titles=0,ours=0
 for(let year=0;year<4;year++){
  for(let i=0;i<120;i++){
   c.world.power[c.world.me]=99
   c.seed=9e6+n++
   settle(c,{seed:c.seed,rating:9,score:[6,0],success:3,goals:4,assists:1,energyUsed:0})
   delete c.story;c.energy=100
   if(c.world.end)break
   resume(c)
  }
  const a=c.archive.at(-1),major=a.honors.some(major33)
  titles+=a.honors.some(h=>h.startsWith('Mistrzostwo'))
  ours+=a.honors.includes('Kryształowa Piłka')
  assert.ok(a.winners['Kryształowa Piłka'],'somebody wins it')
  if(a.honors.includes('Kryształowa Piłka'))assert.ok(major,a.honors.join())
  // Everybody on the shortlist won one of the three tournaments.
  for(const p of ballon33(c))assert.ok(p.titles33.length&&p.titles33.every(major33))
  // From the third season the club plays in the Champions League.
  if(year)c.world.entries[0][0]=c.world.me
  resume(c)
 }
 assert.ok(titles>=2,titles+' domestic titles')
 assert.ok(ours>=1&&ours<4,ours+' Golden Balls')
})
