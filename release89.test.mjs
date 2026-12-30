// v89: the picture of the match with the new players, drawn on a canvas that only
// remembers where things were put. Each test is a fault found in the review of the match.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

function canvas(width,height){
  const stack=[],mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]]
  let m=[1,0,0,1,0,0]
  const own={canvas:{width,height},globalAlpha:1,fillStyle:'',strokeStyle:'',texts:[],rects:[],fills:[],strokes:0,copies:[],drawImage(p,...a){own.copies.push([p,...a])},lift:null,ring:null,ellipse(x,y,rx){if(rx===.81)own.ring=[m[4],m[5]]},stroke(){own.strokes++},
    save(){stack.push([m,own.globalAlpha])},restore(){const s=stack.pop();if(s)[m,own.globalAlpha]=s},
    translate(x,y){m=mul(m,[1,0,0,1,x,y])},scale(x,y){m=mul(m,[x,0,0,y,0,0]);if(!own.lift&&stack.length===1&&x===y)own.lift=m},rotate(a){m=mul(m,[Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0])},
    transform(...a){m=mul(m,a)},setTransform(...a){m=a.length>1?a:[1,0,0,1,0,0]},getTransform:()=>({a:m[0],b:m[1],c:m[2],d:m[3],e:m[4],f:m[5]}),
    createLinearGradient:()=>({stops:[],addColorStop(at,color){this.stops.push(color)}}),createRadialGradient:()=>({addColorStop(){}}),createPattern:()=>({}),measureText:t=>({width:String(t).length*8}),
    fill(){own.fills.push([own.fillStyle.stops||[],own.globalAlpha])},fillRect(x,y,w,h){own.rects.push([own.fillStyle,w,h])},
    fillText(t,x=0,y=0){own.texts.push({t:String(t),x:m[0]*x+m[2]*y+m[4],y:m[1]*x+m[3]*y+m[5]})}}
  return new Proxy(own,{get:(t,k)=>k in t?t[k]:()=>{},set:(t,k,v)=>{t[k]=v;return true}})
}
globalThis.Path2D??=class{}
globalThis.document??={createElement:()=>{const c={width:0,height:0};c.getContext=()=>canvas(c.width,c.height);return c},documentElement:{lang:'pl'}}
let now=1000
Object.defineProperty(globalThis,'performance',{value:{now:()=>now},configurable:true})
const {render,captureFrame,drawn91}=await import('./view.mjs')
const {drawPlayer,fieldBody}=await import('./player2d.mjs')
const {safe45}=await import('./weather.mjs')
const {stage89,dance91}=await import('./stage89.mjs')
const {create,update}=await import('./game.mjs')

const [w,h]=[390,844]
// One frame: two steps of the match and the picture. The ring lies on the grass under the hero.
function frame(s,steps=2){
  for(let i=0;i<steps;i++)update(s,1/120)
  now+=1000/60
  // The whole pitch is painted through one more enlargement: the camera close to a player.
  const c=canvas(w,h),flat=render(c,w,h,s,null),[a,,,,x0,y0]=c.lift||[1,0,0,1,0,0]
  const project=(...p)=>{const [x,y]=flat(...p);return [a*x+x0,a*y+y0]}
  return {project,zoom:a,texts:c.texts,ring:c.ring,c}
}
function shot({x=6,y=17,z=0,kind='shot',dx=.35,dy=-.5}={}){
  const s=create(1),b=s.ball,p=s.hero
  s.appearance={joy:'serce',skin:'#d58e58',hair:'#3a2418'}
  Object.assign(p,{x,y,vx:2.4,vy:-3.1});Object.assign(b,{x:x+dx,y:y+dy,z,spin:0})
  for(const d of s.defenders)Object.assign(d,{x:d.x<0?-20:20,y:30})
  Object.assign(s.keeper,{x:3,y:1});s.cooldown=9
  frame(s,0)
  Object.assign(s,{kicker:p,last:p,kickKind:kind,kind,kickTime:s.time,phase:'flight',elapsed:0,power:.8,strike:'drive',origin88:{x:b.x,y:b.y,z:b.z,incoming:1},passOnly:false,chain:undefined,penalty:undefined})
  const t=Math.hypot(b.x+2.6,b.y)/24
  Object.assign(b,{vx:(-2.6-b.x)/t,vy:-b.y/t,vz:4.9*t+(.9-z)/t})
  return s
}

test('v89 the pitch does not slide under a player who celebrates',()=>{
  const s=shot(),seen=[]
  let spot
  for(let i=0;i<260;i++){
    const f=frame(s)
    if(s.goalTime!=null)spot??=[s.hero.x,s.hero.y]
    if(s.goalTime!=null&&s.time-s.goalTime>1.42)seen.push(f.project(...spot))
  }
  assert.equal(s.phase,'end');assert.ok(s.finish&&seen.length>60)
  for(let i=1;i<seen.length;i++)assert.ok(Math.hypot(seen[i][0]-seen[i-1][0],seen[i][1]-seen[i-1][1])<.4,'frame '+i+' '+seen[i]+' '+seen[i-1])
  // v91: the match leaves him where he scored as well.
  assert.deepEqual([s.hero.x,s.hero.y],spot)
})
test('v90 a goal of a partner: the camera goes straight to him, never to a place between the two of you',()=>{
  for(const [mx,my] of [[-7,16],[8,11],[1,24]]){
    const s=shot({x:mx,y:my}),mate=s.mates[0],hero=s.hero
    // The partner shoots, you stand far away.
    Object.assign(mate,{x:mx,y:my,vx:0,vy:0});Object.assign(hero,{x:mx>0?-9:9,y:27,vx:0,vy:0});Object.assign(s,{kicker:mate,last:mate})
    const seen=[];let spot,start
    for(let i=0;i<260&&!(s.goalTime!=null&&s.time-s.goalTime>2);i++){
      const f=frame(s);if(s.goalTime==null)continue
      spot??=[mate.x,mate.y];const at=f.project(...spot);start??=at
      seen.push([...at,f.zoom,s.time-s.goalTime])
    }
    assert.ok(s.goalTime!=null&&seen.length>50,'goal')
    const moving=seen.filter(p=>p[3]>.34&&p[3]<1.05),end=seen.at(-1)
    assert.ok(Math.abs(end[0]-w/2)<14,'in the middle '+end)
    for(let i=1;i<moving.length;i++){
      const was=Math.abs(moving[i-1][0]-end[0]),is=Math.abs(moving[i][0]-end[0])
      assert.ok(is<=was+1.2,'he never moves away from the middle '+[mx,my,was,is])
      assert.ok(moving[i][2]>=moving[i-1][2]-.004,'the picture only grows')
    }
  }
})
test('v90 the pitch stands still in the close-up after a miss, also when his legs still carry him',()=>{
  const s=shot();let spot,seen=[]
  Object.assign(s.ball,{vx:16,vy:-22,vz:3})
  for(let i=0;i<420;i++){
    // The page decides about the reaction when the action is over.
    if(s.phase==='end'&&!s.reaction88){s.reaction88='miss';s.whistle88=s.time}
    const f=frame(s);if(!s.reaction88)continue
    s.hero.vx=2.2 // the engine still slows him down
    const age=s.time-s.whistle88;if(age>.9&&age<2.2){spot??=[s.hero.x,s.hero.y];seen.push(f.project(...spot))}
  }
  assert.ok(seen.length>40,'a miss was seen '+s.message)
  for(let i=1;i<seen.length;i++)assert.ok(Math.hypot(seen[i][0]-seen[i-1][0],seen[i][1]-seen[i-1][1])<.8,'frame '+i)
})
test('v90 when the camera has arrived it does not move at all, and the pitch is painted only once',()=>{
  for(const joy of ['serce','salto','slizg']){
    const s=shot(),rest=[],before=[];s.appearance.joy=joy
    let spot
    for(let i=0;i<300&&!(s.goalTime!=null&&s.time-s.goalTime>2.2);i++){
      const f=frame(s);if(s.goalTime==null){before.push(f.c.strokes);continue}
      spot??=[s.hero.x,s.hero.y];if(s.time-s.goalTime>1.6)rest.push([...f.project(...spot),f])
    }
    assert.ok(rest.length>15,joy)
    for(const [x,y] of rest)assert.ok(Math.hypot(x-rest[0][0],y-rest[0][1])<.1,joy+' '+[x-rest[0][0],y-rest[0][1]])
    // The same picture is copied in every frame, in its own size and at the corner of the screen.
    const pictures=rest.slice(2).map(r=>r[2].c.copies.filter(q=>q.length===3&&q[0].width===w&&q[0].height===h&&!q[1]&&!q[2])[0]?.[0])
    assert.ok(pictures[0]&&pictures.every(p=>p===pictures[0]),joy)
    assert.ok(rest.at(-1)[2].c.strokes<Math.min(...before)*.8,'fewer lines to draw '+[rest.at(-1)[2].c.strokes,Math.min(...before)])
  }
})
test('v89 a ball struck in the air never drags the hero across the grass',()=>{
  for(const [kind,z] of [['volley',.95],['pass',.95],['shot',0]]){
    const s=shot({z,kind,dx:.5,dy:-1.2}),f=frame(s,0),[x,y]=f.project(s.hero.x,s.hero.y)
    const size=Math.min(51,Math.max(12,(f.project(s.hero.x+1,s.hero.y)[0]-x)/f.zoom*1.31))
    const slide=Math.hypot(f.ring[0]-x,f.ring[1]-y)/f.zoom/size
    assert.ok(slide<.7,kind+' '+slide.toFixed(2)+' of his own size')
  }
})
test('v89 the board of a goal stands below the score on a phone with a cutout',()=>{
  for(const cut of [0,47,59,62]){
    safe45(cut)
    const s=shot();let f
    while(s.goalTime==null||s.time-s.goalTime<2)f=frame(s)
    const top=f.texts.find(q=>q.t.includes('ONE TOUCH')&&q.t.includes('/'))
    assert.ok(top.y>112+Math.max(0,cut-9),cut+' '+top.y)
  }
  safe45(0)
})
test('v89 one whole boot, orange wristbands from the shop, the armband also from far away',()=>{
  const draw=(look,yaw=0,gk=false)=>{const c=canvas(200,200);drawPlayer(c,{...fieldBody(0,{yaw,phase:0,speed:0}),gk},look);return c}
  for(let yaw=-3.1;yaw<3.2;yaw+=.1){
    const boots=draw({boots:'#12ab34'},yaw).fills.filter(f=>f[0].includes('#12ab34'))
    assert.deepEqual(boots.map(f=>f[1]),[1,1],'boots at '+yaw.toFixed(1))
  }
  const band=c=>c.rects.filter(r=>r[1]===9.8&&r[2]===5).map(r=>r[0])
  assert.deepEqual(band(draw({bands:true})),['#ff8a1f','#ff8a1f'])
  const arm=look=>draw({compact:1,...look},Math.PI).strokes
  assert.ok(arm({captain:true})>arm({}),'the armband from far away')
})

test('The other players of a team look like a men\'s team: long hair, a bun or a mohawk stay rare, and clubs differ',async()=>{
 const {look90}=await import('./view.mjs'),count={},teams=new Set()
 for(let i=0;i<300;i++){
  const tint='#'+(i*7919%16777216).toString(16).padStart(6,'0'),team=Array.from({length:11},(_,k)=>look90(k+1,tint).cut)
  assert.deepEqual(team,Array.from({length:11},(_,k)=>look90(k+1,tint).cut),'the same man looks the same in the next match')
  teams.add(team.join());for(const c of team)count[c]=(count[c]||0)+1
 }
 assert.ok(teams.size>250,'clubs look alike: '+teams.size)
 assert.ok(count[3]<300*11*.1&&count[4]<300*11*.1&&count[5]<300*11*.1,JSON.stringify(count))
 assert.ok(count[0]+count[1]>300*11*.45,JSON.stringify(count))
})
// ---- v91: who steps aside for the picture of a scorer ----
// The legs of one player from the goal on: how far they have run, how fast, when they stood.
function legs(s,i,frames=150){
  let way=0,was=null,top=0,last=0,arrived=null
  for(let f=0;f<frames;f++){
    const {zoom}=frame(s),m=captureFrame(s).poses[i][1],t=s.goalTime==null?0:s.time-s.goalTime
    if(was!=null){way+=((m.phase||0)-was)*3;if((m.phase||0)-was>1e-4)last=t}
    was=m.phase||0;top=Math.max(top,Math.hypot(m.vx,m.vy))
    if(arrived==null&&stage89(s)?.ease>=1)arrived=t
    assert.ok(zoom>0)
  }
  return {way,top,last,arrived}
}
const intoNet=s=>{Object.assign(s,{elapsed:1,cooldown:9,phase:'flight',kind:'shot'});s.keeper.x=-9;Object.assign(s.ball,{x:0,y:.4,z:.6,vx:0,vy:-24,vz:0,spin:0})}
test('v91 whoever steps aside in front of a scorer uses his legs and stands before the camera does',()=>{
  const s=shot(),d=s.defenders[0],i=s.players.indexOf(d)
  Object.assign(d,{x:6.6,y:19,vx:0,vy:0});for(const p of s.defenders.slice(1))p.x=30
  Object.assign(s.hero,{vx:0,vy:0});intoNet(s)
  const {way,top,last,arrived}=legs(s,i)
  assert.ok(s.finish&&arrived>1,'a goal, and the camera has come')
  assert.ok(Math.hypot(d.x-6.6,d.y-19)<.3,'the match itself leaves him there')
  assert.ok(way>1.5&&top>2.5,'his legs have run '+way.toFixed(2)+' m, at most '+top.toFixed(1)+' m/s')
  assert.ok(last<arrived,'his last step at '+last.toFixed(2)+' s, the camera stops at '+arrived.toFixed(2)+' s')
})
test('v91 beside a partner who scored the hero makes room on his legs, not gliding in his dance',()=>{
  const s=shot(),mate=s.mates.find(p=>!p.gk),hero=s.players.indexOf(s.hero)
  Object.assign(mate,{x:6,y:15,vx:0,vy:0});Object.assign(s.hero,{x:6.4,y:17,vx:0,vy:0});s.last=mate;s.kicker=mate
  for(const p of s.defenders)p.x=30
  intoNet(s)
  const {way,top}=legs(s,hero)
  assert.ok(s.finish&&s.last===mate)
  assert.ok(way>1.2&&top>2,'his legs have run '+way.toFixed(2)+' m')
})
test('v91 the picture shows the celebration drawn for the partner: on his knees he slides, dancing he stays',()=>{
  const seen={},first=create(1),nr=first.mates.find(p=>!p.gk).number
  const seedOf=id=>{for(let k=1;;k++){const mate={number:nr,team:'home'};if(dance91({hero:first.hero,last:mate,seed:k*7919,minute:first.minute,appearance:{joy:'serce'}},mate)===id)return k*7919}}
  for(const id of ['slizg','taniec']){
    const s=shot(),mate=s.mates.find(p=>!p.gk),i=s.players.indexOf(mate)
    Object.assign(mate,{x:6,y:15,vx:0,vy:0});Object.assign(s.hero,{x:-9,y:24,vx:0,vy:0});Object.assign(s,{last:mate,kicker:mate,seed:seedOf(id)})
    for(const p of s.defenders)p.x=30
    intoNet(s);for(let f=0;f<150;f++)frame(s)
    assert.equal(dance91(s,mate),id);seen[id]=captureFrame(s).poses[i][1].x-mate.x
  }
  assert.ok(seen.slizg>1.2,'slides '+seen.slizg);assert.ok(Math.abs(seen.taniec)<.05,'stays '+seen.taniec)
})
test('v91 beside a partner on his knees the hero begins his dance anew after making room, turning from where he looks',()=>{
  const s=shot(),mate=s.mates.find(p=>!p.gk),i=s.players.indexOf(s.hero)
  Object.assign(mate,{x:6,y:15,vx:0,vy:0});Object.assign(s.hero,{x:6.4,y:17,vx:0,vy:0});s.last=mate;s.kicker=mate
  for(const p of s.defenders)p.x=30
  intoNet(s)
  let was=null,worst=0,danced=0
  for(let f=0;f<150;f++){
    frame(s);const body=drawn91(i)
    // How far the shoulders swing in one picture: a flip from back to face is a jump of the whole width.
    const now=body.arms.map(a=>a.shoulder[0]-body.trunk[0]);if(was)worst=Math.max(worst,...now.map((v,k)=>Math.abs(v-was[k])));was=now;danced++
  }
  assert.ok(danced>100);assert.ok(worst<4.5,'the shoulders jump by '+worst.toFixed(1))
})
test('v91 a neighbour of the hero who missed has made room before the camera stands, on his legs, not in one jump',()=>{
  for(const kind of ['miss','tired','hurt']){
    const s=shot(),d=s.defenders[0],i=s.players.indexOf(d)
    Object.assign(s,{phase:'end',message:'Obok bramki',reaction88:kind,whistle88:s.time});Object.assign(s.hero,{vx:0,vy:0})
    Object.assign(d,{x:s.hero.x+.3,y:s.hero.y+2,vx:0,vy:0});for(const p of s.defenders.slice(1))p.x=30
    let was=null,step=0,last=0,arrived=null,way=0
    for(let f=0;f<140;f++){
      frame(s);const x=captureFrame(s).poses[i][1].x,t=s.time-s.whistle88
      if(was!=null){const dx=Math.abs(x-was);way+=dx;step=Math.max(step,dx);if(dx>.004)last=t}
      was=x;if(arrived==null&&stage89(s)?.ease>=1)arrived=t
    }
    assert.ok(arrived>.4&&way>1,kind+' '+arrived+' '+way);assert.ok(step<.35,kind+' at most '+step.toFixed(2)+' m in one picture')
    assert.ok(last<arrived-.08,kind+': last step '+last.toFixed(2)+' s, the camera '+arrived.toFixed(2)+' s')
  }
})
